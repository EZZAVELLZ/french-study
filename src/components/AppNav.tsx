"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Today" },
  { href: "/week/1", label: "Week" },
  { href: "/study", label: "Study" },
  { href: "/revise", label: "Revise" },
  { href: "/nouns", label: "Nouns" },
  { href: "/grammar", label: "Grammar" },
  { href: "/listen", label: "Listen" },
  { href: "/progress", label: "Progress" },
];

function normalize(path: string): string {
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}

function isActive(path: string, href: string): boolean {
  const current = normalize(path);
  const target = normalize(href);
  if (target === "/") return current === "/";
  return current === target || current.startsWith(`${target}/`);
}

export function AppNav() {
  const path = usePathname();
  return (
    <>
      <header className="topbar">
        <Link href="/" className="brand">
          Ezra&apos;s <span>French</span>
        </Link>
        <nav className="nav">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={isActive(path, link.href) ? "active" : ""}>
              {link.label}
            </Link>
          ))}
        </nav>
      </header>
      <nav className="bottom">
        {LINKS.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
