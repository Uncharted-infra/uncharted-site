"use client";

import { DemoShell } from "./demo/demo-shell";
import { HeroCopy } from "./hero-copy";

function DemoFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-base border-2 border-border bg-secondary-background shadow-preview">
      {children}
    </div>
  );
}

export function Hero() {
  return (
    <section id="demo" className="relative isolate w-full pt-10">
      <div className="site-gutter mx-auto">
        <HeroCopy />
      </div>

      <div className="site-gutter relative mx-auto mt-16 hidden md:block">
        <DemoFrame>
          <DemoShell />
        </DemoFrame>
      </div>

      <div className="site-gutter mx-auto mt-12 md:hidden">
        <DemoFrame>
          <DemoShell compact />
        </DemoFrame>
      </div>
    </section>
  );
}
