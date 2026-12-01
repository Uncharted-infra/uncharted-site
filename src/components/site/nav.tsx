"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const mapOrigin = process.env.NEXT_PUBLIC_MAP_ORIGIN ?? "http://localhost:3001";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/product", label: "Product" },
  { href: "/use-cases", label: "Use cases" },
  { href: "/pricing", label: "Pricing" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b-4 border-border bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-5 sm:gap-8 sm:px-8">
        <Link href="/" className="shrink-0 font-display text-xl font-extrabold tracking-tight">
          Uncharted
        </Link>
        <nav className="flex flex-1 items-center gap-2 max-sm:hidden">
          {LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-base border-2 px-3 py-1 text-sm font-bold transition-colors",
                  active
                    ? "border-border bg-secondary-background shadow-shadow"
                    : "border-transparent hover:text-main"
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <Button
          render={<a href={`${mapOrigin}/login`} />}
          size="sm"
          className="shrink-0 max-sm:ml-auto"
        >
          Log in
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="neutral" size="icon-sm" className="sm:hidden" />}
            aria-label="Open menu"
          >
            <Menu />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" sideOffset={8} className="min-w-44">
            {LINKS.map((l) => (
              <DropdownMenuItem
                key={l.href}
                render={<Link href={l.href} />}
                className={cn("font-bold", pathname === l.href && "border-border")}
              >
                {l.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
