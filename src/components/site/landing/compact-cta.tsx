import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";

const mapOrigin = process.env.NEXT_PUBLIC_MAP_ORIGIN ?? "http://localhost:3001";

export function CompactCta() {
  return (
    <section className="mx-auto mb-24 w-full site-gutter sm:mb-40">
      <Reveal>
        <div className="rounded-base border-2 border-border bg-main px-6 py-16 text-center text-main-foreground shadow-shadow sm:py-24">
          <h2 className="font-display text-page-title font-heading tracking-tight text-balance md:text-section">
            Your shop,
            <br />
            charted.
          </h2>
          <div className="mt-10 flex justify-center">
            <Button
              render={<a href={`${mapOrigin}/signup`} />}
              variant="neutral"
              size="lg"
            >
              Sign up
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
