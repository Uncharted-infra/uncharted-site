import { Button } from "@/components/ui/button";

const mapOrigin = process.env.NEXT_PUBLIC_MAP_ORIGIN ?? "http://localhost:3001";

export function HeroCopy() {
  return (
    <div>
      <h1 className="max-w-2xl font-display text-5xl leading-none font-extrabold tracking-tight text-balance md:text-7xl">
        One <span className="bg-main px-2 text-main-foreground">dashboard</span>{" "}
        for your shop
      </h1>
      <p className="mt-6 max-w-xl text-lg font-medium text-muted-foreground text-pretty">
        Every order, what&apos;s left in stock, and which flavors are about to
        sell.
      </p>
      <div className="mt-8">
        <Button render={<a href={`${mapOrigin}/signup`} />}>Sign up</Button>
      </div>
    </div>
  );
}
