"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { deleteWork } from "@/app/admin/actions";
import { siteConfig } from "@/config/siteConfig";
import { cldUrl } from "@/lib/cloudinaryUrl";
import { useToast } from "@/components/admin/ToastProvider";
import ConfirmButton from "@/components/admin/ConfirmButton";
import WorkModal from "@/components/admin/WorkModal";

const ctl = "h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/20";
const catTitle = (slug) => siteConfig.services.find((s) => s.slug === slug)?.title ?? slug;

export default function WorksManager({ works }) {
  const router = useRouter();
  const toast = useToast();
  const [, startTransition] = useTransition();

  const [modal, setModal] = useState(null); // null | { work: null | object }
  const [removed, setRemoved] = useState(() => new Set());
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");

  const visible = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = works.filter(
      (w) =>
        !removed.has(w.id) &&
        (category === "All" || w.category === category) &&
        (!term || [w.title, w.location, catTitle(w.category)].join(" ").toLowerCase().includes(term))
    );
    return list.sort(sort === "newest" ? (a, b) => b.createdAt.localeCompare(a.createdAt) : sort === "oldest" ? (a, b) => a.createdAt.localeCompare(b.createdAt) : (a, b) => a.title.localeCompare(b.title));
  }, [works, removed, q, category, sort]);

  function remove(id) {
    setRemoved((s) => new Set(s).add(id));
    startTransition(async () => {
      const res = await deleteWork(id).catch(() => null);
      if (res?.ok) toast("Work deleted");
      else {
        setRemoved((s) => { const n = new Set(s); n.delete(id); return n; });
        toast(res?.error || "Could not delete work", "error");
      }
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title or location…" aria-label="Search works" className={`${ctl} w-full pl-9`} />
        </div>
        <div className="grid grid-cols-2 gap-2 lg:flex">
          <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)} className={ctl}>
            <option value="All">All categories</option>
            {siteConfig.services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
          </select>
          <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)} className={ctl}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="title">Title A–Z</option>
          </select>
        </div>
        <button
          type="button"
          onClick={() => setModal({ work: null })}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border-2 border-harvest bg-gradient-to-r from-harvest to-amber-400 px-5 font-bold text-ink shadow-md transition-all hover:-translate-y-0.5 hover:from-harvest-dark hover:to-harvest-dark hover:text-white active:translate-y-0"
        >
          <Plus className="h-5 w-5" aria-hidden="true" /> Add New Work
        </button>
      </div>

      <p className="text-sm text-slate-600"><strong className="text-ink">{visible.length}</strong> project{visible.length === 1 ? "" : "s"}</p>

      {visible.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-12 text-center text-slate-600">
          <p className="font-semibold text-ink">{works.length === 0 ? "No projects yet" : "No projects match"}</p>
          <p className="mt-1 text-sm">
            {works.length === 0
              ? "Until you add your first project, the website shows placeholder cards. Click “Add New Work” to get started."
              : "Try a different search or category."}
          </p>
        </div>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((w) => (
            <li key={w.id} className="group animate-fade-in overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="grid grid-cols-2 gap-px bg-slate-200">
                {[["Before", w.before], ["After", w.after]].map(([label, src]) => (
                  <div key={label} className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cldUrl(src, 500)} alt={`${w.title} — ${label}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <span className={`absolute left-2 top-2 rounded px-2 py-0.5 text-[10px] font-bold uppercase text-white ${label === "Before" ? "bg-ink" : "bg-pine"}`}>{label}</span>
                  </div>
                ))}
              </div>
              <div className="p-4">
                <span className="rounded-full bg-pine/10 px-2.5 py-0.5 text-xs font-bold text-pine">{catTitle(w.category)}</span>
                <h3 className="mt-2 font-bold text-ink">{w.title}</h3>
                {w.location && <p className="mt-0.5 flex items-center gap-1 text-sm text-slate-600"><MapPin className="h-4 w-4" aria-hidden="true" />{w.location}</p>}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <button type="button" onClick={() => setModal({ work: w })} className="flex min-h-9 items-center gap-1.5 rounded-lg border border-pine px-3 text-sm font-bold text-pine transition-colors hover:bg-pine hover:text-white active:bg-pine active:text-white">
                    <Pencil className="h-4 w-4" aria-hidden="true" /> Edit
                  </button>
                  <span className="ml-auto">
                    <ConfirmButton onConfirm={() => remove(w.id)} className="flex min-h-9 items-center gap-1 rounded-lg border border-red-200 bg-white px-3 text-sm font-semibold text-red-700 hover:bg-red-50 active:bg-red-50">
                      <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
                    </ConfirmButton>
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {modal && (
        <WorkModal
          key={modal.work?.id ?? "new"}
          work={modal.work}
          onClose={() => setModal(null)}
          onSaved={() => router.refresh()}
        />
      )}
    </div>
  );
}
