import { buttonVariants } from "@/components/ui/button";

const mapOrigin = process.env.NEXT_PUBLIC_MAP_ORIGIN ?? "http://localhost:3001";

export function HeroCopy() {
  return (
    <div className="grid justify-items-start gap-6">
      <h1 className="max-w-3xl text-balance">One dashboard for your shop</h1>
      <p className="max-w-prose">Every order, what&apos;s left in stock, and which flavors are about to sell.</p>
      <a href={`${mapOrigin}/signup`} className={buttonVariants({ size: "lg" })}>Sign up</a>
    </div>
  );
}
