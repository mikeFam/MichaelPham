"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { profile } from "@/data/experience";
import { motionEnabled, toggleMotion } from "@/lib/motion";

type Line = { text: string; kind: "in" | "out" | "accent" };

const DESTINATIONS: Record<string, string> = {
  home: "/",
  tech: "/tech",
  life: "/life",
  travel: "/travel",
  photos: "/photos",
  about: "/about",
  colophon: "/colophon",
};

const COMMAND_NAMES = [
  "help",
  "whoami",
  "ls",
  "cd",
  "open",
  "cat",
  "theme",
  "rain",
  "history",
  "clear",
  "github",
  "linkedin",
  "email",
  "neo",
  "rabbit",
  "sudo",
  "exit",
];

const HELP: [string, string][] = [
  ["help", "you are here"],
  ["whoami", "who is Michael?"],
  ["ls", "list the chapters"],
  ["cd <chapter>", "jack into a chapter (tab completes)"],
  ["cat resume", "print the short version"],
  ["theme", "red pill / blue pill"],
  ["rain", "pause or resume the code rain"],
  ["history", "your command history"],
  ["clear", "wipe the screen"],
  ["github · linkedin · email", "find me elsewhere"],
  ["exit", "close the terminal (or esc)"],
];

const BANNER: Line[] = [
  { text: "MPOS v4.1 — operator console", kind: "accent" },
  { text: "type 'help' for commands · ⌘K toggles · esc closes", kind: "out" },
];

function toggleTheme() {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  return next;
}

/* The operator console: a real terminal, not just the styling.
   ⌘K / Ctrl+K opens it anywhere; tab autocompletes; ↑/↓ walk history. */
