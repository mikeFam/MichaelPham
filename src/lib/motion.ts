/* Shared motion state: a visible pause control (WCAG 2.2.2 Pause/Stop/Hide)
   backed by a data-motion attribute on <html>, persisted to localStorage. */

export function motionEnabled(): boolean {
  return document.documentElement.getAttribute("data-motion") !== "off";
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* True when animations should actually run. */
export function shouldAnimate(): boolean {
  return motionEnabled() && !prefersReducedMotion();
}

export function toggleMotion(): void {
  const root = document.documentElement;
  const next = root.getAttribute("data-motion") === "off" ? "on" : "off";
  root.setAttribute("data-motion", next);
  localStorage.setItem("motion", next);
}

export function observeMotion(callback: () => void): () => void {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-motion"],
  });
  return () => observer.disconnect();
}
