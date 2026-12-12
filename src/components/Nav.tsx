"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LIVE = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/profile", label: "Profile" },
  { href: "/applications", label: "Applications" },
];
const SOON = ["Resume analyzer", "Jobs", "Skill gap", "Roadmap", "Mock interview"];

export function Nav() {
  const path = usePathname();
  return (
    <nav className="nav" aria-label="Main">
      {LIVE.map((i) => (
        <Link key={i.href} href={i.href} aria-current={path === i.href ? "page" : undefined}>{i.label}</Link>
      ))}
      {SOON.map((s) => (
        <span key={s} aria-disabled="true">{s} <em className="chip">Soon</em></span>
      ))}
    </nav>
  );
}