export function Terminal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>(BANNER);
  const [input, setInput] = useState("");
  const history = useRef<string[]>([]);
  const historyIndex = useRef(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  // open triggers: ⌘K / Ctrl+K, the header button's custom event
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("mp-terminal", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mp-terminal", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    outputRef.current?.scrollTo(0, outputRef.current.scrollHeight);
  }, [lines, open]);

  const print = useCallback((newLines: Line[]) => {
    setLines((prev) => [...prev, ...newLines]);
  }, []);

  const run = useCallback(
    (raw: string) => {
      const command = raw.trim();
      if (!command) return;
      history.current.push(command);
      historyIndex.current = -1;
      print([{ text: `❯ ${command}`, kind: "in" }]);

      const [name, ...args] = command.split(/\s+/);
      const arg = args.join(" ").toLowerCase();
      const out = (text: string, kind: Line["kind"] = "out") =>
        print([{ text, kind }]);

      switch (name.toLowerCase()) {
        case "help":
          print(
            HELP.map(([cmd, desc]) => ({
              text: `${cmd.padEnd(28)} ${desc}`,
              kind: "out" as const,
            })),
          );
          break;
        case "whoami":
          out(`${profile.name} — ${profile.role}.`, "accent");
          out(`${profile.location}. Airflow, Spark, and the modern data stack.`);
          out("Off the clock: running, lifting, and getting phở broth right.");
          break;
        case "ls":
          out("ch01  tech      — notes from production");
          out("ch02  life      — outside the terminal");
          out("ch03  travel    — expedition log (the globe)");
          out("ch04  photos    — light studies");
          out("ch05  about     — the longer version");
          out("ch06  colophon  — the Architect's notes");
          break;
        case "cd":
        case "open": {
          const dest = arg.replace(/^\//, "").replace(/^\.\.$/, "home") || "home";
          if (dest in DESTINATIONS) {
            out(`→ jacking into /${dest === "home" ? "" : dest}`, "accent");
            router.push(DESTINATIONS[dest]);
          } else {
            out(`no such chapter: ${dest} — try 'ls'`);
          }
          break;
        }
        case "cat":
          if (arg === "resume" || arg === "resume.pdf") {
            out(`${profile.name} · ${profile.role} · ${profile.location}`, "accent");
            out("5+ years: Westpac NZ, Servian, AI startups.");
            out("Airflow (300+ pipelines), Spark, dbt, Terraform, CI/CD.");
            out("full version: cd about");
          } else {
            out(`cat: ${arg || "?"}: no such file`);
          }
          break;
        case "theme": {
          const next = toggleTheme();
          out(
            next === "dark"
              ? "red pill swallowed. welcome back."
              : "blue pill swallowed. enjoy the Construct.",
            "accent",
          );
          break;
        }
        case "rain":
          toggleMotion();
          out(motionEnabled() ? "rain resumed." : "rain paused.", "accent");
          break;
        case "history":
          print(
            history.current.map((cmd, i) => ({
              text: `${String(i + 1).padStart(3)}  ${cmd}`,
              kind: "out" as const,
            })),
          );
          break;
        case "clear":
          setLines([]);
          break;
        case "github":
          out(`→ ${profile.github}`, "accent");
          window.open(profile.github, "_blank", "noopener");
          break;
        case "linkedin":
          out(`→ ${profile.linkedin}`, "accent");
          window.open(profile.linkedin, "_blank", "noopener");
          break;
        case "email":
          out(`→ ${profile.email}`, "accent");
          window.open(`mailto:${profile.email}`);
          break;
        case "neo":
          out("Wake up, Neo...", "accent");
          out("The Matrix has you...", "accent");
          out("Follow the white rabbit. 🐇", "accent");
          break;
        case "rabbit":
          out("following the white rabbit → /colophon", "accent");
          router.push("/colophon");
          break;
        case "sudo":
          out("Permission denied. You are not The One.");
          break;
        case "exit":
          setOpen(false);
          break;
        default:
          out(`command not found: ${name} — try 'help'`);
      }
    },
    [print, router],
  );

  const complete = useCallback(() => {
    const value = input;
    const parts = value.split(/\s+/);
    if (parts.length <= 1) {
      const matches = COMMAND_NAMES.filter((c) => c.startsWith(value.toLowerCase()));
      if (matches.length === 1) setInput(matches[0] + " ");
      else if (matches.length > 1)
        print([{ text: matches.join("  "), kind: "out" }]);
    } else if (["cd", "open"].includes(parts[0].toLowerCase())) {
      const partial = parts[1].toLowerCase();
      const matches = Object.keys(DESTINATIONS).filter((d) =>
        d.startsWith(partial),
      );
      if (matches.length === 1) setInput(`${parts[0]} ${matches[0]}`);
      else if (matches.length > 1)
        print([{ text: matches.join("  "), kind: "out" }]);
    } else if (parts[0].toLowerCase() === "cat") {
      setInput("cat resume");
    }
  }, [input, print]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      run(input);
      setInput("");
    } else if (e.key === "Tab") {
      e.preventDefault();
      complete();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const h = history.current;
      if (!h.length) return;
      historyIndex.current =
        historyIndex.current === -1
          ? h.length - 1
          : Math.max(0, historyIndex.current - 1);
      setInput(h[historyIndex.current]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const h = history.current;
      if (historyIndex.current === -1) return;
      historyIndex.current += 1;
      if (historyIndex.current >= h.length) {
        historyIndex.current = -1;
        setInput("");
      } else {
        setInput(h[historyIndex.current]);
      }
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 p-4 pt-[10vh] backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Terminal"
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-line bg-paper shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-xs text-ink-soft">
          <span>
            mp@matrix<span className="text-clay">:~</span>
          </span>
          <span>esc to close</span>
        </div>

        <div
          ref={outputRef}
          className="max-h-[46vh] overflow-y-auto px-4 py-3 font-mono text-[13px] leading-relaxed whitespace-pre-wrap"
        >
          {lines.map((line, i) => (
            <p
              key={i}
              className={
                line.kind === "in"
                  ? "text-ink"
                  : line.kind === "accent"
                    ? "text-clay"
                    : "text-ink-soft"
              }
            >
              {line.text}
            </p>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t border-line px-4 py-3 font-mono text-sm">
          <span className="text-clay">❯</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            className="flex-1 bg-transparent text-ink outline-none placeholder:text-ink-soft/50"
            placeholder="type 'help'"
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal input"
          />
        </div>
      </div>
    </div>
  );
}
