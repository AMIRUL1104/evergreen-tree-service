"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { BadgeCheck, CalendarDays, ChevronDown, Loader2, Mail, MapPin, Phone, RefreshCw, Search, Send, Trash2, X } from "lucide-react";
import { createReviewInvite, deleteQuote, setQuoteStatus } from "@/app/admin/actions";
import { siteConfig } from "@/config/siteConfig";
import { buildReviewMessage } from "@/config/reviewConfig";
import { useToast } from "@/components/admin/ToastProvider";
import ConfirmButton from "@/components/admin/ConfirmButton";

const STATUSES = ["New", "Contacted", "Completed"];
const BADGE = {
  New: "border-amber-300 bg-amber-50 text-amber-800",
  Contacted: "border-sky-300 bg-sky-50 text-sky-800",
  Completed: "border-emerald-300 bg-emerald-50 text-emerald-800",
};
const ACTIVE = {
  New: "border-amber-500 bg-amber-500 text-white",
  Contacted: "border-sky-600 bg-sky-600 text-white",
  Completed: "border-emerald-600 bg-emerald-600 text-white",
};
const URGENCY_RANK = { emergency: 0, "this-week": 1, "two-weeks": 2, flexible: 3 };
const urgencyLabel = (v) => siteConfig.urgencyOptions.find((u) => u.value === v)?.label ?? v;
const fmt = (iso) => new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
const initials = (n) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  try {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch { return false; }
}
const ctl = "h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/20";

