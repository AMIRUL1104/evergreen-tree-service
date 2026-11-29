"use client";

import { useEffect, useState } from "react";

/** Two-step destructive button: click → "Confirm / Cancel" (auto-cancels after 4s). */
export default function ConfirmButton({ onConfirm, children, confirmLabel = "Yes, delete", className = "", disabled = false }) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(false), 4000);
    return () => clearTimeout(t);
  }, [armed]);

  if (armed) {
    return (
      <span className="inline-flex animate-fade-in items-center gap-1.5">
        <button
          type="button"
          onClick={() => { setArmed(false); onConfirm(); }}
          className="min-h-9 rounded-lg bg-red-600 px-3 text-sm font-bold text-white transition-colors hover:bg-red-700 active:bg-red-700"
        >
          {confirmLabel}
        </button>
        <button
          type="button"
          onClick={() => setArmed(false)}
          className="min-h-9 rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 active:bg-slate-100"
        >
          Cancel
        </button>
      </span>
    );
  }
  return (
    <button type="button" disabled={disabled} onClick={() => setArmed(true)} className={className}>
      {children}
    </button>
  );
}
