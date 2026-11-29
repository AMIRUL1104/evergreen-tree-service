"use client";

import { useMemo, useState } from "react";
import { BadgeCheck, Info, Star } from "lucide-react";
import { reviewConfig } from "@/config/reviewConfig";
import { btnPrimary } from "@/lib/ui";
import ReviewCard from "@/components/ReviewCard";
import ReviewModal from "@/components/ReviewModal";

const ctl = "h-11 rounded-lg border-2 border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 transition-colors hover:border-pine focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/20";
const PAGE = 12;

export default function ReviewsBrowser({ reviews, stats }) {
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [rating, setRating] = useState(0);
  const [sort, setSort] = useState("newest");
  const [limit, setLimit] = useState(PAGE);

  const visible = useMemo(() => {
    const list = reviews.filter((r) => (!verifiedOnly || r.verified) && (!rating || r.rating === rating));
    const by = {
      newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
      oldest: (a, b) => a.createdAt.localeCompare(b.createdAt),
      high: (a, b) => b.rating - a.rating || b.createdAt.localeCompare(a.createdAt),
      low: (a, b) => a.rating - b.rating || b.createdAt.localeCompare(a.createdAt),
    };
    return list.sort(by[sort]);
  }, [reviews, verifiedOnly, rating, sort]);

  const verifiedCount = reviews.filter((r) => r.verified).length;
  const reset = () => { setLimit(PAGE); };

  return (
    <div className="space-y-8">
      {/* summary */}
      <div className="grid gap-6 rounded-2xl border border-slate-300 bg-white p-6 shadow-sm md:grid-cols-[minmax(0,260px)_1fr] md:p-8">
        <div className="text-center md:border-r md:border-slate-200 md:pr-8">
          <p className="bg-gradient-to-r from-pine to-harvest-dark bg-clip-text text-6xl font-extrabold text-transparent">
            {stats.count ? stats.avg.toFixed(1) : "—"}
          </p>
          <div className="mt-2 flex justify-center gap-1" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} className={`h-6 w-6 ${n <= Math.round(stats.avg) ? "fill-harvest text-harvest" : "text-slate-300"}`} />
            ))}
          </div>
          <p className="mt-2 text-sm font-semibold text-slate-600">{stats.count} review{stats.count === 1 ? "" : "s"}</p>
          <div className="mt-5"><ReviewModal buttonClassName={`${btnPrimary} w-full`} /></div>
        </div>

        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((n) => {
            const count = stats.dist[n] ?? 0;
            const pct = stats.count ? Math.round((count / stats.count) * 100) : 0;
            return (
              <button
                key={n}
                type="button"
                onClick={() => { setRating(rating === n ? 0 : n); reset(); }}
                aria-pressed={rating === n}
                className={`group flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-sm transition-colors ${rating === n ? "bg-pine/10" : "hover:bg-slate-100 active:bg-slate-100"}`}
              >
                <span className="flex w-10 shrink-0 items-center gap-1 font-bold text-pine">{n}<Star className="h-4 w-4 fill-harvest text-harvest" aria-hidden="true" /></span>
                <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200">
                  <span className="block h-full rounded-full bg-gradient-to-r from-harvest to-amber-300 transition-all duration-500" style={{ width: `${pct}%` }} />
                </span>
                <span className="w-10 shrink-0 text-right font-semibold text-slate-600">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* verification disclosure (shown right next to the reviews) */}
      <p id="how-it-works" className="flex gap-3 rounded-xl border border-slate-300 bg-white p-4 text-sm text-slate-700">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-pine" aria-hidden="true" />
        <span>{reviewConfig.policy}</span>
      </p>

      {/* toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          aria-pressed={verifiedOnly}
          onClick={() => { setVerifiedOnly((v) => !v); reset(); }}
          className={`flex min-h-11 items-center gap-2 rounded-full border-2 px-4 text-sm font-bold transition-colors ${verifiedOnly ? "border-emerald-700 bg-emerald-700 text-white" : "border-emerald-700 bg-white text-emerald-800 hover:bg-emerald-50 active:bg-emerald-50"}`}
        >
          <BadgeCheck className="h-4 w-4" aria-hidden="true" /> Verified only ({verifiedCount})
        </button>
        {rating > 0 && (
          <button type="button" onClick={() => { setRating(0); reset(); }} className="min-h-11 rounded-full border-2 border-pine bg-pine px-4 text-sm font-bold text-white">
            {rating} stars ✕
          </button>
        )}
        <label className="ml-auto flex items-center gap-2 text-sm font-semibold text-slate-600">
          Sort
          <select value={sort} onChange={(e) => { setSort(e.target.value); reset(); }} className={ctl}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="high">Highest rating</option>
            <option value="low">Lowest rating</option>
          </select>
        </label>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-12 text-center text-slate-600">
          <p className="font-semibold text-ink">{reviews.length ? "No reviews match these filters" : "No reviews yet"}</p>
          <p className="mt-1 text-sm">{reviews.length ? "Try removing a filter." : "Be the first to share your experience!"}</p>
        </div>
      ) : (
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.slice(0, limit).map((r) => (
            <li key={r.id} className="animate-fade-in"><ReviewCard review={r} /></li>
          ))}
        </ul>
      )}

      {visible.length > limit && (
        <div className="text-center">
          <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="min-h-12 rounded-lg border-2 border-pine bg-white px-6 font-bold text-pine transition-colors hover:bg-pine hover:text-white active:bg-pine active:text-white">
            Load more ({visible.length - limit} left)
          </button>
        </div>
      )}
    </div>
  );
}
