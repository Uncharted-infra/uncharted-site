"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, LoaderCircle, Mail } from "lucide-react";
import { Alert, Button, Card, CardContent, Field, Select, StatusBadge } from "@/components/shared-kit/controls";
import { MotionSurface } from "@/components/shared-kit/motion-surface";
import { buttonVariants } from "@/components/ui/button";
import { leadPreviewSchema, leadSegments, previewLeadSignup, sampleLead, type LeadPreviewOutcome } from "@/lib/data/lead-preview";

const mapOrigin = process.env.NEXT_PUBLIC_MAP_ORIGIN ?? "http://localhost:3001";

export function LeadSignupSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [outcome, setOutcome] = useState<LeadPreviewOutcome>("success");

  useEffect(() => {
    if (success) {
      successRef.current?.focus({ preventScroll: true });
      cardRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [success]);

  function fillSample() {
    const form = formRef.current;
    if (!form) return;
    for (const [name, value] of Object.entries(sampleLead)) {
      const field = form.elements.namedItem(name);
      if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) field.value = value;
    }
    setErrors({});
    setSubmitError("");
    form.querySelector<HTMLInputElement>("input[name=name]")?.focus();
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const result = leadPreviewSchema.safeParse(Object.fromEntries(new FormData(form)));
    setSubmitError("");
    if (!result.success) {
      setErrors(Object.fromEntries(result.error.issues.map(issue => [issue.path[0], issue.message])));
      requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setErrors({});
    setPending(true);
    const response = await previewLeadSignup(result.data, outcome);
    setPending(false);
    if (response.ok) {
      setSuccess(true);
    } else {
      setSubmitError(response.code === "rate_limited"
        ? "Too many tries in a short time. Give it a moment, then try again. Your details are still here."
        : "That didn’t go through. Your details are still here — please try again.");
    }
  }

  return (
    <section id="stay-in-the-loop" aria-labelledby="lead-heading" className="my-16 scroll-mt-24 sm:my-24">
      <MotionSurface className="grid items-start gap-10 lg:grid-cols-[1fr_minmax(0,40rem)] lg:gap-16">
        <div className="grid justify-items-start gap-6 lg:pt-6">
          <StatusBadge tone="info">A note from Uncharted</StatusBadge>
          <h2 id="lead-heading" className="max-w-lg text-balance">The next batch starts here.</h2>
          <p className="max-w-md">Scooping, baking, or selling through your DMs? Tell us a little about your business. We’re building with people like you.</p>
          <div className="grid gap-6 border-l-2 border-border pl-6">
            <div><p className="uc-eyebrow">01 / Your kind of business</p><p>From the first home batch to the busy shop counter.</p></div>
            <div><p className="uc-eyebrow">02 / Just the useful updates</p><p>Product news, early access, and room for your feedback.</p></div>
            <div><p className="uc-eyebrow">03 / Your inbox, your call</p><p>Unsubscribe whenever you like. No hard feelings.</p></div>
          </div>
          <p className="uc-help">Ready to explore instead? <a className="underline underline-offset-4" href={`${mapOrigin}/dashboard`}>See the demo</a>.</p>
        </div>

        <Card ref={cardRef} className="scroll-mt-24">
          <CardContent className="grid gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3"><Mail size={24} aria-hidden="true" /><StatusBadge>Sample preview</StatusBadge></div>
            {success ? (
              <div ref={successRef} tabIndex={-1} className="grid gap-6 outline-offset-4" role="status">
                <Check size={40} aria-hidden="true" />
                <h3>Thanks for saying hello.</h3>
                <p>We’re glad you’re here. There’s good stuff in the works.</p>
                <Alert title="Preview complete" tone="neutral">No details were saved and no email was sent. You haven’t joined a mailing list.</Alert>
                <div className="uc-actions"><Button variant="neutral" onClick={() => { setSuccess(false); setOutcome("success"); }}>Try another sample</Button><a href={`${mapOrigin}/signup`} className={buttonVariants()}>Sign up<ArrowRight aria-hidden="true" /></a></div>
              </div>
            ) : (
              <>
                <div className="grid gap-2"><h3>Keep me in the loop</h3><p className="uc-help">Try this form with sample details. Nothing is sent or saved.</p></div>
                <form ref={formRef} noValidate onSubmit={submit} className="grid gap-6" aria-busy={pending}>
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
                    <div hidden aria-hidden="true"><label htmlFor="lead-contact-url">Leave this empty</label><input id="lead-contact-url" name="contactUrl" tabIndex={-1} autoComplete="off" /></div>
                    <Alert title="Spam check preview" tone="neutral">Spam protection will be connected before launch. No verification runs in this sample form.</Alert>
                    {submitError && <Alert title="Please try again" tone="attention" urgent>{submitError}</Alert>}
                    <div className="grid gap-3">
                      <Button type="submit" className="w-full" disabled={pending}>{pending ? <><LoaderCircle className="uc-spin" aria-hidden="true" />Sending sample…</> : <>Keep me posted<ArrowRight aria-hidden="true" /></>}</Button>
                      <p className="uc-help" role="status">{pending ? "Trying the sample submission. Nothing is being sent." : "This preview does not subscribe you or create an account."}</p>
                    </div>
                  </fieldset>
                  <details className="border-t-2 border-border pt-4">
                    <summary className="min-h-11 cursor-pointer py-2 text-sm underline underline-offset-4">Try the sample states</summary>
                    <div className="grid gap-4 pt-4">
                      <Button type="button" variant="neutral" onClick={fillSample} disabled={pending}>Use sample details</Button>
                      <Select label="Sample submission result" value={outcome} disabled={pending} onChange={event => setOutcome(event.target.value as LeadPreviewOutcome)} options={[{ value: "success", label: "Success (new or existing email)" }, { value: "unavailable", label: "Service unavailable" }, { value: "rate_limited", label: "Too many attempts" }]} />
                    </div>
                  </details>
                </form>
              </>
            )}
          </CardContent>
        </Card>
      </MotionSurface>
    </section>
  );
}
