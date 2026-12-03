import type { Metadata } from "next";
import { UnsubscribeScreen } from "@/components/site/unsubscribe-screen";
import { getUnsubscribePreview } from "@/lib/data/lead-preview";

export const metadata: Metadata = {
  title: "Email preferences — Uncharted",
  description: "Manage your Uncharted email preferences.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function UnsubscribePage({ searchParams }: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const { token } = await searchParams;
  const preview = getUnsubscribePreview(typeof token === "string" ? token : undefined);
  return <UnsubscribeScreen key={typeof token === "string" ? token : "missing"} preview={preview} />;
}
