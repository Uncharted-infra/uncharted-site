"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Alert, Card, CardContent, Checkbox, Field, Select } from "@/components/shared-kit/controls";
import { leadPreviewSchema, leadSegments, type LeadPreviewValues } from "@/lib/data/lead-preview";
import { NBButton } from "./nb-button";

export type SignupState = "idle" | "pending" | "success" | "error" | "rate_limited";
export type SignupResult = { ok: true } | { ok: false; code: "invalid" | "rate_limited" | "spam_suspected" | "unavailable" };
export type SignupFormProps = {
  onSubmit: (values: LeadPreviewValues) => Promise<SignupResult>;
  initialState?: SignupState;
  defaultValues?: Partial<LeadPreviewValues>;
  notice?: string;
};

/** Transport is injected: the gallery never sends details to a live service. */
export function SignupForm({ onSubmit, initialState = "idle", defaultValues = {}, notice }: SignupFormProps) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);
  const submitting = useRef(false);
  const [state, setState] = useState<SignupState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  useEffect(() => { if (state === "success") successRef.current?.focus({ preventScroll: true }); }, [state]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || state === "pending") return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const result = leadPreviewSchema.safeParse(values);
    const nextErrors: Record<string, string> = result.success ? {} : Object.fromEntries(result.error.issues.map(issue => [issue.path[0], issue.message]));
    if (values.consent !== "yes") nextErrors.consent = "Please agree to hear from Uncharted before signing up.";
    setErrors(nextErrors);
    if (!result.success || Object.keys(nextErrors).length) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    submitting.current = true;
    setState("pending");
    try {
      const response = await onSubmit(result.data);
      if (mounted.current) setState(response.ok ? "success" : response.code === "rate_limited" ? "rate_limited" : "error");
    } catch {
      if (mounted.current) setState("error");
    } finally {
      submitting.current = false;
    }
  }

  return <Card className="w-full max-w-[40rem]"><CardContent className="grid gap-6">
    {notice && <Alert title="Component preview" tone="neutral">{notice}</Alert>}
    {state === "success" ? <div ref={successRef} tabIndex={-1} role="status" className="grid gap-4 outline-offset-4"><p className="uc-eyebrow">You’re on the list</p><h3>Thanks for saying hello.</h3><p>New here or already signed up? You’re all set. We’ll be in touch about your shop.</p></div> : <>
      <div className="grid gap-2"><h3>Let’s talk shop.</h3><p>Tell us a little about your business. We’re building with people like you.</p></div>
      <form ref={formRef} onSubmit={submit} noValidate aria-label="Sign up for shop updates" aria-busy={state === "pending"} className="grid gap-6">
        <fieldset disabled={state === "pending"} className="grid min-w-0 gap-6">
          <legend className="sr-only">Your business details</legend>
          <Field label="Your name" name="name" autoComplete="name" maxLength={100} required error={errors.name} defaultValue={defaultValues.name} />
          <Field label="Email" name="email" type="email" autoComplete="email" maxLength={254} required error={errors.email} defaultValue={defaultValues.email} />
          <Field label="Shop or business name" name="shopName" autoComplete="organization" maxLength={150} required error={errors.shopName} defaultValue={defaultValues.shopName} />
          <div><Select label="Business type (required)" name="segment" required defaultValue={defaultValues.segment ?? ""} options={leadSegments} aria-invalid={!!errors.segment || undefined} aria-describedby={errors.segment ? `${id}-segment-error` : undefined} />{errors.segment && <p id={`${id}-segment-error`} className="uc-error mt-2">{errors.segment}</p>}</div>
          <Field label="Website (optional)" name="website" type="url" autoComplete="url" maxLength={300} error={errors.website} defaultValue={defaultValues.website} />
          <Field label="Instagram (optional)" name="instagramHandle" autoCapitalize="none" spellCheck={false} maxLength={31} error={errors.instagramHandle} defaultValue={defaultValues.instagramHandle} />
          <div hidden aria-hidden="true"><label htmlFor={`${id}-contact-url`}>Leave this empty</label><input id={`${id}-contact-url`} name="contactUrl" tabIndex={-1} autoComplete="off" /></div>
          <div><Checkbox name="consent" value="yes" required label="Email me about early access and product updates. I can unsubscribe at any time." aria-invalid={!!errors.consent || undefined} aria-describedby={errors.consent ? `${id}-consent-error` : undefined} />{errors.consent && <p id={`${id}-consent-error`} className="uc-error mt-2">{errors.consent}</p>}</div>
          {state === "error" && <Alert title="That didn’t go through" tone="attention" urgent>Your details are still here. Please try again.</Alert>}
          {state === "rate_limited" && <Alert title="A little too soon" tone="attention" urgent>Too many attempts. Wait a few minutes, then try again. Your details are still here.</Alert>}
          <div className="grid justify-items-start gap-3"><NBButton type="submit" disabled={state === "pending"}>{state === "pending" ? "Sending…" : state === "error" || state === "rate_limited" ? "Try again" : "Sign up"}</NBButton><p role="status" className="uc-help">{state === "pending" ? "Sending your details. Please wait." : "Signing up does not create an account. We’ll get in touch first."}</p></div>
        </fieldset>
      </form>
    </>}
  </CardContent></Card>;
}
