import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/shared-kit/controls";
import { Reveal } from "@/components/site/reveal";
import { AskUncharted } from "./ask-uncharted";
import { PICKUP_PAYMENT_ANSWER, TEAM_ROLES_ANSWER, type FaqItem } from "./knowledge";

export type { FaqItem } from "./knowledge";

const FAQS: FaqItem[] = [
  {
    q: "What is Uncharted?",
    a: "A home for independent scoop shops and Instagram bakers: share your menu, take pickup orders, and ask a shop assistant what to make next. The examples on this site use fictional data.",
  },
  {
    q: "Do I need a website already?",
    a: "No. The pilot is designed around a shareable storefront with your menu, hours, and pickup details. You can put the link in your Instagram bio or send it directly to a customer.",
  },
  {
    q: "What does it cost?",
    a: "Free while we're building. We'll announce pricing before anything changes, and early shops keep their terms.",
  },
  {
    q: "Does the assistant make changes for me?",
    a: "The examples here are read-only. They show a suggested next step and the sample inputs behind it; they do not change a menu, order stock, or send a message.",
  },
  {
    q: "Where do the suggestions come from?",
    a: "The preview uses a fictional shop’s menu and orders, not cross-shop trends. The assistant shows its basis and confidence. When history is thin, it offers a suggestion rather than inventing a unit forecast.",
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

export function Faq({
  items = FAQS,
  title = "Questions",
}: {
  items?: FaqItem[];
  title?: string;
}) {
  return (
    <section id="faq" className="mx-auto w-full scroll-mt-24 py-16 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <Reveal>
          <h2>
            {title}
          </h2>
          <p className="mt-3 max-w-xs font-medium text-muted-foreground text-pretty">
            Browse common questions or search for a product answer.
          </p>
        </Reveal>
        <Reveal delay={100} className="-mt-4">
          <Accordion className="flex flex-col gap-4">
            {items.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger>
                  {f.q}
                </AccordionTrigger>
                <AccordionContent>
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <AskUncharted presets={items} />
        </Reveal>
      </div>
    </section>
  );
}
