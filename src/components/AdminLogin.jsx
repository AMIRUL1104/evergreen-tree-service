"use client";

import { useActionState } from "react";
import { Loader2, Lock, TreePine } from "lucide-react";
import { loginAction } from "@/app/admin/actions";
import { btnPrimary, input } from "@/lib/ui";

export default function AdminLogin({ configured }) {
  const [state, action, pending] = useActionState(loginAction, {});
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-evergreen via-pine to-pine-light p-4">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-80 w-80 animate-float rounded-full bg-[radial-gradient(circle,rgba(217,119,6,0.30),transparent_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 animate-float-reverse rounded-full bg-[radial-gradient(circle,rgba(74,222,128,0.18),transparent_70%)]" />

      <div className="relative w-full max-w-sm animate-rise rounded-2xl border border-white/25 bg-white p-7 shadow-2xl">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-pine to-pine-light text-white">
          <TreePine className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-pine">Admin Login</h1>
        <p className="mt-1 text-sm text-slate-600">Enter the admin password to continue.</p>

        {!configured && (
          <p className="mt-4 rounded-lg border-2 border-red-300 bg-red-50 p-3 text-sm text-red-800">
            ADMIN_PASSWORD is not set. Add it to your environment variables.
          </p>
        )}
        <form action={action} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold" htmlFor="pw"><Lock className="h-4 w-4" aria-hidden="true" /> Password</label>
            <input id="pw" name="password" type="password" required autoComplete="current-password" className={input} />
          </div>
          {state.error && <p className="text-sm font-medium text-red-700" role="alert">{state.error}</p>}
          <button type="submit" disabled={pending} className={`${btnPrimary} w-full`}>
            {pending ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
