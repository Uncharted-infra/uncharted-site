import { DemoShell } from "./demo/demo-shell";
import { HeroCopy } from "./hero-copy";

export function Hero() {
  return (
    <section id="demo" className="grid scroll-mt-24 gap-12 pt-10">
      <HeroCopy />
      <DemoShell />
    </section>
  );
}
