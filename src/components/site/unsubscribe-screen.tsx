"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, LoaderCircle, MailMinus } from "lucide-react";
import { Alert, Button, Card, CardContent, StatusBadge } from "@/components/shared-kit/controls";
import { MotionSurface } from "@/components/shared-kit/motion-surface";
import { buttonVariants } from "@/components/ui/button";
import { sampleUnsubscribeEmail, type UnsubscribePreview } from "@/lib/data/lead-preview";

export function UnsubscribeScreen({ preview }: { preview: UnsubscribePreview }) {
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState(false);
  const confirmationRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef(0);
  const valid = preview === "ready" || preview === "unavailable";

  useEffect(() => {
    if (done) confirmationRef.current?.focus();
  }, [done]);

  async function unsubscribe() {
    if (pending) return;
    const request = ++requestRef.current;
    setPending(true);
    setError(false);
    await new Promise(resolve => setTimeout(resolve, 500));
    if (request !== requestRef.current) return;
    setPending(false);
    if (preview === "unavailable") setError(true);
    else setDone(true);
  }

  function resetPreview() {
    requestRef.current += 1;
    setPending(false);
    setDone(false);
    setError(false);
  }

  return (
    <section className="mx-auto grid max-w-2xl gap-6 py-12 sm:py-20" aria-labelledby="unsubscribe-heading">
      <Link href="/" className="flex min-h-11 w-fit items-center gap-2 underline underline-offset-4"><ArrowLeft size={16} aria-hidden="true" />Back to Uncharted</Link>
      <MotionSurface>
        <Card>
          <CardContent className="grid gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3"><MailMinus size={28} aria-hidden="true" /><StatusBadge>Sample preview</StatusBadge></div>
            {done ? (
              <div ref={confirmationRef} tabIndex={-1} role="status" className="grid gap-6 outline-offset-4">
                <Check size={40} aria-hidden="true" />
                <h1 id="unsubscribe-heading" className="uc-page-title">A quieter inbox. All yours.</h1>
                <p>This is how we’ll confirm that <strong>{sampleUnsubscribeEmail}</strong> is off the Uncharted update list. No explanation needed.</p>
                <Alert title="Unsubscribe preview complete" tone="neutral">This was a sample. No real subscription or email preferences were changed.</Alert>
                <Link href="/" className={buttonVariants({ variant: "neutral" })}>Back to the site<ArrowLeft aria-hidden="true" /></Link>
              </div>
            ) : valid ? (
              <div className="grid gap-6" aria-busy={pending}>
                <div className="grid gap-3"><p className="uc-eyebrow">Email preferences</p><h1 id="unsubscribe-heading" className="uc-page-title">Less mail?<br />We get it.</h1></div>
                <p>Stop Uncharted product updates and outreach for <strong>{sampleUnsubscribeEmail}</strong>. You don’t need an account, and you don’t have to tell us why.</p>
                <Alert title="You’re trying a sample link" tone="neutral">The address above is fictional. No real email preferences will change.</Alert>
                {error && <Alert title="That didn’t go through" tone="attention" urgent>We couldn’t save this preference. Please try again in a moment. This is a sample service error.</Alert>}
                <div className="grid gap-4 sm:grid-cols-2"><Button onClick={unsubscribe} disabled={pending}>{pending ? <><LoaderCircle className="uc-spin" aria-hidden="true" />Unsubscribing…</> : "Unsubscribe"}</Button><Link href="/" className={buttonVariants({ variant: "neutral" })}>Keep my preference</Link></div>
                <p className="uc-help" role="status">{pending ? "Trying the unsubscribe confirmation. No request is being sent." : "This only covers updates and outreach, not essential account emails."}</p>
              </div>
            ) : (
              <div className="grid gap-6">
                <h1 id="unsubscribe-heading" className="uc-page-title">{preview === "expired" ? "This link has expired." : "This link can’t be used."}</h1>
                <p>{preview === "expired" ? "Open the unsubscribe link in your most recent Uncharted email." : "The unsubscribe link is missing or isn’t recognized. Check that you opened the full link from your email."}</p>
                <Alert title="Nothing has changed" tone="attention">This screen is a preview, not a live unsubscribe service. Only the sample links below work here.</Alert>
                <Link href="/" className={buttonVariants({ variant: "neutral" })}>Back to the site</Link>
              </div>
            )}
          </CardContent>
        </Card>
      </MotionSurface>
      <details className="mt-4 border-t-2 border-border pt-4">
        <summary className="min-h-11 cursor-pointer py-2 text-sm underline underline-offset-4">Explore sample email links</summary>
        <p className="uc-help py-3">These links use fictional data. No subscription is looked up or changed.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/unsubscribe?token=demo-unsubscribe" onNavigate={resetPreview} className="flex min-h-11 items-center underline underline-offset-4">Working sample</Link>
          <Link href="/unsubscribe?token=demo-expired" onNavigate={resetPreview} className="flex min-h-11 items-center underline underline-offset-4">Expired sample</Link>
          <Link href="/unsubscribe?token=demo-unavailable" onNavigate={resetPreview} className="flex min-h-11 items-center underline underline-offset-4">Service error sample</Link>
          <Link href="/unsubscribe" onNavigate={resetPreview} className="flex min-h-11 items-center underline underline-offset-4">Missing link</Link>
        </div>
      </details>
    </section>
  );
}
