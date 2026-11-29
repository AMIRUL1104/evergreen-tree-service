"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { createWork, getUploadSignature, updateWork } from "@/app/admin/actions";
import { siteConfig } from "@/config/siteConfig";
import { cldUrl } from "@/lib/cloudinaryUrl";
import { useToast } from "@/components/admin/ToastProvider";

const MAX_BYTES = 20 * 1024 * 1024;
const field = "w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-base text-ink focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/20";

/** Downscale big phone photos before upload (faster, cheaper). Falls back to the original file. */
async function resizeImage(file, max = 2000) {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
    if (scale === 1 && file.size < 2_500_000) return file;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d").drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((res) => canvas.toBlob(res, "image/jpeg", 0.86));
    return blob ?? file;
  } catch {
    return file;
  }
}

async function uploadToCloudinary(file, sig) {
  const body = new FormData();
  body.append("file", await resizeImage(file), file.name);
  body.append("api_key", sig.apiKey);
  body.append("timestamp", String(sig.timestamp));
  body.append("signature", sig.signature);
  body.append("folder", sig.folder);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`, { method: "POST", body });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.error?.message || "Image upload failed.");
  return { url: json.secure_url, publicId: json.public_id };
}

function Picker({ label, kind, preview, onPick, disabled }) {
  return (
    <div>
      <p className="mb-1.5 text-sm font-semibold">{label}</p>
      <label className={`group relative flex aspect-[4/3] cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 transition-colors hover:border-pine hover:bg-pine/5 ${disabled ? "pointer-events-none opacity-60" : ""}`}>
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt={`${kind} preview`} className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <span className="flex flex-col items-center gap-1 text-sm font-medium text-slate-500">
            <ImagePlus className="h-7 w-7" aria-hidden="true" /> Choose photo
          </span>
        )}
        {preview && (
          <span className="absolute inset-x-0 bottom-0 bg-ink/70 py-1.5 text-center text-xs font-bold text-white opacity-100 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100">
            Click to replace
          </span>
        )}
        <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => onPick(kind, e.target.files?.[0])} />
      </label>
    </div>
  );
}

export default function WorkModal({ work, onClose, onSaved }) {
  const ref = useRef(null);
  const toast = useToast();
  const editing = Boolean(work);

  const [title, setTitle] = useState(work?.title ?? "");
  const [location, setLocation] = useState(work?.location ?? "");
  const [category, setCategory] = useState(work?.category ?? siteConfig.services[0].slug);
  const [files, setFiles] = useState({ before: null, after: null });
  const [previews, setPreviews] = useState({
    before: work ? cldUrl(work.before, 600) : null,
    after: work ? cldUrl(work.after, 600) : null,
  });
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  useEffect(() => { ref.current?.showModal(); }, []);
  useEffect(() => () => { // revoke blob URLs on unmount
    Object.values(previews).forEach((u) => u?.startsWith("blob:") && URL.revokeObjectURL(u));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function pick(kind, file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) return setError("Please choose an image file.");
    if (file.size > MAX_BYTES) return setError("Image is too large (max 20 MB).");
    setError("");
    setFiles((f) => ({ ...f, [kind]: file }));
    setPreviews((p) => {
      if (p[kind]?.startsWith("blob:")) URL.revokeObjectURL(p[kind]);
      return { ...p, [kind]: URL.createObjectURL(file) };
    });
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    if (title.trim().length < 2) return setError("Please enter a title.");
    if (!editing && (!files.before || !files.after)) return setError("Both before and after photos are required.");

    try {
      const payload = { title, location, category };
      if (files.before || files.after) {
        setBusy("Preparing upload…");
        const sig = await getUploadSignature();
        if (!sig.ok) throw new Error(sig.error);
        for (const kind of ["before", "after"]) {
          if (!files[kind]) continue;
          setBusy(`Uploading ${kind} photo…`);
          const up = await uploadToCloudinary(files[kind], sig);
          payload[`${kind}Url`] = up.url;
          payload[`${kind}PublicId`] = up.publicId;
        }
      }
      setBusy("Saving…");
      const res = editing ? await updateWork(work.id, payload) : await createWork(payload);
      if (!res?.ok) throw new Error(res?.error || "Could not save.");
      toast(editing ? "Work updated" : "Work added — it's now live on the website");
      onSaved();
      ref.current?.close();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setBusy("");
    }
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onCancel={(e) => busy && e.preventDefault()}
      onClick={(e) => e.target === ref.current && !busy && ref.current.close()}
      className="m-auto w-[calc(100%-1.5rem)] max-w-2xl animate-fade-in rounded-2xl border border-slate-200 p-0 text-ink shadow-2xl backdrop:bg-evergreen/70"
    >
      <form onSubmit={onSubmit} className="max-h-[90vh] overflow-y-auto p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-pine">{editing ? "Edit Work" : "Add New Work"}</h2>
            <p className="mt-1 text-sm text-slate-600">{editing ? "Photos are optional — leave them to keep the current ones." : "Upload a before & after photo of the completed job."}</p>
          </div>
          <button type="button" disabled={Boolean(busy)} onClick={() => ref.current?.close()} aria-label="Close" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 hover:bg-slate-100 active:bg-slate-100 disabled:opacity-50">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="wk-title" className="mb-1.5 block text-sm font-semibold">Title</label>
            <input id="wk-title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} required placeholder="e.g. Oversized Oak Removal" className={field} disabled={Boolean(busy)} />
          </div>
          <div>
            <label htmlFor="wk-loc" className="mb-1.5 block text-sm font-semibold">Location (city / area)</label>
            <input id="wk-loc" value={location} onChange={(e) => setLocation(e.target.value)} maxLength={100} placeholder="e.g. Westlake" className={field} disabled={Boolean(busy)} />
          </div>
          <div>
            <label htmlFor="wk-cat" className="mb-1.5 block text-sm font-semibold">Category</label>
            <select id="wk-cat" value={category} onChange={(e) => setCategory(e.target.value)} className={field} disabled={Boolean(busy)}>
              {siteConfig.services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
            </select>
          </div>
          <Picker label="Before photo" kind="before" preview={previews.before} onPick={pick} disabled={Boolean(busy)} />
          <Picker label="After photo" kind="after" preview={previews.after} onPick={pick} disabled={Boolean(busy)} />
        </div>

        {error && <p className="mt-4 rounded-lg border border-red-300 bg-red-50 p-3 text-sm font-medium text-red-800" role="alert">{error}</p>}

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" disabled={Boolean(busy)} onClick={() => ref.current?.close()} className="min-h-12 rounded-lg border-2 border-slate-300 px-5 font-bold text-slate-700 hover:bg-slate-100 active:bg-slate-100 disabled:opacity-50">
            Cancel
          </button>
          <button type="submit" disabled={Boolean(busy)} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 border-harvest bg-gradient-to-r from-harvest to-amber-400 px-6 font-bold text-ink shadow-md transition-all hover:-translate-y-0.5 hover:from-harvest-dark hover:to-harvest-dark hover:text-white active:translate-y-0 disabled:opacity-70">
            {busy ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> {busy}</> : editing ? "Save Changes" : "Add Work"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
