import { HeroCopy } from "./hero-copy";
import { ShopIllustration } from "./shop-illustration";
import { ScrollScene } from "./scroll-scene";

export function Hero() {
  return (
    <section className="grid items-center gap-10 border-b-2 border-black py-12 lg:grid-cols-2 lg:gap-12 lg:py-20">
      <HeroCopy />
      <ScrollScene className="min-w-0">
        <ShopIllustration className="w-full" />
        <p className="uc-eyebrow mt-3 text-center">Your counter. Your customers. Your call.</p>
      </ScrollScene>
    </section>
  );
}
