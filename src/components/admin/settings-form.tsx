"use client";

import { useState } from "react";
import { Check, Loader2, ShieldAlert } from "lucide-react";
import {
  saveSettingsAction,
  signOutEverywhereAction,
} from "@/app/admin/actions";

/**
 * Settings form — the site-wide contact surface. Saving writes SiteSetting
 * rows; the root layout re-renders with the new values on the next
 * request, so the footer and contact page update instantly.
 */

const FIELDS: {
  key: string;
  label: string;
  hint?: string;
  type?: "text" | "url";
}[] = [
  { key: "email", label: "Email", hint: "footer + contact page" },
  { key: "phonePrimary", label: "Primary phone", hint: "contact page" },
  { key: "phonePrimaryHref", label: "Primary phone href", hint: "tel:+880…" },
  { key: "phoneSecondary", label: "Secondary phone", hint: "contact page" },
  { key: "phoneSecondaryHref", label: "Secondary phone href" },
  { key: "phoneFooter", label: "Footer hotline", hint: "footer Call us row" },
  { key: "phoneFooterHref", label: "Footer hotline href" },
  { key: "locations", label: "Locations", hint: "e.g. Dhaka · Singapore" },
];

export function SettingsForm({
  initial,
}: {
  initial: Record<string, string>;
}) {
  const [values, setValues] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setSaving(true);
        setSaved(false);
        try {
          await saveSettingsAction(values);
          setSaved(true);
        } finally {
          setSaving(false);
        }
      }}
      className="rounded-2xl border border-navy/10 bg-white p-5"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <label key={f.key} className="block">
            <span className="mb-1 flex items-baseline gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/60">
                {f.label}
              </span>
              {f.hint && (
                <span className="text-[10.5px] text-ink/40">{f.hint}</span>
              )}
            </span>
            <input
              type="text"
              value={values[f.key] ?? ""}
              onChange={(e) => {
                setValues((v) => ({ ...v, [f.key]: e.target.value }));
                setSaved(false);
              }}
              className="w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-[13.5px] text-ink outline-none transition-colors focus:border-orange-brand/60"
            />
          </label>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-[13.5px] font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Check className="h-4 w-4" />
          )}
          {saving ? "Saving…" : "Save & go live"}
        </button>
        {saved && (
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-emerald-600">
            <Check className="h-3.5 w-3.5" /> Saved — footer & contact page
            updated live
          </span>
        )}
      </div>

      {/* Session control (audit P1): bumping the epoch invalidates every
          admin cookie on every device; the actor stays signed in here. */}
      <div className="mt-6 border-t border-navy/10 pt-5">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/60">
          <ShieldAlert className="h-3.5 w-3.5" /> Sessions
        </p>
        <p className="mt-1 max-w-xl text-[12px] leading-relaxed text-ink/50">
          Signed in on another device you don&apos;t trust? &ldquo;Sign out
          everywhere&rdquo; ends every admin session on every device —
          including this one; you&apos;ll stay signed in here.
        </p>
        <button
          type="button"
          disabled={signingOut}
          onClick={async () => {
            if (
              !window.confirm(
                "Sign out every device? Other admin sessions (phones, other browsers) will need the password again."
              )
            )
              return;
            setSigningOut(true);
            try {
              await signOutEverywhereAction();
              setSaved(true);
            } finally {
              setSigningOut(false);
            }
          }}
          className="mt-3 inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-[12.5px] font-bold text-red-700 transition-colors hover:bg-red-100 disabled:opacity-60"
        >
          {signingOut ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <ShieldAlert className="h-4 w-4" />
          )}
          {signingOut ? "Ending sessions…" : "Sign out everywhere"}
        </button>
      </div>
    </form>
  );
}
