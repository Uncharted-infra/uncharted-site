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
    a: "A platform for independent sweet shops — bakeries, scoop shops, candy makers, patisseries. Your storefront, orders, inventory, and flavor insights in one dashboard.",
  },
  {
    q: "Do I need a website already?",
    a: "No. Signing up gives you a storefront with your menu, hours, and pickup details in about ten minutes.",
  },
  {
    q: "What does it cost?",
    a: "Free while we're building. We'll announce pricing before anything changes, and early shops keep their terms.",
  },
  {
    q: "How does inventory work?",
    a: "Every sale decrements the ingredients behind it. When something is running low, Uncharted tells you what to order and when.",
  },
  {
    q: "What are flavor trends?",
    a: "Anonymous, aggregated demand across every shop on Uncharted. You see what's climbing before it's obvious, without seeing any other shop's numbers.",
  },
  {
    q: "Can I use my own POS?",
    a: "You can start with Uncharted's ordering today. POS integrations are on the roadmap — tell us what you use when you sign up.",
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
