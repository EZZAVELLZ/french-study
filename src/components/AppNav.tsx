"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Contents" },
  { href: "/week/1", label: "Weeks" },
  { href: "/listen", label: "Listen" },
  { href: "/verbs", label: "Verbs" },
  { href: "/quiz", label: "Quiz" },
  { href: "/revise", label: "Revise" },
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
  if (target === "/week/1") return current.startsWith("/week/");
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
