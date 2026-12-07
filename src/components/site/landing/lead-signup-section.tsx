"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, LoaderCircle, Mail } from "lucide-react";
import { Alert, Button, Card, CardContent, Field, Select, StatusBadge } from "@/components/shared-kit/controls";
import { MotionSurface } from "@/components/shared-kit/motion-surface";
import { leadPreviewSchema, leadSegments } from "@/lib/data/lead-preview";
import { getTurnstileSiteKey, submitLead, type LeadResult } from "@/lib/leads";
import { mapOrigin } from "@/lib/map-origin.mjs";

const signupSteps = ["Sign up", "We approve your shop", "Sign in to your Shop log"];

type TurnstileApi = {
  render(container: HTMLElement, options: {
    sitekey: string;
    size: "compact" | "flexible";
    callback: (token: string) => void;
    "expired-callback": () => void;
    "error-callback": () => void;
    "timeout-callback": () => void;
    "response-field": false;
  }): string;
  reset(widgetId: string): void;
  remove(widgetId: string): void;
};

function getTurnstile() {
  return (window as Window & { turnstile?: TurnstileApi }).turnstile;
}

export function LeadSignupSection() {
  const cardRef = useRef<HTMLDivElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);
  const turnstileContainer = useRef<HTMLDivElement>(null);
  const turnstileWidget = useRef<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [leadResult, setLeadResult] = useState<LeadResult | null>(null);
  const [turnstileReady, setTurnstileReady] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileFailed, setTurnstileFailed] = useState(false);
  const confirmed = leadResult?.status === "success";
  const siteKey = getTurnstileSiteKey();
  const awaitingTurnstile = Boolean(siteKey && !turnstileToken);

  useEffect(() => {
    const container = turnstileContainer.current;
    if (!siteKey || !turnstileReady || confirmed || !container) return;
    const turnstile = getTurnstile();
    if (!turnstile) return;

    const widgetId = turnstile.render(container, {
      sitekey: siteKey,
      size: container.clientWidth < 300 ? "compact" : "flexible",
      "response-field": false,
      callback: token => {
        setTurnstileToken(token);
        setTurnstileFailed(false);
      },
      "expired-callback": () => setTurnstileToken(""),
      "timeout-callback": () => setTurnstileToken(""),
      "error-callback": () => {
        setTurnstileToken("");
        setTurnstileFailed(true);
      },
    });
    turnstileWidget.current = widgetId;
    return () => {
      turnstile.remove(widgetId);
      turnstileWidget.current = null;
    };
  }, [confirmed, siteKey, turnstileReady]);

  useEffect(() => {
    if (confirmed) {
      confirmationRef.current?.focus({ preventScroll: true });
      cardRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [confirmed]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || awaitingTurnstile) return;
    const form = event.currentTarget;
    const result = leadPreviewSchema.safeParse(Object.fromEntries(new FormData(form)));
    setLeadResult(null);
    if (!result.success) {
      setErrors(Object.fromEntries(result.error.issues.map(issue => [issue.path[0], issue.message])));
      requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setErrors({});
    setPending(true);
    setLeadResult(await submitLead(result.data, turnstileToken));
    setTurnstileToken("");
    if (turnstileWidget.current !== null) getTurnstile()?.reset(turnstileWidget.current);
    setPending(false);
  }

  return (
    <section id="stay-in-the-loop" aria-labelledby="lead-heading" className="my-16 scroll-mt-24 sm:my-24">
      <MotionSurface className="grid items-start gap-10 lg:grid-cols-[1fr_minmax(0,40rem)] lg:gap-16">
        <div className="grid justify-items-start gap-6 lg:pt-6">
          <StatusBadge tone="info">Early access</StatusBadge>
          <h2 id="lead-heading" className="max-w-lg text-balance">The next batch starts here.</h2>
          <p className="max-w-md">Scooping, baking, or selling through your DMs? Tell us a little about your business to get started with Uncharted.</p>
          <p className="uc-help">Ready to explore instead? <a className="underline underline-offset-4" href={`${mapOrigin}/dashboard`}>See the demo</a>.</p>
        </div>

        <Card ref={cardRef} className="scroll-mt-24">
          <CardContent className="grid gap-6">
            {confirmed ? (
              <div ref={confirmationRef} tabIndex={-1} className="grid gap-4 outline-offset-4" role="status">
                <Check size={40} aria-hidden="true" />
                <h3>Thanks for signing up.</h3>
                <p>We’ll review your shop before you can sign in to your Shop log.</p>
              </div>
            ) : (
              <>
                <div className="grid gap-2"><Mail size={24} aria-hidden="true" /><h3>Sign up for Uncharted</h3></div>
                <form noValidate onSubmit={submit} aria-busy={pending}>
                  <fieldset disabled={pending} className="grid min-w-0 gap-6">
                    <legend className="sr-only">Your business details</legend>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field label="Your name" name="name" autoComplete="name" required maxLength={100} error={errors.name} placeholder="Robin Lee" />
                      <Field label="Email" name="email" type="email" autoComplete="email" required maxLength={254} error={errors.email} placeholder="you@example.com" />
                    </div>
                    <Field label="Shop or business name" name="shopName" autoComplete="organization" required maxLength={150} error={errors.shopName} placeholder="Little Batch Bakes" />
                    <div>
                      <Select label="Business type (required)" name="segment" defaultValue="" options={leadSegments} required aria-invalid={!!errors.segment || undefined} aria-describedby={errors.segment ? "lead-segment-error" : undefined} />
                      {errors.segment && <p id="lead-segment-error" className="uc-error mt-2">! {errors.segment}</p>}
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field label="Website (optional)" name="website" type="url" autoComplete="url" maxLength={300} error={errors.website} placeholder="https://example.com" />
                      <Field label="Instagram (optional)" name="instagramHandle" autoCapitalize="none" spellCheck={false} maxLength={31} error={errors.instagramHandle} placeholder="@yourshop" />
                    </div>
                    <Field label="City (optional)" name="city" autoComplete="address-level2" maxLength={100} error={errors.city} />
                    <div className="sr-only" aria-hidden="true"><Field label="Leave this empty" name="contactUrl" tabIndex={-1} autoComplete="off" /></div>
                    {siteKey && (
                      <div className="grid gap-2">
                        <Script
                          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                          strategy="afterInteractive"
                          onReady={() => {
                            if (getTurnstile()) setTurnstileReady(true);
                            else setTurnstileFailed(true);
                          }}
                          onError={() => setTurnstileFailed(true)}
                        />
                        <div ref={turnstileContainer} />
                        {turnstileFailed && <p className="uc-error" role="status">The security check couldn’t load. Refresh the page to try again.</p>}
                        {!turnstileFailed && awaitingTurnstile && <p className="uc-help">Complete the security check to sign up.</p>}
                      </div>
                    )}
                    {leadResult?.status === "error" && <Alert title="Couldn’t sign up" tone="attention" urgent>Your details are still here. Please try again.</Alert>}
                    {leadResult?.status === "rate_limited" && (
                      <Alert title="Too many attempts" tone="attention" urgent>
                        {leadResult.retryAfterSeconds !== undefined ? `Please wait ${leadResult.retryAfterSeconds} ${leadResult.retryAfterSeconds === 1 ? "second" : "seconds"} and try again.` : "Please wait a moment and try again."} Your details are still here.
                      </Alert>
                    )}
                    <div className="grid gap-2">
                      <Button type="submit" className="w-full" disabled={pending || awaitingTurnstile}>{pending ? <><LoaderCircle className="uc-spin" aria-hidden="true" />Signing up…</> : <>Sign up<ArrowRight aria-hidden="true" /></>}</Button>
                      <p className="uc-help text-center">Free, no card</p>
                    </div>
                  </fieldset>
                </form>
              </>
            )}
            <ol aria-label="How signup works" className="grid gap-3 border-t-2 border-border pt-4 sm:grid-cols-3">
              {signupSteps.map((step, index) => (
                <li key={step} className="flex items-start gap-2 text-sm font-semibold"><StatusBadge><span aria-hidden="true">{index + 1}</span></StatusBadge>{step}</li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </MotionSurface>
    </section>
  );
}
