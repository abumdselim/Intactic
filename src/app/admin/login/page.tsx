"use client";

import { useActionState } from "react";
import { loginAction } from "../actions";
import { Logo } from "@/components/site/logo";

/**
 * SiteControl login — a single password gate (ADMIN_PASSWORD in .env),
 * signed HttpOnly session cookie on success. Standalone screen: no
 * sidebar, no site chrome, brand navy canvas.
 */
export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(loginAction, null);

  return (
    <main className="flex min-h-dvh items-center justify-center bg-navy-deep px-5">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-4">
          <Logo className="h-10 w-auto" tone="light" />
          <div className="text-center">
            <h1 className="font-heading text-xl font-bold tracking-tight text-white">
              SiteControl
            </h1>
            <p className="mt-1 text-[13px] text-white/55">
              Intactic admin panel — sign in to manage the live site
            </p>
          </div>
        </div>

        <form
          action={formAction}
          className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
        >
          <label
            htmlFor="admin-password"
            className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60"
          >
            Admin password
          </label>
          <input
            id="admin-password"
            name="password"
            type="password"
            autoFocus
            autoComplete="current-password"
            required
            className="mt-2 w-full rounded-xl border border-white/15 bg-navy-deep/60 px-4 py-3 text-[15px] text-white outline-none transition-colors placeholder:text-white/30 focus:border-orange-brand/60"
            placeholder="••••••••••••"
          />
          {state?.error && (
            <p role="alert" className="mt-3 text-[13px] font-medium text-red-300">
              {state.error}
            </p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="mt-5 w-full rounded-xl bg-orange-brand py-3 text-[14px] font-bold text-navy transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-[11px] leading-relaxed text-white/35">
          Changes made here go live on the public site instantly.
          <br />
          No deploy, no git — the database is the runtime source of truth.
        </p>
      </div>
    </main>
  );
}
