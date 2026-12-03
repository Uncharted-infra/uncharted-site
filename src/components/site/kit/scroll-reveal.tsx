"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ScrollReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let disposed = false;
    let revert: (() => void) | undefined;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (disposed || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const context = gsap.context(() => {
          gsap.fromTo(root.current, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, delay: Math.min(Math.max(delay / 1000, 0), 0.1), ease: "power2.out", clearProps: "transform,opacity", scrollTrigger: { trigger: root.current, start: "top 95%", once: true } });
        }, root);
        return () => context.revert();
      });
      revert = () => media.revert();
    }).catch(() => { /* Optional animation fails open to visible content. */ });
    return () => { disposed = true; revert?.(); };
  }, [delay]);
  return <div ref={root} className={className}>{children}</div>;
}
