"use client";

import { useActionState, useId, useRef } from "react";
import { CheckCircle2, Loader2, X } from "lucide-react";
import { submitReview } from "@/app/actions";
import { siteConfig } from "@/config/siteConfig";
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

export default function ReviewModal({ buttonClassName = btnOutline, label = "Write a Review" }) {
  const ref = useRef(null);
  const uid = useId();
  const id = (n) => `${uid}-${n}`;
  const [state, action, pending] = useActionState(submitReview, { ok: false });
  const v = state.values ?? {};
  const e = state.errors ?? {};
  const close = () => ref.current?.close();

  return (
    <>
      <button type="button" className={buttonClassName} onClick={() => ref.current?.showModal()}>
        {label}
      </button>

      <dialog
        ref={ref}
        aria-labelledby={id("title")}
        onClick={(ev) => ev.target === ref.current && close()}
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border-2 border-pine p-0 text-ink backdrop:bg-evergreen/70"
      >
        <div className="max-h-[88vh] overflow-y-auto p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 id={id("title")} className="text-xl font-extrabold text-pine">Share Your Experience</h2>
            <button type="button" onClick={close} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-slate-300 active:bg-slate-100">
              <X className="h-5 w-5" />
            </button>
          </div>

          {state.ok ? (
            <div className="py-8 text-center" role="status">
              <CheckCircle2 className="mx-auto h-12 w-12 text-pine" aria-hidden="true" />
              <p className="mt-3 text-lg font-bold">Thank you!</p>
              <p className="mt-1 text-slate-600">Your review will appear after our team approves it.</p>
              <button type="button" onClick={close} className={`${btnPrimary} mt-5`}>Close</button>
            </div>
          ) : (
            <form action={action} className="mt-5 space-y-4">
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Your Name" htmlFor={id("name")} error={e.name}>
                  <input id={id("name")} name="name" required autoComplete="name" defaultValue={v.name ?? ""} className={input} />
                </Field>
                <Field label="City" htmlFor={id("city")} error={e.city}>
                  <input id={id("city")} name="city" required defaultValue={v.city ?? ""} className={input} />
                </Field>
              </div>
              <Field label="Service" htmlFor={id("service")} error={e.service}>
                <select id={id("service")} name="service" required defaultValue={v.service ?? ""} className={input}>
                  <option value="" disabled>Select…</option>
                  {siteConfig.reviewServiceOptions.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <div>
                <p className="mb-1 text-sm font-semibold">Your Rating</p>
                <StarPicker defaultValue={v.rating ?? 5} />
                {e.rating && <p className="mt-1 text-sm font-medium text-red-700" role="alert">{e.rating}</p>}
              </div>
              <Field label="Your Review" htmlFor={id("text")} error={e.text}>
                <textarea id={id("text")} name="text" rows={4} required minLength={10} maxLength={1000} defaultValue={v.text ?? ""} className={input} />
              </Field>
              <Field label="Email" hint="(optional — never shown publicly)" htmlFor={id("email")} error={e.email}>
                <input id={id("email")} name="email" type="email" autoComplete="email" defaultValue={v.email ?? ""} className={input} />
              </Field>
              {state.message && <p className="rounded-lg border-2 border-red-300 bg-red-50 p-3 text-sm font-medium text-red-800" role="alert">{state.message}</p>}
              <button type="submit" disabled={pending} className={`${btnPrimary} w-full`}>
                {pending ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Submitting…</> : "Submit Review"}
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
