import type { Metadata } from "next";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { CompactCta } from "@/components/site/landing/compact-cta";
import { Faq, type FaqItem } from "@/components/site/landing/faq";
import { PICKUP_PAYMENT_ANSWER, TEAM_ROLES_ANSWER } from "@/components/site/landing/knowledge";
import { Badge, Card, CardContent, CardHeader, Price } from "@/components/shared-kit/controls";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Uncharted is free while we're building. Early shops keep their terms.",
};

const mapOrigin = process.env.NEXT_PUBLIC_MAP_ORIGIN ?? "http://localhost:3001";

const INCLUDED = [
  "Storefront with your menu, hours, and pickup details",
  "Orders dashboard with pickup times",
  "Pay at pickup by default, with optional online payments through Stripe-hosted checkout",
  "Owner, manager, and staff roles",
  "Menu import and a shareable link for your bio",
  "Shop-assistant suggestions with visible inputs and confidence",
  "A human on email at hello@uncharted.sh",
];

const PROMISES = [
  {
    title: "Pricing announced ahead of time",
    body: "No surprise bills. You'll hear from us before anything changes.",
  },
  {
    title: "Early shops keep their terms",
    body: "The deal you join on is the deal you keep.",
  },
  {
    title: "Built with owners",
    body: "The roadmap follows what owners actually ask for.",
  },
];

const ROADMAP = ["POS integrations", "Multiple locations"];

const PRICING_FAQS: FaqItem[] = [
  {
    q: "What does it cost?",
    a: "Nothing while we're building. Every shop gets the full platform for free.",
  },
  {
    q: "What happens when pricing launches?",
    a: "We'll announce it before anything changes, and shops that joined early keep their terms.",
  },
  {
    q: "Is anything held back on the free plan?",
    a: "The pilot includes the storefront, menu import, pickup orders, and shop-assistant experience. The examples on this site use sample data; POS integrations and multiple locations are not included.",
  },
  {
    q: "Do I need a website already?",
    a: "No. The storefront is designed to hold your menu, hours, and pickup details behind one shareable link.",
  },
  {
    q: "Can I use my own POS?",
    a: "POS integrations are on the roadmap, not part of this pilot. Tell us what you use when you sign up.",
  },
  {
    q: "How can customers pay?",
    a: PICKUP_PAYMENT_ANSWER,
  },
  {
    q: "Can my team use Uncharted?",
    a: TEAM_ROLES_ANSWER,
  },
];

export default function PricingPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Pricing"
        title="Free while we build"
        body="Every shop gets the full platform. We'll announce pricing before anything changes, and early shops keep their terms."
      />

      <section className="mx-auto mt-16 grid w-full gap-6 lg:grid-cols-[3fr_2fr]">
        <Reveal className="h-full">
          <Card className="h-full">
            <CardHeader>
              <div className="uc-between">
              <span className="uc-eyebrow">
                Early access
              </span>
              <Badge variant="neutral">
                Every feature
              </Badge>
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col items-start gap-4">
              <h2><Price cents={0} /> <span className="uc-help">/ month</span></h2>
              <p className="mt-2 font-medium text-muted-foreground">
                While we&apos;re building. No tiers, no feature gates.
              </p>
              <ul className="grid list-disc gap-3 pl-5">
                {INCLUDED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a href={`${mapOrigin}/signup`} className={buttonVariants({ size: "lg", className: "mt-6" })}>Sign up</a>
            </CardContent>
          </Card>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal delay={100}>
            <Card>
              <CardHeader>
                <h3>
                  The early shop promise
                </h3>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-5">
                  {PROMISES.map((p) => (
                    <li key={p.title}>
                      <strong>{p.title}</strong>
                      <p className="mt-0.5 text-sm font-medium">{p.body}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Reveal>
          <Reveal delay={200}>
            <Card>
              <CardHeader>
                <h3>
                  On the roadmap
                </h3>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {ROADMAP.map((r) => (
                  <Badge key={r} variant="neutral">
                    {r}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      <Faq items={PRICING_FAQS} title="Pricing questions" />

      <div className="h-8 sm:h-12" />
      <CompactCta />
    </div>
  );
}
