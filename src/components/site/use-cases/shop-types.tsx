import { Card, CardContent, CardHeader, Separator } from "@/components/shared-kit/controls";
import { sellerStories } from "@/lib/data/marketing";
import { ShopIllustration } from "@/components/site/landing/shop-illustration";
import { ScrollScene } from "@/components/site/landing/scroll-scene";

const days: Record<string, { time: string; text: string }[]> = {
  "scoop-shops": [
    { time: "10:00", text: "Ask what might sell this month. Read the basis before planning your batch." },
    { time: "12:00", text: "Share your menu and pickup details with a regular." },
    { time: "16:00", text: "Work through the pickup queue with your team." },
  ],
  "instagram-bakers": [
    { time: "09:00", text: "Ask for a next-drop idea from your menu and recent orders." },
    { time: "11:00", text: "Share the storefront link in your Instagram bio." },
    { time: "17:00", text: "Pack the orders and check the next pickup, without digging through DMs." },
  ],
};

export function ShopTypes() {
  return <div className="grid gap-20">
    {sellerStories.map(story => <section key={story.id} id={story.id} aria-labelledby={`${story.id}-heading`} className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="uc-eyebrow mb-4">{story.label}</p><h3 id={`${story.id}-heading`}>{story.title}</h3><p className="mt-4 max-w-lg">{story.body}</p>
        <ScrollScene><ShopIllustration scene={story.kind} className="w-full max-w-lg" /></ScrollScene>
      </div>
      <Card><CardHeader><p className="uc-eyebrow">A day in the life / illustrative</p></CardHeader><CardContent>
        <ol className="grid gap-5">{days[story.id].map(day => <li key={day.time}><Separator /><div className="mt-4 flex gap-4"><span className="uc-mono mt-1 shrink-0">{day.time}</span><p>{day.text}</p></div></li>)}</ol>
      </CardContent></Card>
    </section>)}
  </div>;
}
