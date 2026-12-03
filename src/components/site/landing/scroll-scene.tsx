"use client";

import { useEffect, useRef } from "react";

export function ScrollScene({ children, className }: { children: React.ReactNode; className?: string }) {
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
          const people = gsap.utils.toArray<SVGGElement>("[data-scene-person]");
          people.forEach((person, index) => {
            gsap.fromTo(person, { y: 12 + index * 5 }, {
              y: -6, ease: "none",
              scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
            });
          });
        }, root);
        return () => context.revert();
      });
      revert = () => media.revert();
    }).catch(() => { /* Optional motion fails open to the visible illustration. */ });
    return () => { disposed = true; revert?.(); };
  }, []);
  return <div ref={root} className={className}>{children}</div>;
}
