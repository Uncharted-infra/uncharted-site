import { LandingPage } from "@/components/site/landing/landing-page";
import { data } from "@/lib/data";

export default async function Home() {
  const flavors = await data.getFlavorTrends(8);
  const shop = await data.getShop("butter-and-rye");
  const menu = shop ? await data.getMenu(shop.id) : [];
  return (
    <LandingPage
      flavors={flavors}
      door={
        shop
          ? {
              name: shop.name,
              hours: shop.hours,
              menu: menu.map((item) => ({
                id: item.id,
                name: item.name,
                priceCents: item.priceCents,
                description: item.description,
              })),
            }
          : null
      }
    />
  );
}
