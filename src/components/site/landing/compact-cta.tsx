import { Card, CardContent } from "@/components/shared-kit/controls";
import { Reveal } from "@/components/site/reveal";
import { buttonVariants } from "@/components/ui/button";
import { mapOrigin } from "@/lib/map-origin.mjs";

export function CompactCta() {
  return (
    <section className="mb-24">
      <Reveal>
        <Card>
          <CardContent className="grid justify-items-center gap-6 py-10 text-center">
            <h2>Your shop, charted.</h2>
            <a href={`${mapOrigin}/signup`} className={buttonVariants({ size: "lg" })}>Sign up</a>
          </CardContent>
        </Card>
      </Reveal>
    </section>
  );
}
