import { Cake, CakeSlice, Candy, Croissant, IceCreamCone } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const SHOPS = [
  { label: "Bakeries", icon: Croissant, fill: "bg-main text-main-foreground" },
  { label: "Scoop shops", icon: IceCreamCone, fill: "bg-blue" },
  { label: "Candy makers", icon: Candy, fill: "bg-secondary-background" },
  { label: "Patisseries", icon: CakeSlice, fill: "bg-sand-deep" },
  { label: "Cake studios", icon: Cake, fill: "bg-blue" },
];

export function UseCasesTeaser() {
  return (
    <section
      aria-labelledby="use-cases-heading"
      className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <h2
            id="use-cases-heading"
            className="font-display text-4xl font-extrabold tracking-tight text-balance sm:text-5xl"
          >
            Built for every kind of sweet shop
          </h2>
          <p className="mt-4 max-w-md font-medium text-muted-foreground text-pretty">
            If it has sugar and a counter, it fits. See how shops like yours use it.
          </p>
        </div>
        <Button render={<Link href="/use-cases" />} variant="neutral" className="shrink-0">
          See use cases
        </Button>
      </Reveal>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {SHOPS.map((s, i) => (
          <Reveal key={s.label} delay={i * 60} className="h-full">
            <Link href="/use-cases" className="group block h-full">
              <Card
                className={cn(
                  "h-full transition-transform group-hover:translate-x-boxShadowX group-hover:translate-y-boxShadowY group-hover:shadow-none",
                  s.fill
                )}
              >
                <CardContent>
                  <s.icon className="size-7" strokeWidth={2.25} />
                  <p className="mt-6 font-display text-xl font-extrabold">{s.label}</p>
                </CardContent>
              </Card>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
