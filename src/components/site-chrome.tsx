"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingActions } from "@/components/floating-actions";
import { SiteEffects } from "@/components/site-effects";
import { VisitorTracker } from "@/components/visitor-tracker";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return <>{children}</>;
  return <><VisitorTracker /><SiteEffects /><Header /><main>{children}</main><Footer /><FloatingActions /></>;
}
