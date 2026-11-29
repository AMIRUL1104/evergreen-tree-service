"use client";

import { useState } from "react";
import { Star } from "lucide-react";

const LABELS = { 1: "Poor", 2: "Fair", 3: "Good", 4: "Very good", 5: "Excellent" };

export default function StarPicker({ name = "rating", defaultValue = 5 }) {
  const [value, setValue] = useState(Number(defaultValue) || 5);
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  return (
    <div>
      <input type="hidden" name={name} value={value} />
      <div role="radiogroup" aria-label="Rating" className="flex gap-1" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            onClick={() => setValue(n)}
            onMouseEnter={() => setHover(n)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-transparent transition-transform hover:scale-110 focus-visible:border-pine active:scale-95"
          >
            <Star className={`h-8 w-8 transition-colors ${n <= shown ? "fill-harvest text-harvest" : "text-slate-300"}`} aria-hidden="true" />
          </button>
        ))}
      </div>
      <p className="mt-1 text-sm font-semibold text-slate-600">{LABELS[value]}</p>
    </div>
  );
}
