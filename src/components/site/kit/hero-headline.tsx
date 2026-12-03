"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export function HeroHeadline({ text = "Less admin. More good stuff.", as: Heading = "h1", className }: { text?: string; as?: "h1" | "h2"; className?: string }) {
  const root = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    let disposed = false;
    let revert: (() => void) | undefined;
    import("gsap").then(({ gsap }) => {
      if (disposed || !root.current) return;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const context = gsap.context(() => {
          gsap.fromTo("[data-headline-word]", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.07, ease: "power2.out", clearProps: "transform,opacity" });
        }, root);
        return () => context.revert();
      });
      revert = () => media.revert();
    }).catch(() => { /* Keep the server-rendered headline visible if motion is unavailable. */ });
    return () => { disposed = true; revert?.(); };
  }, [text]);
  return <Heading ref={root} className={cn("text-balance", className)} aria-label={text}>
    {text.split(/\s+/).map((word, index) => <span key={`${index}-${word}`} aria-hidden="true"><span data-headline-word className="inline-block">{word}</span>{" "}</span>)}
  </Heading>;
}
