"use client";

import { DemoShell } from "./demo/demo-shell";
import { HeroCopy } from "./hero-copy";

function DemoFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-base border-2 border-border bg-secondary-background shadow-[8px_8px_0_0_var(--border)]">
      {children}
    </div>
  );
}

export function Hero() {
  return (
    <section id="demo" className="relative isolate w-full overflow-x-clip pt-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <HeroCopy />
      </div>

      <div className="relative mx-auto mt-16 hidden w-full max-w-[1500px] px-5 sm:px-16 md:block">
        <DemoFrame>
          <DemoShell />
        </DemoFrame>
      </div>

      <div className="mt-12 w-[150%] pl-5 sm:pl-8 md:hidden">
        <DemoFrame>
          <DemoShell compact />
        </DemoFrame>
      </div>
    </section>
  );
}
