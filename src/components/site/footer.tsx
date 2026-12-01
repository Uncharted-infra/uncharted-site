import Link from "next/link";

const mapOrigin = process.env.NEXT_PUBLIC_MAP_ORIGIN ?? "http://localhost:3001";

export function Footer() {
  return (
    <footer className="border-t-4 border-border bg-secondary-background">
      <div className="mx-auto flex site-gutter flex-col gap-10 py-12">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          <div>
            <span className="font-display text-panel-sm font-heading">Uncharted</span>
            <p className="mt-2 max-w-xs text-sm font-medium text-muted-foreground">
              The platform for independent sweet shops.
            </p>
          </div>
          <div className="flex gap-16 text-sm">
            <div className="flex flex-col gap-2">
              <span className="font-bold text-muted-foreground">For owners</span>
              <a href={`${mapOrigin}/signup`} className="inline-flex min-h-touch-target items-center font-bold hover:decoration-2 sm:min-h-0">
                Sign up
              </a>
              <a href={`${mapOrigin}/dashboard`} className="inline-flex min-h-touch-target items-center font-bold hover:decoration-2 sm:min-h-0">
                See the demo
              </a>
              <a href={`${mapOrigin}/login`} className="inline-flex min-h-touch-target items-center font-bold hover:decoration-2 sm:min-h-0">
                Log in
              </a>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-bold text-muted-foreground">Product</span>
              <Link href="/product" className="inline-flex min-h-touch-target items-center font-bold hover:decoration-2 sm:min-h-0">
                Product
              </Link>
              <Link href="/use-cases" className="inline-flex min-h-touch-target items-center font-bold hover:decoration-2 sm:min-h-0">
                Use cases
              </Link>
              <Link href="/pricing" className="inline-flex min-h-touch-target items-center font-bold hover:decoration-2 sm:min-h-0">
                Pricing
              </Link>
              <Link href="/#faq" className="inline-flex min-h-touch-target items-center font-bold hover:decoration-2 sm:min-h-0">
                FAQ
              </Link>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t-2 border-border pt-6 font-mono text-xs font-bold uppercase">
          <span>© Uncharted</span>
          <span>For sweet shops everywhere</span>
        </div>
      </div>
    </footer>
  );
}
