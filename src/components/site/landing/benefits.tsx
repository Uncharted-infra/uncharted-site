import Link from "next/link";
import { ArrowRight, BellRing, ClipboardList, Link as LinkIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";

const steps = [
  { number: "01", icon: ClipboardList, title: "Bring your menu", body: "Import your items, add your pickup details, and make a place for your shop online." },
  { number: "02", icon: LinkIcon, title: "Share your link", body: "Put your storefront in your bio or send it to a regular. Take pickup orders without another DM thread." },
  { number: "03", icon: BellRing, title: "Stay on top of the rush", body: "See incoming orders and pickup times. Pay at pickup is the default; Stripe-hosted online pay is an optional shop add-on." },
];

export function Benefits() {
  return <section aria-labelledby="how-heading" className="py-16 sm:py-24">
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div><p className="uc-eyebrow mb-4">From your kitchen to their hands</p><h2 id="how-heading">Good things. Fewer steps.</h2></div>
      <Link href="/product" className={buttonVariants({ variant: "neutral", size: "lg" })}>See the product <ArrowRight aria-hidden="true" size={18} /></Link>
    </div>
    <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-12">
      {steps.map(step => <li key={step.number} className="border-t-2 border-black pt-5"><Reveal>
        <div className="uc-between"><span className="uc-eyebrow">{step.number}</span><step.icon aria-hidden="true" size={24} /></div>
        <h3 className="mt-6">{step.title}</h3><p className="mt-3">{step.body}</p>
      </Reveal></li>)}
    </ol>
  </section>;
}