export default function QuotesManager({ quotes }) {
  const router = useRouter();
  const toast = useToast();
  const [, startTransition] = useTransition();

  const [overrides, setOverrides] = useState({});
  const [removed, setRemoved] = useState(() => new Set());
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [service, setService] = useState("All");
  const [urgency, setUrgency] = useState("All");
  const [sort, setSort] = useState("newest");
  const [limit, setLimit] = useState(20);
  const [open, setOpen] = useState(null);
  const [reviewOv, setReviewOv] = useState({});
  const [busyId, setBusyId] = useState(null);
  const [panel, setPanel] = useState(null); // { id, text } — fallback when clipboard is blocked

  const items = useMemo(
    () => quotes.filter((x) => !removed.has(x.id)).map((x) => ({ ...x, status: overrides[x.id] ?? x.status, reviewState: reviewOv[x.id] ?? x.reviewState })),
    [quotes, overrides, removed, reviewOv]
  );
  const counts = useMemo(() => {
    const c = { All: items.length, New: 0, Contacted: 0, Completed: 0 };
    items.forEach((x) => c[x.status]++);
    return c;
  }, [items]);
  const services = useMemo(() => [...new Set(items.map((x) => x.service))].sort(), [items]);

  const visible = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = items.filter(
      (x) =>
        (status === "All" || x.status === status) &&
        (service === "All" || x.service === service) &&
        (urgency === "All" || x.urgency === urgency) &&
        (!term || [x.fullName, x.phone, x.email, x.cityZip, x.service, x.details].join(" ").toLowerCase().includes(term))
    );
    const by = {
      newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
      oldest: (a, b) => a.createdAt.localeCompare(b.createdAt),
      name: (a, b) => a.fullName.localeCompare(b.fullName),
      urgency: (a, b) => (URGENCY_RANK[a.urgency] ?? 9) - (URGENCY_RANK[b.urgency] ?? 9) || b.createdAt.localeCompare(a.createdAt),
    };
    return list.sort(by[sort]);
  }, [items, q, status, service, urgency, sort]);

  const filtersOn = q || status !== "All" || service !== "All" || urgency !== "All";
  const reset = () => { setQ(""); setStatus("All"); setService("All"); setUrgency("All"); setLimit(20); };
  const on = (setter) => (e) => { setter(e.target.value); setLimit(20); };

  function changeStatus(id, next) {
    const prev = items.find((x) => x.id === id)?.status;
    if (prev === next) return;
    setOverrides((o) => ({ ...o, [id]: next }));
    startTransition(async () => {
      const res = await setQuoteStatus(id, next).catch(() => null);
      if (res?.ok) toast(`Marked as ${next}`);
      else { setOverrides((o) => ({ ...o, [id]: prev })); toast("Could not update status", "error"); }
    });
  }

  function remove(id) {
    setRemoved((s) => new Set(s).add(id));
    startTransition(async () => {
      const res = await deleteQuote(id).catch(() => null);
      if (res?.ok) toast("Request deleted");
      else {
        setRemoved((s) => { const n = new Set(s); n.delete(id); return n; });
        toast("Could not delete request", "error");
      }
    });
  }

  async function requestReview(x) {
    setBusyId(x.id);
    const res = await createReviewInvite(x.id).catch(() => null);
    setBusyId(null);
    if (!res?.ok) { toast(res?.error || "Could not create the review link", "error"); return; }
    const link = `${window.location.origin}/review/${res.token}`;
    const text = buildReviewMessage({ fullName: x.fullName, service: x.service, link });
    setReviewOv((o) => ({ ...o, [x.id]: "requested" }));
    if (await copyText(text)) {
      toast("Review request message copied — paste it to your customer");
    } else {
      setPanel({ id: x.id, text });
      toast("Couldn't copy automatically — copy the message below", "error");
    }
  }

  const tabs = [
    { key: "All", label: "All requests", bar: "bg-slate-700" },
    { key: "New", label: "New", bar: "bg-amber-500" },
    { key: "Contacted", label: "Contacted", bar: "bg-sky-600" },
    { key: "Completed", label: "Completed", bar: "bg-emerald-600" },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => { setStatus(t.key); setLimit(20); }}
            className={`relative overflow-hidden rounded-2xl border bg-white p-4 text-left transition-all duration-200 ${
              status === t.key ? "border-pine shadow-md ring-2 ring-pine/25" : "border-slate-200 hover:-translate-y-0.5 hover:shadow-md"
            }`}
          >
            <span className={`absolute inset-x-0 top-0 h-1 ${t.bar}`} />
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t.label}</p>
            <p className="mt-1 text-3xl font-extrabold text-ink">{counts[t.key]}</p>
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={q}
            onChange={on(setQ)}
            placeholder="Search name, phone, email, city, details…"
            aria-label="Search quote requests"
            className={`${ctl} w-full pl-9`}
          />
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:flex">
          <select aria-label="Service" value={service} onChange={on(setService)} className={ctl}>
            <option value="All">All services</option>
            {services.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select aria-label="Urgency" value={urgency} onChange={on(setUrgency)} className={ctl}>
            <option value="All">Any urgency</option>
            {siteConfig.urgencyOptions.map((u) => <option key={u.value} value={u.value}>{u.label}</option>)}
          </select>
          <select aria-label="Sort" value={sort} onChange={on(setSort)} className={ctl}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="urgency">Most urgent</option>
            <option value="name">Name A–Z</option>
          </select>
          <button
            type="button"
            onClick={() => startTransition(() => { router.refresh(); toast("Refreshed"); })}
            className={`${ctl} flex items-center justify-center gap-2 hover:bg-slate-50`}
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" /> Refresh
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-slate-600">
        <p>Showing <strong className="text-ink">{Math.min(visible.length, limit)}</strong> of {visible.length} result{visible.length === 1 ? "" : "s"}</p>
        {filtersOn && (
          <button type="button" onClick={reset} className="flex items-center gap-1 font-semibold text-harvest-dark hover:underline">
            <X className="h-4 w-4" aria-hidden="true" /> Clear filters
          </button>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-12 text-center text-slate-600">
          <p className="font-semibold text-ink">No requests found</p>
          <p className="mt-1 text-sm">{filtersOn ? "Try different filters or a different search." : "New estimate requests will appear here."}</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {visible.slice(0, limit).map((x) => {
            const expanded = open === x.id;
            return (
              <li key={x.id} className="animate-fade-in overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
                <div className="flex flex-wrap items-start gap-4 p-4 sm:p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pine to-pine-light text-sm font-bold text-white">
                    {initials(x.fullName)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-ink">{x.fullName}</h3>
                      {x.urgency === "emergency" && <span className="rounded-full bg-red-600 px-2.5 py-0.5 text-xs font-bold text-white">EMERGENCY</span>}
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-pine">{x.service}</p>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
                      <span className="flex items-center gap-1"><MapPin className="h-4 w-4" aria-hidden="true" />{x.cityZip}</span>
                      <a href={`tel:${x.phone}`} className="flex items-center gap-1 font-medium hover:text-pine"><Phone className="h-4 w-4" aria-hidden="true" />{x.phone}</a>
                      {x.email && <a href={`mailto:${x.email}`} className="flex items-center gap-1 hover:text-pine"><Mail className="h-4 w-4" aria-hidden="true" /><span className="break-all">{x.email}</span></a>}
                      <span className="flex items-center gap-1"><CalendarDays className="h-4 w-4" aria-hidden="true" /><time suppressHydrationWarning dateTime={x.createdAt}>{fmt(x.createdAt)}</time></span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className={`rounded-full border px-3 py-1 text-xs font-bold ${BADGE[x.status]}`}>{x.status}</span>
                    {x.status === "Completed" && x.reviewState === "requested" && <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-800">Review requested</span>}
                    {x.reviewState === "received" && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800"><BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />Review received</span>}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 bg-slate-50/70 px-4 py-3 sm:px-5">
                  <div role="group" aria-label="Change status" className="inline-flex overflow-hidden rounded-lg border border-slate-300 bg-white">
                    {STATUSES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={x.status === s}
                        onClick={() => changeStatus(x.id, s)}
                        className={`min-h-9 border-r border-slate-300 px-3 text-sm font-semibold transition-colors last:border-r-0 ${x.status === s ? ACTIVE[s] : "text-slate-700 hover:bg-slate-100 active:bg-slate-100"}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? null : x.id)}
                    className="flex min-h-9 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 active:bg-slate-100"
                  >
                    Details <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                  {x.status === "Completed" && x.reviewState !== "received" && (
                    <button
                      type="button"
                      disabled={busyId === x.id}
                      onClick={() => requestReview(x)}
                      title="Creates a one-time link (valid 30 days) and copies a ready-to-send message"
                      className="flex min-h-9 items-center gap-1.5 rounded-lg border border-harvest bg-gradient-to-r from-harvest to-amber-400 px-3 text-sm font-bold text-ink shadow-sm transition-all hover:-translate-y-0.5 hover:from-harvest-dark hover:to-harvest-dark hover:text-white active:translate-y-0 disabled:opacity-60"
                    >
                      {busyId === x.id ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
                      {x.reviewState === "requested" ? "Request Review Again" : "Request Review"}
                    </button>
                  )}
                  <span className="ml-auto">
                    <ConfirmButton
                      onConfirm={() => remove(x.id)}
                      className="flex min-h-9 items-center gap-1 rounded-lg border border-red-200 bg-white px-3 text-sm font-semibold text-red-700 hover:bg-red-50 active:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
                    </ConfirmButton>
                  </span>
                </div>

                {panel?.id === x.id && (
                  <div className="animate-fade-in space-y-2 border-t border-slate-100 bg-amber-50/60 p-4 sm:p-5">
                    <p className="text-sm font-semibold text-ink">Copy this message and send it to {x.fullName.split(/\s+/)[0]}:</p>
                    <textarea readOnly rows={9} value={panel.text} onFocus={(e) => e.target.select()} className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm" />
                    <div className="flex gap-2">
                      <button type="button" onClick={async () => { if (await copyText(panel.text)) { toast("Copied"); setPanel(null); } else toast("Press Ctrl/Cmd + C to copy", "error"); }} className="min-h-9 rounded-lg bg-pine px-4 text-sm font-bold text-white active:bg-pine-light">Copy</button>
                      <button type="button" onClick={() => setPanel(null)} className="min-h-9 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50">Close</button>
                    </div>
                  </div>
                )}

                {expanded && (
                  <div className="animate-fade-in border-t border-slate-100 p-4 text-sm sm:p-5">
                    <dl className="grid gap-3 sm:grid-cols-3">
                      <div><dt className="text-xs font-semibold uppercase text-slate-500">Urgency</dt><dd className="mt-0.5 font-medium">{urgencyLabel(x.urgency)}</dd></div>
                      <div><dt className="text-xs font-semibold uppercase text-slate-500">Preferred date</dt><dd className="mt-0.5 font-medium">{x.preferredDate || "—"}</dd></div>
                      <div><dt className="text-xs font-semibold uppercase text-slate-500">Email</dt><dd className="mt-0.5 break-all font-medium">{x.email || "—"}</dd></div>
                    </dl>
                    <p className="mt-4 text-xs font-semibold uppercase text-slate-500">Job details</p>
                    <p className="mt-1 whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-slate-700">{x.details || "No details provided."}</p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {visible.length > limit && (
        <div className="text-center">
          <button type="button" onClick={() => setLimit((l) => l + 20)} className="min-h-11 rounded-lg border-2 border-pine px-6 font-bold text-pine transition-colors hover:bg-pine hover:text-white active:bg-pine active:text-white">
            Load more ({visible.length - limit} left)
          </button>
        </div>
      )}
    </div>
  );
}
