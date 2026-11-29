"use client";

import Image from "next/image";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { cardHover } from "@/lib/ui";

export default function BeforeAfter({ item }) {
  const [view, setView] = useState("after");
  const src = view === "before" ? item.before : item.after;

  return (
    <article className={`${cardHover} group h-full overflow-hidden`}>
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
        {/* key → re-mount so the short fade plays on every toggle */}
        <div key={view} className="absolute inset-0 animate-fade-in">
          {src ? (
            <Image
              src={src}
              alt={`${item.title} — ${view}`}
              fill
              sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className={`flex h-full items-center justify-center bg-gradient-to-br text-sm font-bold uppercase tracking-wide ${view === "before" ? "from-slate-300 to-slate-400 text-slate-700" : "from-pine/10 to-pine-light/30 text-pine"}`}>
              {view} photo
            </div>
          )}
        </div>
        <span className={`absolute left-3 top-3 rounded-md px-2.5 py-1 text-xs font-bold uppercase text-white ${view === "before" ? "bg-ink" : "bg-pine"}`}>{view}</span>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-pine">{item.title}</h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-slate-600"><MapPin className="h-4 w-4" aria-hidden="true" />{item.location}</p>
        <div role="group" aria-label="Show before or after" className="mt-3 grid grid-cols-2 gap-1 rounded-lg border-2 border-pine p-1">
          {["before", "after"].map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`min-h-10 rounded-md text-sm font-bold capitalize transition-colors ${view === v ? "bg-gradient-to-r from-pine to-pine-light text-white" : "text-pine hover:bg-pine/10 active:bg-pine/10"}`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}
