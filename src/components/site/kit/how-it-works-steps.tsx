"use client";

import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/shared-kit/controls";

const steps = [
  { title: "Sign up", body: "Tell us about your shop. We’ll get in touch about getting you set up." },
  { title: "Connect sales", body: "Bring your menu and order history. Start with the records you already have; POS integrations are on the roadmap." },
  { title: "Ask", body: "Find out what sold, what needs restocking, and what to make next. Answers show the records behind them." },
];

export function HowItWorksSteps() {
  const root = useRef<HTMLElement>(null);
  const marker = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    let disposed = false;
    let revert: (() => void) | undefined;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (disposed || !root.current || !marker.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const context = gsap.context(() => {
          const rows = gsap.utils.toArray<HTMLElement>("[data-how-step]");
          ScrollTrigger.create({ trigger: root.current, start: "top 112px", end: "bottom bottom", pin: marker.current, pinSpacing: false });
          rows.forEach((row, index) => {
            ScrollTrigger.create({ trigger: row, start: "top center", end: "bottom center", onEnter: () => setActive(index), onEnterBack: () => setActive(index) });
          });
        }, root);
        return () => context.revert();
      });
      revert = () => media.revert();
    }).catch(() => { /* The ordered steps work without pinning. */ });
    return () => { disposed = true; revert?.(); };
  }, []);
  return <section ref={root} aria-label="How it works" className="site-steps grid items-start gap-8 lg:grid-cols-[1fr_2fr]">
    <div ref={marker} className="grid gap-4"><p className="uc-eyebrow">From the counter to a clearer plan</p><h2>Three small steps.</h2><p aria-hidden="true" className="hidden font-mono text-8xl font-bold lg:block motion-reduce:lg:hidden">0{active + 1}<span className="text-2xl"> / 03</span></p></div>
    <ol className="grid gap-8" role="list">{steps.map((step, index) => <li key={step.title} data-how-step className="site-step grid content-center"><Card><CardContent className="grid gap-4"><p className="uc-eyebrow">Step 0{index + 1}</p><h3>{step.title}</h3><p>{step.body}</p></CardContent></Card></li>)}</ol>
  </section>;
}
