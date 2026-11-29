import { Star } from "lucide-react";

export default function Stars({ rating = 5 }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          aria-hidden="true"
          className={`h-5 w-5 ${n <= rating ? "fill-harvest text-harvest" : "text-slate-300"}`}
        />
      ))}
    </div>
  );
}
