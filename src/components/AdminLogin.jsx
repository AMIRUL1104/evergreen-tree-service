"use client";

import { useActionState } from "react";
import { Loader2 } from "lucide-react";
import { loginAction } from "@/app/admin/actions";
import { btnPrimary, card, input } from "@/lib/ui";

export default function AdminLogin({ configured }) {
  const [state, action, pending] = useActionState(loginAction, {});
  return (
    <div className={`${card} mx-auto mt-16 max-w-sm p-6`}>
      <h1 className="text-xl font-extrabold text-pine">Admin Login</h1>
      {!configured && (
        <p className="mt-3 rounded-lg border-2 border-red-300 bg-red-50 p-3 text-sm text-red-800">
          ADMIN_PASSWORD is not set. Add it to your environment variables.
        </p>
      )}
      <form action={action} className="mt-4 space-y-4">
        <label className="block text-sm font-semibold" htmlFor="pw">Password</label>
        <input id="pw" name="password" type="password" required autoComplete="current-password" className={input} />
        {state.error && <p className="text-sm font-medium text-red-700" role="alert">{state.error}</p>}
        <button type="submit" disabled={pending} className={`${btnPrimary} w-full`}>
          {pending ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : "Sign in"}
        </button>
      </form>
    </div>
  );
}
