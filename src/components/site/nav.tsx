"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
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
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b-2 border-border bg-background">
      <div className="site-gutter mx-auto flex h-16 items-center gap-3 sm:gap-8">
        <Link href="/" className="inline-flex min-h-touch-target shrink-0 items-center font-display text-panel-sm font-heading tracking-tight no-underline">
          Uncharted
        </Link>
        <nav aria-label="Primary" className="flex flex-1 items-center gap-2 max-sm:hidden">
          {LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-9 items-center rounded-base border-2 px-3 text-sm font-base transition-colors [@media(pointer:coarse)]:min-h-touch-target",
                  active
                    ? "border-border bg-accent font-bold text-accent-foreground shadow-shadow"
                    : "border-transparent hover:bg-sand-deep"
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
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            render={<Button variant="neutral" size="icon-lg" className="sm:hidden" />}
            aria-label="Site navigation"
          >
            <Menu aria-hidden="true" />
          </PopoverTrigger>
          <PopoverContent aria-label="Site navigation" align="end" sideOffset={8} className="w-48 bg-popover p-2 shadow-shadow motion-reduce:animate-none sm:hidden">
            <nav aria-label="Primary" className="grid gap-1">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={pathname === l.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-touch-target items-center rounded-base border-2 border-transparent px-3 text-sm hover:bg-sand-deep aria-[current=page]:border-border aria-[current=page]:bg-accent aria-[current=page]:font-bold"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}
