import { NavigationItem, Separator } from "@/components/shared-kit/controls";

const mapOrigin = process.env.NEXT_PUBLIC_MAP_ORIGIN ?? "http://localhost:3001";

export function Footer() {
  return (
    <footer>
      <Separator />
      <div className="mx-auto grid max-w-[88rem] gap-8 px-4 py-12 min-[375px]:px-5 xl:px-16">
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="grid content-start gap-2">
            <span className="uc-wordmark">Uncharted</span>
            <p>The platform for independent sweet shops.</p>
          </div>
          <nav aria-label="For owners">
            <p className="uc-eyebrow">For owners</p>
            <NavigationItem href={`${mapOrigin}/signup`}>Sign up</NavigationItem>
            <NavigationItem href={`${mapOrigin}/dashboard`}>See the demo</NavigationItem>
            <NavigationItem href={`${mapOrigin}/login`}>Log in</NavigationItem>
          </nav>
          <nav aria-label="Product">
            <p className="uc-eyebrow">Product</p>
            <NavigationItem href="/product">Product</NavigationItem>
            <NavigationItem href="/use-cases">Use cases</NavigationItem>
            <NavigationItem href="/pricing">Pricing</NavigationItem>
            <NavigationItem href="/#faq">FAQ</NavigationItem>
          </nav>
        </div>
        <Separator />
        <div className="uc-between uc-mono">
          <span>© Uncharted</span>
          <span>For sweet shops everywhere</span>
        </div>
      </div>
    </footer>
  );
}
