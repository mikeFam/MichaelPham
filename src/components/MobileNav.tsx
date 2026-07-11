"use client";

import Link from "next/link";
import { useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { CloseIcon, MenuIcon } from "@/components/icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/tech", label: "Tech" },
  { href: "/life", label: "Life" },
  { href: "/travel", label: "Travel" },
  { href: "/photos", label: "Photos" },
  { href: "/about", label: "About" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="sm:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft"
      >
        <MenuIcon className="h-4 w-4" />
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 bg-paper">
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <span className="font-serif text-lg">Menu</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex flex-col gap-1 px-6 py-6">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-3 font-serif text-2xl ${
                    pathname === link.href
                      ? "text-clay"
                      : "text-ink hover:text-clay"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>,
          document.body,
        )}
    </div>
  );
}
