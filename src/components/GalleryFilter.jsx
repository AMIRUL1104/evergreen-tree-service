"use client";

import { useState } from "react";
import BeforeAfter from "@/components/BeforeAfter";

export default function GalleryFilter({ items, filters }) {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? items : items.filter((i) => i.category === active);
  const all = [{ slug: "all", label: "All Projects" }, ...filters];

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {all.map((f) => (
          <button
            key={f.slug}
            type="button"
            aria-pressed={active === f.slug}
            onClick={() => setActive(f.slug)}
            className={`min-h-11 rounded-full border-2 border-pine px-4 text-sm font-bold transition-colors ${active === f.slug ? "bg-pine text-white" : "bg-white text-pine active:bg-pine/10"}`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((g) => <BeforeAfter key={g.id} item={g} />)}
      </div>
      {shown.length === 0 && <p className="mt-8 text-slate-600">No projects in this category yet.</p>}
    </div>
  );
}
