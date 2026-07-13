"use client";

import { TerminalIcon } from "@/components/icons";

export function TerminalButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("mp-terminal"))}
      aria-label="Open terminal"
      title="Terminal (⌘K)"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition hover:border-clay hover:text-clay"
    >
      <TerminalIcon className="h-4 w-4" />
    </button>
  );
}
