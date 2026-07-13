import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { MotionToggle } from "@/components/MotionToggle";
import { TerminalButton } from "@/components/TerminalButton";
import { MobileNav } from "@/components/MobileNav";
import { Scramble } from "@/components/Scramble";

const links = [
  { href: "/tech", label: "Tech" },
  { href: "/life", label: "Life" },
  { href: "/travel", label: "Travel" },
  { href: "/photos", label: "Photos" },
  { href: "/about", label: "About" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-serif text-lg font-semibold tracking-tight">
          Michael Pham<span className="text-clay">.</span>
        </Link>

        <nav className="hidden items-center gap-6 sm:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-sm text-ink-soft transition hover:text-clay"
            >
              <Scramble text={link.label} />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <TerminalButton />
          <MotionToggle />
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
