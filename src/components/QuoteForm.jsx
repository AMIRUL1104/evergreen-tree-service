"use client";

import { useActionState, useId } from "react";
import { CheckCircle2, Loader2, Phone } from "lucide-react";
import { submitQuote } from "@/app/actions";
import { siteConfig } from "@/config/siteConfig";
import { btnPrimary, input } from "@/lib/ui";

function Field({ label, htmlFor, error, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-ink">{label}</label>
      {children}
      {error && <p className="mt-1 text-sm font-medium text-red-700" role="alert">{error}</p>}
    </div>
  );
}

/** compact = short hero version; default = full contact-page version. */
export default function QuoteForm({ defaultService = "", compact = false }) {
  const uid = useId();
  const id = (n) => `${uid}-${n}`;
  const [state, action, pending] = useActionState(submitQuote, { ok: false });
  const v = state.values ?? {};
  const e = state.errors ?? {};

  if (state.ok) {
    return (
      <div className="rounded-2xl border-2 border-pine bg-white p-6 text-center" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-pine" aria-hidden="true" />
        <h3 className="mt-3 text-xl font-extrabold text-pine">Request received!</h3>
        <p className="mt-2 text-slate-700">We&apos;ll contact you shortly with your free estimate. For emergencies, call now:</p>
        <a href={`tel:${siteConfig.phoneHref}`} className={`${btnPrimary} mt-4`}>
          <Phone className="h-5 w-5" aria-hidden="true" /> {siteConfig.phone}
        </a>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <Field label="Full Name" htmlFor={id("name")} error={e.fullName}>
        <input id={id("name")} name="fullName" required autoComplete="name" defaultValue={v.fullName ?? ""} className={input} />
      </Field>

      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <Field label="Phone" htmlFor={id("phone")} error={e.phone}>
          <input id={id("phone")} name="phone" type="tel" inputMode="tel" required autoComplete="tel" defaultValue={v.phone ?? ""} className={input} />
        </Field>
        {!compact && (
          <Field label="Email" htmlFor={id("email")} error={e.email}>
            <input id={id("email")} name="email" type="email" required autoComplete="email" defaultValue={v.email ?? ""} className={input} />
          </Field>
        )}
      </div>

      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <Field label="City / ZIP Code" htmlFor={id("city")} error={e.cityZip}>
          <input id={id("city")} name="cityZip" required autoComplete="postal-code" defaultValue={v.cityZip ?? ""} className={input} />
        </Field>
        <Field label="Service Needed" htmlFor={id("service")} error={e.service}>
          <select id={id("service")} name="service" required defaultValue={v.service ?? defaultService} className={input}>
            <option value="" disabled>Select a service</option>
            {siteConfig.services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
            <option value="other">Other / Not sure</option>
          </select>
        </Field>
      </div>

      {!compact && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Urgency" htmlFor={id("urgency")}>
              <select id={id("urgency")} name="urgency" defaultValue={v.urgency ?? "flexible"} className={input}>
                {siteConfig.urgencyOptions.map((u) => <option key={u.value} value={u.value}>{u.label}</option>)}
              </select>
            </Field>
            <Field label="Preferred Date (optional)" htmlFor={id("date")} error={e.preferredDate}>
              <input id={id("date")} name="preferredDate" type="date" defaultValue={v.preferredDate ?? ""} className={input} />
            </Field>
          </div>
          <Field label="Job Details" htmlFor={id("details")}>
            <textarea id={id("details")} name="details" rows={4} maxLength={2000} defaultValue={v.details ?? ""} placeholder="Tree type, size, location on property, any hazards…" className={input} />
          </Field>
        </>
      )}

      {state.message && <p className="rounded-lg border-2 border-red-300 bg-red-50 p-3 text-sm font-medium text-red-800" role="alert">{state.message}</p>}

      <button type="submit" disabled={pending} className={`${btnPrimary} w-full`}>
        {pending ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending…</> : "Request Free Estimate"}
      </button>
      <p className="text-center text-xs text-slate-600">No obligation. We never share your information.</p>
    </form>
  );
}
