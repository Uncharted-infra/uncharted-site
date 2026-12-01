"use client";

import { usePathname } from "next/navigation";
import { Footer } from "./footer";
import { Nav } from "./nav";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/design-system" || pathname.startsWith("/design-system/")) return children;
  return (
    <div className="uc-kit flex flex-1 flex-col">
      <Nav />
      <main className="mx-auto w-full max-w-[88rem] flex-1 px-4 min-[375px]:px-5 xl:px-16">{children}</main>
      <Footer />
    </div>
  );
}
