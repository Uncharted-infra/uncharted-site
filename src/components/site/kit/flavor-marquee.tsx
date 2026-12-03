import { Marquee } from "@/components/shared-kit/controls";

const flavors = ["Pistachio", "Brown butter", "Strawberry", "Black sesame", "Mango", "Chocolate"];

export function FlavorMarquee({ items = flavors }: { items?: string[] }) {
  return <section aria-label="Flavor inspiration"><Marquee className="bg-main" itemClassName="font-heading font-bold uppercase" items={items.map(flavor => <span key={flavor} className="inline-flex items-center gap-8"><span>{flavor}</span><span aria-hidden="true">✳</span></span>)} /></section>;
}
