"use client";

import createGlobe from "cobe";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motionEnabled } from "@/lib/motion";

// [latitude, longitude] — the cities I've been to; `main` marks each
// country's main city, connected to home by a route line
const cities: {
  id: string;
  name: string;
  location: [number, number];
  home?: boolean;
  main?: boolean;
}[] = [
  { id: "auckland", name: "Auckland", location: [-36.8485, 174.7633], main: true },
  { id: "christchurch", name: "Christchurch", location: [-43.5321, 172.6362] },
  { id: "queenstown", name: "Queenstown", location: [-45.0312, 168.6626] },
  { id: "sydney", name: "Sydney", location: [-33.8688, 151.2093] },
  { id: "melbourne", name: "Melbourne", location: [-37.8136, 144.9631], home: true },
  { id: "saigon", name: "Sài Gòn", location: [10.7769, 106.7009] },
  { id: "nhatrang", name: "Nha Trang", location: [12.2388, 109.1967] },
  { id: "danang", name: "Đà Nẵng", location: [16.0544, 108.2022] },
  { id: "hanoi", name: "Hà Nội", location: [21.0278, 105.8342], main: true },
  { id: "chiangmai", name: "Chiang Mai", location: [18.7883, 98.9853] },
  { id: "bangkok", name: "Bangkok", location: [13.7563, 100.5018], main: true },
  { id: "tokyo", name: "Tokyo", location: [35.6762, 139.6503], main: true },
  { id: "sapporo", name: "Sapporo", location: [43.0618, 141.3545] },
];

// routes radiating from home to each country's main city
const home = cities.find((city) => city.home)!;
const arcs = cities
  .filter((city) => city.main)
  .map((city) => ({ from: home.location, to: city.location }));

type Rgb = [number, number, number];

const palettes = {
  dark: {
    dark: 1,
    baseColor: [0.32, 0.9, 0.45] as Rgb,
    markerColor: [0.35, 1, 0.5] as Rgb,
    glowColor: [0.04, 0.2, 0.09] as Rgb,
    arcColor: [0.3, 0.95, 0.45] as Rgb,
    mapBrightness: 8,
    diffuse: 1.6,
  },
  light: {
    dark: 0,
    baseColor: [0.55, 0.68, 0.58] as Rgb,
    markerColor: [0.12, 0.42, 0.24] as Rgb,
    glowColor: [0.93, 0.96, 0.92] as Rgb,
    arcColor: [0.16, 0.45, 0.26] as Rgb,
    mapBrightness: 4.5,
    diffuse: 1.1,
  },
};

const THETA_MIN = -1.2;
const THETA_MAX = 1.2;

function clampTheta(value: number) {
  return Math.min(THETA_MAX, Math.max(THETA_MIN, value));
}

function currentTheme(): "dark" | "light" {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

/* Fills its nearest positioned ancestor; give the parent a size
   (e.g. sticky top-0 h-svh) and the globe covers it. */
export function TravelGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const dragDelta = useRef({ phi: 0, theta: 0 });
  const phiRef = useRef(0);
  const thetaRef = useRef(0.35);
  const [theme, setTheme] = useState<"dark" | "light" | null>(() =>
    typeof document === "undefined" ? null : currentTheme(),
  );

  // track theme switches so the globe re-renders with matching colors
  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(currentTheme()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!theme || !canvasRef.current) return;

    const canvas = canvasRef.current;
    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;
    let resized = false;
    const onResize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      resized = true;
    };
    window.addEventListener("resize", onResize);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const palette = palettes[theme];
    // start over the Tasman sea so home + NZ are in view
    let phi = phiRef.current || 2.4;
    let theta = thetaRef.current;
    let dragVelocity = 0;

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: width * 2,
      height: height * 2,
      phi,
      theta,
      scale: 0.8,
      mapSamples: 24000,
      mapBrightness: palette.mapBrightness,
      diffuse: palette.diffuse,
      dark: palette.dark,
      baseColor: palette.baseColor,
      markerColor: palette.markerColor,
      glowColor: palette.glowColor,
      opacity: 0.92,
      markers: cities.map((city) => ({
        id: city.id,
        location: city.location,
        size: city.home ? 0.05 : 0.028,
      })),
      arcs,
      arcColor: palette.arcColor,
      arcWidth: 0.55,
      arcHeight: 0.12,
    });

    // cobe v2 has no onRender — we drive the animation loop ourselves
    let raf = 0;
    const frame = () => {
      // idle auto-rotation, paused while dragging
      if (pointerStart.current === null) {
        if (!reducedMotion && motionEnabled()) phi += 0.0022;
        phi += dragVelocity;
        dragVelocity *= 0.93;
      }
      phiRef.current = phi + dragDelta.current.phi;
      thetaRef.current = clampTheta(theta + dragDelta.current.theta);
      if (resized) {
        resized = false;
        globe.update({
          phi: phiRef.current,
          theta: thetaRef.current,
          width: width * 2,
          height: height * 2,
        });
      } else {
        globe.update({ phi: phiRef.current, theta: thetaRef.current });
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const onPointerDown = (e: PointerEvent) => {
      pointerStart.current = { x: e.clientX, y: e.clientY };
      canvas.style.cursor = "grabbing";
    };
    const onPointerMove = (e: PointerEvent) => {
      if (pointerStart.current === null) return;
      dragDelta.current = {
        phi: (e.clientX - pointerStart.current.x) / 120,
        theta: (e.clientY - pointerStart.current.y) / 200,
      };
    };
    const endDrag = () => {
      if (pointerStart.current === null) return;
      phi += dragDelta.current.phi;
      theta = clampTheta(theta + dragDelta.current.theta);
      dragVelocity = dragDelta.current.phi * 0.06;
      dragDelta.current = { phi: 0, theta: 0 };
      pointerStart.current = null;
      canvas.style.cursor = "grab";
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    return () => {
      cancelAnimationFrame(raf);
      globe.destroy();
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
    };
  }, [theme]);

  return (
    <>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Globe showing the cities I've visited, connected by a journey line"
        className="absolute inset-0 h-full w-full cursor-grab touch-pan-y"
      />
      {cities
        .filter((city) => city.main || city.home)
        .map((city) => (
        <span
          key={city.id}
          className={`globe-label ${city.home ? "globe-label-home" : ""}`}
          style={
            {
              positionAnchor: `--cobe-${city.id}`,
              opacity: `var(--cobe-visible-${city.id}, 0)`,
            } as CSSProperties
          }
        >
          {city.name}
        </span>
      ))}
    </>
  );
}
