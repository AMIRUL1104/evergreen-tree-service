"use client";

import Link from "next/link";
import { useActionState, useId } from "react";
import { BadgeCheck, CheckCircle2, Loader2 } from "lucide-react";
import { submitInvitedReview } from "@/app/actions";
import { btnOutline, btnPrimary, input } from "@/lib/ui";
import StarPicker from "@/components/StarPicker";

function Field({ label, htmlFor, error, hint, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold">
        {label} {hint && <span className="font-normal text-slate-500">{hint}</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-sm font-medium text-red-700" role="alert">{error}</p>}
    </div>
  );
}

export default function InviteReviewForm({ token, invite }) {
  const uid = useId();
  const id = (n) => `${uid}-${n}`;
  const [state, action, pending] = useActionState(submitInvitedReview, { ok: false });
  const v = state.values ?? {};
  const e = state.errors ?? {};

  if (state.ok) {
    return (
      <div className="py-6 text-center" role="status">
        <CheckCircle2 className="mx-auto h-14 w-14 text-pine" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-extrabold text-pine">Thank you!</h2>
        <p className="mt-2 text-slate-600">Your review has been received and will appear on our website after a quick check.</p>
        <Link href="/reviews" className={`${btnOutline} mt-6`}>See all reviews</Link>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="token" value={token} />
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <p className="flex items-start gap-2 rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-900">
        <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <span>You&apos;re reviewing your <strong>{invite.service}</strong> job. Your review will carry a <strong>Verified Customer</strong> badge.</span>
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your Name" htmlFor={id("name")} error={e.name}>
          <input id={id("name")} name="name" required autoComplete="name" defaultValue={v.name ?? invite.name} className={input} />
        </Field>
        <Field label="City" htmlFor={id("city")} error={e.city}>
          <input id={id("city")} name="city" required defaultValue={v.city ?? invite.city} className={input} />
        </Field>
      </div>

      <div>
        <p className="mb-1 text-sm font-semibold">Your Rating</p>
        <StarPicker defaultValue={v.rating ?? 5} />
        {e.rating && <p className="mt-1 text-sm font-medium text-red-700" role="alert">{e.rating}</p>}
      </div>

      <Field label="Your Review" htmlFor={id("text")} error={e.text}>
        <textarea id={id("text")} name="text" rows={5} required minLength={10} maxLength={1000} defaultValue={v.text ?? ""} placeholder="How was the work, the crew and the cleanup?" className={input} />
      </Field>

      <Field label="Email" hint="(optional — never shown publicly)" htmlFor={id("email")} error={e.email}>
        <input id={id("email")} name="email" type="email" autoComplete="email" defaultValue={v.email ?? ""} className={input} />
      </Field>

      {state.message && <p className="rounded-lg border-2 border-red-300 bg-red-50 p-3 text-sm font-medium text-red-800" role="alert">{state.message}</p>}

      <button type="submit" disabled={pending} className={`${btnPrimary} w-full`}>
        {pending ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Submitting…</> : "Submit Review"}
      </button>
    </form>
  );
}
