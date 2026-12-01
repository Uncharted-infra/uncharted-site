"use client";

import { usePathname } from "next/navigation";
import { Footer } from "./footer";
import { Nav } from "./nav";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/design-system" || pathname.startsWith("/design-system/")) return children;
  return <><Nav /><div className="flex-1">{children}</div><Footer /></>;
}
