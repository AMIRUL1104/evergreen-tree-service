"use client";

import { useMemo, useState, useTransition } from "react";
import { BadgeCheck, CheckCircle2, EyeOff, Mail, Search, Trash2, X } from "lucide-react";
import { deleteReview, setReviewApproved } from "@/app/admin/actions";
import { useToast } from "@/components/admin/ToastProvider";
import ConfirmButton from "@/components/admin/ConfirmButton";
import Stars from "@/components/Stars";
import Avatar from "@/components/Avatar";

const fmt = (iso) => new Date(iso).toLocaleDateString("en-US", { dateStyle: "medium" });
const ctl = "h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/20";

export default function ReviewsManager({ reviews }) {
  const toast = useToast();
  const [, startTransition] = useTransition();

  const [overrides, setOverrides] = useState({});
  const [removed, setRemoved] = useState(() => new Set());
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [rating, setRating] = useState("All");
  const [source, setSource] = useState("All");
  const [sort, setSort] = useState("newest");
  const [limit, setLimit] = useState(18);

  const items = useMemo(
    () => reviews.filter((r) => !removed.has(r.id)).map((r) => ({ ...r, approved: overrides[r.id] ?? r.approved })),
    [reviews, overrides, removed]
  );
  const counts = useMemo(
    () => ({ All: items.length, Pending: items.filter((r) => !r.approved).length, Approved: items.filter((r) => r.approved).length }),
    [items]
  );

  const visible = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = items.filter(
      (r) =>
        (status === "All" || (status === "Approved") === r.approved) &&
        (rating === "All" || r.rating === Number(rating)) &&
        (source === "All" || (source === "Verified") === r.verified) &&
        (!term || [r.name, r.city, r.service, r.text].join(" ").toLowerCase().includes(term))
    );
    const by = {
      newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
      oldest: (a, b) => a.createdAt.localeCompare(b.createdAt),
      high: (a, b) => b.rating - a.rating || b.createdAt.localeCompare(a.createdAt),
      low: (a, b) => a.rating - b.rating || b.createdAt.localeCompare(a.createdAt),
    };
    return list.sort(by[sort]);
  }, [items, q, status, rating, source, sort]);

  const filtersOn = q || status !== "All" || rating !== "All" || source !== "All";
  const reset = () => { setQ(""); setStatus("All"); setRating("All"); setSource("All"); setLimit(18); };
  const on = (setter) => (e) => { setter(e.target.value); setLimit(18); };

  function toggle(id, next) {
    const prev = items.find((r) => r.id === id)?.approved;
    setOverrides((o) => ({ ...o, [id]: next }));
    startTransition(async () => {
      const res = await setReviewApproved(id, next).catch(() => null);
      if (res?.ok) toast(next ? "Review approved — now live on the website" : "Review hidden from the website");
      else { setOverrides((o) => ({ ...o, [id]: prev })); toast("Could not update review", "error"); }
    });
  }

  function remove(id) {
    setRemoved((s) => new Set(s).add(id));
    startTransition(async () => {
      const res = await deleteReview(id).catch(() => null);
      if (res?.ok) toast("Review deleted");
      else {
        setRemoved((s) => { const n = new Set(s); n.delete(id); return n; });
        toast("Could not delete review", "error");
      }
    });
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-3">
        {["All", "Pending", "Approved"].map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => { setStatus(k); setLimit(18); }}
            className={`rounded-2xl border bg-white p-4 text-left transition-all duration-200 ${status === k ? "border-pine shadow-md ring-2 ring-pine/25" : "border-slate-200 hover:-translate-y-0.5 hover:shadow-md"}`}
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{k === "All" ? "All reviews" : k}</p>
            <p className="mt-1 text-3xl font-extrabold text-ink">{counts[k]}</p>
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input type="search" value={q} onChange={on(setQ)} placeholder="Search name, city, service, review text…" aria-label="Search reviews" className={`${ctl} w-full pl-9`} />
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex">
          <select aria-label="Source" value={source} onChange={on(setSource)} className={ctl}>
            <option value="All">All sources</option>
            <option value="Verified">Verified customers</option>
            <option value="Open">Open (unverified)</option>
          </select>
          <select aria-label="Rating" value={rating} onChange={on(setRating)} className={ctl}>
            <option value="All">Any rating</option>
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}
          </select>
          <select aria-label="Sort" value={sort} onChange={on(setSort)} className={ctl}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="high">Highest rating</option>
            <option value="low">Lowest rating</option>
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-slate-600">
        <p>Showing <strong className="text-ink">{Math.min(visible.length, limit)}</strong> of {visible.length}</p>
        {filtersOn && (
          <button type="button" onClick={reset} className="flex items-center gap-1 font-semibold text-harvest-dark hover:underline">
            <X className="h-4 w-4" aria-hidden="true" /> Clear filters
          </button>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-12 text-center text-slate-600">
          <p className="font-semibold text-ink">No reviews found</p>
          <p className="mt-1 text-sm">{filtersOn ? "Try different filters." : "Customer reviews will appear here."}</p>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {visible.slice(0, limit).map((r) => (
            <li key={r.id} className="flex animate-fade-in flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-center justify-between gap-3">
                <Stars rating={r.rating} />
                <span className={`rounded-full border px-3 py-1 text-xs font-bold ${r.approved ? "border-emerald-300 bg-emerald-50 text-emerald-800" : "border-amber-300 bg-amber-50 text-amber-800"}`}>
                  {r.approved ? "Approved" : "Pending"}
                </span>
              </div>
              <p className="mt-3 flex-1 whitespace-pre-wrap text-sm text-slate-700">&ldquo;{r.text}&rdquo;</p>
              <div className="mt-4 flex items-center gap-3">
                <Avatar name={r.name} />
                <div className="min-w-0 text-sm">
                  <p className="text-slate-600"><strong className="text-ink">{r.name}</strong> • {r.city}</p>
                  {r.verified
                    ? <span className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-800"><BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />Verified Customer</span>
                    : <span className="mt-0.5 inline-block rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">Unverified (open form)</span>}
                </div>
              </div>
              {r.email && <p className="mt-2 flex items-center gap-1 break-all text-xs text-slate-500"><Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />{r.email} <span className="text-slate-400">(private)</span></p>}
              <p className="text-xs text-slate-500">{r.service} • <time suppressHydrationWarning dateTime={r.createdAt}>{fmt(r.createdAt)}</time></p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {r.approved ? (
                  <button type="button" onClick={() => toggle(r.id, false)} className="flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 active:bg-slate-100">
                    <EyeOff className="h-4 w-4" aria-hidden="true" /> Hide
                  </button>
                ) : (
                  <button type="button" onClick={() => toggle(r.id, true)} className="flex min-h-9 items-center gap-1.5 rounded-lg border border-pine bg-gradient-to-r from-pine to-pine-light px-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 active:translate-y-0">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Approve
                  </button>
                )}
                <span className="ml-auto">
                  <ConfirmButton onConfirm={() => remove(r.id)} className="flex min-h-9 items-center gap-1 rounded-lg border border-red-200 bg-white px-3 text-sm font-semibold text-red-700 hover:bg-red-50 active:bg-red-50">
                    <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
                  </ConfirmButton>
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      {visible.length > limit && (
        <div className="text-center">
          <button type="button" onClick={() => setLimit((l) => l + 18)} className="min-h-11 rounded-lg border-2 border-pine px-6 font-bold text-pine transition-colors hover:bg-pine hover:text-white active:bg-pine active:text-white">
            Load more ({visible.length - limit} left)
          </button>
        </div>
      )}
    </div>
  );
}
