"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, LayoutDashboard, MessageSquareText, Settings, Star } from "lucide-react";

const links = [
  [LayoutDashboard, "Overview", "/admin"],
  [MessageSquareText, "Submissions", "/admin/submissions"],
  [Star, "Reviews", "/admin/reviews"],
  [BarChart3, "Analytics", "/admin/analytics"],
  [Settings, "Settings", "/admin/settings"],
] as const;

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav>
      {links.map(([Icon, label, href]) => {
        const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
        return (
          <Link href={href} className={active ? "active" : ""} aria-current={active ? "page" : undefined} key={href}>
            <Icon />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
