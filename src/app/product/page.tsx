import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { AgentPreview } from "@/components/site/landing/agent-preview";
import { Benefits } from "@/components/site/landing/benefits";
import { CompactCta } from "@/components/site/landing/compact-cta";
import { FeatureRow } from "@/components/site/feature-row";
import { ScrollScene } from "@/components/site/landing/scroll-scene";
import { ShopIllustration } from "@/components/site/landing/shop-illustration";
import { BellRing, CreditCard, Link as LinkIcon, ReceiptText, Store } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Product",
  description: "A shareable menu, pickup orders, and a shop assistant for independent scoop shops and Instagram bakers.",
};

export default function ProductPage() {
  return <div className="flex flex-col">
    <PageHeader eyebrow="The product" title="Your shop. A little more together." body="A storefront to share, an order queue to work through, and an assistant to help decide what comes next. Built for the independent seller’s day." />
    <AgentPreview />
    <FeatureRow id="storefront" chips={[{ icon: Store, label: "Your storefront" }, { icon: LinkIcon, label: "Link in bio" }]} title="Your next drop has a home" body="Import your menu, set pickup details, and share one link. Customers can find what you’re making without scrolling through yesterday’s stories." action={<Link href="/#door" className={buttonVariants({ variant: "neutral", size: "lg" })}>Try the shop door demo</Link>}>
      <ScrollScene><ShopIllustration scene="baker" className="mx-auto w-full max-w-xl" /></ScrollScene>
    </FeatureRow>
    <FeatureRow id="orders" reverse chips={[{ icon: ReceiptText, label: "Pickup orders" }, { icon: BellRing, label: "Order alerts" }, { icon: CreditCard, label: "Payment choice" }]} title="Fewer DMs. A clearer counter." body="Keep orders, status, and pickup times in one place. Pay at pickup stays the default. Shops can enable optional online pay through Stripe-hosted checkout; this site never processes a payment.">
      <ScrollScene><ShopIllustration scene="pickup" className="mx-auto w-full max-w-xl" /></ScrollScene>
    </FeatureRow>
    <Benefits />
    <CompactCta />
  </div>;
}
