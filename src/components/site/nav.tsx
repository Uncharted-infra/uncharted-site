"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, Drawer, NavigationItem, Separator } from "@/components/shared-kit/controls";
import { buttonVariants } from "@/components/ui/button";

const mapOrigin = process.env.NEXT_PUBLIC_MAP_ORIGIN ?? "http://localhost:3001";
const LINKS = [
  { href: "/", label: "Home" },
  { href: "/product", label: "Product" },
  { href: "/use-cases", label: "Use cases" },
  { href: "/pricing", label: "Pricing" },
];

export function Nav() {
  const pathname = usePathname();
  const links = LINKS.map(({ href, label }) => (
    <NavigationItem key={href} href={href} current={pathname === href}>{label}</NavigationItem>
  ));

  return (
    <header className="sticky top-0 z-50 bg-background">
      <div className="mx-auto flex min-h-16 max-w-[88rem] items-center gap-3 px-4 min-[375px]:px-5 xl:px-16">
        <Link href="/" className="uc-wordmark mr-auto shrink-0">Uncharted</Link>
        <nav aria-label="Primary" className="hidden flex-1 gap-2 sm:flex">{links}</nav>
        <div className="hidden shrink-0 min-[375px]:block"><a href={`${mapOrigin}/login`} className={buttonVariants({ size: "lg" })}>Log in</a></div>
        <div className="shrink-0 sm:hidden">
          <Drawer
            trigger={<Button type="button" variant="neutral" className="min-h-11">Menu</Button>}
            title="Site navigation"
            description="Find a page on Uncharted."
          >
            <nav aria-label="Primary" className="grid gap-2">{links}<a href={`${mapOrigin}/login`} className={buttonVariants({ variant: "neutral", size: "lg" })}>Log in</a></nav>
          </Drawer>
        </div>
      </div>
      <Separator />
    </header>
  );
}
