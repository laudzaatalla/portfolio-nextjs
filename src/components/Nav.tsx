"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/data";

const items = [
  { href: "/#projects", label: "Proyek" },
  { href: "/#about", label: "Tentang" },
  { href: "/#contact", label: "Kontak" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const initials = profile.name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
          scrolled ? "glass border border-line shadow-lg shadow-ink/5" : "border border-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 font-medium">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink font-mono text-xs text-paper">{initials}</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>
        <div className="flex items-center gap-1 text-sm">
          {items.map((i) => (
            <Link key={i.href} href={i.href} className="rounded-lg px-3 py-1.5 text-ink-soft transition hover:bg-mist-2 hover:text-ink">
              {i.label}
            </Link>
          ))}
          {profile.links.GitHub && (
            <a
              href={profile.links.GitHub}
              target="_blank"
              rel="noreferrer"
              className="ml-1 rounded-lg bg-ink px-3 py-1.5 text-paper transition hover:bg-accent"
            >
              GitHub
            </a>
          )}
        </div>
      </nav>
    </header>
  );
}
