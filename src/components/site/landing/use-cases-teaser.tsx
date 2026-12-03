import Link from "next/link";
import { sellerStories } from "@/lib/data/marketing";
import { ScrollScene } from "./scroll-scene";
import { ShopIllustration } from "./shop-illustration";

export function UseCasesTeaser() {
  return <section aria-labelledby="use-cases-heading" className="pb-16 sm:pb-24">
    <h2 id="use-cases-heading" className="sr-only">Two ways to make it yours</h2>
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      {sellerStories.map(story => <article key={story.id} className="grid content-start gap-4 border-t-2 border-black pt-6">
        <p className="uc-eyebrow">{story.label}</p>
        <ScrollScene><ShopIllustration scene={story.kind} className="mx-auto w-full max-w-lg" /></ScrollScene>
        <h3>{story.title}</h3><p className="max-w-lg">{story.body}</p>
        <Link href={`/use-cases#${story.id}`} className="min-h-11 content-center justify-self-start font-bold underline underline-offset-4">See a day in the life <span aria-hidden="true">↗</span></Link>
      </article>)}
    </div>
  </section>;
}
