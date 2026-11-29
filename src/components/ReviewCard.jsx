import { BadgeCheck } from "lucide-react";
import { cardHover } from "@/lib/ui";
import Avatar from "@/components/Avatar";
import Stars from "@/components/Stars";

export default function ReviewCard({ review, clamp = false }) {
  return (
    <figure className={`${cardHover} relative flex h-full flex-col overflow-hidden p-6`}>
      <span aria-hidden="true" className="pointer-events-none absolute -right-1 -top-4 select-none bg-gradient-to-b from-harvest/40 to-transparent bg-clip-text text-8xl font-extrabold leading-none text-transparent">&rdquo;</span>

      <div className="flex items-center gap-3">
        <Avatar name={review.name} />
        <div className="min-w-0">
          <p className="truncate font-bold text-pine">{review.name}</p>
          <p className="truncate text-sm text-slate-600">{review.city}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Stars rating={review.rating} />
        {review.verified && (
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
            <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" /> Verified Customer
          </span>
        )}
      </div>

      <blockquote className={`mt-3 flex-1 text-slate-700 ${clamp ? "line-clamp-6" : ""}`}>&ldquo;{review.text}&rdquo;</blockquote>
      <figcaption className="mt-4 border-t border-slate-200 pt-3 text-xs font-semibold text-slate-600">{review.service}</figcaption>
    </figure>
  );
}
