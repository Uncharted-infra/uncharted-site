import { Cake, CakeSlice, Candy, Croissant, IceCreamCone } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/site/reveal";
import { Card, CardContent } from "@/components/shared-kit/controls";
import { buttonVariants } from "@/components/ui/button";

const SHOPS = [
  { label: "Bakeries", icon: Croissant },
  { label: "Scoop shops", icon: IceCreamCone },
  { label: "Candy makers", icon: Candy },
  { label: "Patisseries", icon: CakeSlice },
  { label: "Cake studios", icon: Cake },
];

export function UseCasesTeaser() {
  return (
    <section
      aria-labelledby="use-cases-heading"
      className="mx-auto w-full py-16 sm:py-24"
    >
      <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <h2 id="use-cases-heading">
            Built for every kind of sweet shop
          </h2>
          <p className="mt-4 max-w-md font-medium text-muted-foreground text-pretty">
            If it has sugar and a counter, it fits. See how shops like yours use it.
          </p>
        </div>
        <Link href="/use-cases" className={buttonVariants({ variant: "neutral", size: "lg" })}>
          See use cases
        </Link>
      </Reveal>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {SHOPS.map((s, i) => (
          <Reveal key={s.label} delay={i * 60} className="h-full">
            <Link href="/use-cases" className="block h-full">
              <Card className="h-full">
                <CardContent>
                  <s.icon className="size-7" strokeWidth={2.25} />
                  <h3 className="mt-4 underline">{s.label}</h3>
                </CardContent>
              </Card>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
