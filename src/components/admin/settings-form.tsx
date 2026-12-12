"use client";

import { useState } from "react";
import { Check, Loader2, ShieldAlert } from "lucide-react";
import {
  saveSettingsAction,
  signOutEverywhereAction,
} from "@/app/admin/actions";

/**
 * Settings form — the site-wide contact surface plus the footer/navbar
 * copy (work log 90, audit P9). Saving writes SiteSetting rows; the root
 * layout re-renders with the new values on the next request.
 *
 * Validation: the two link-column JSON textareas must parse to an array
 * of {label, href} with safe hrefs (/ …, # …, http(s)://, mailto:) — a
 * broken value is BLOCKED before save (a bad footer/nav link takes the
 * site's navigation down). Scalar href fields get the same shape check.
 */

type Field = {
  key: string;
  label: string;
  hint?: string;
  kind?: "text" | "json" | "long";
};

const FIELDS: Field[] = [
  { key: "email", label: "Email", hint: "footer + contact page" },
  { key: "phonePrimary", label: "Primary phone", hint: "contact page" },
  { key: "phonePrimaryHref", label: "Primary phone href", hint: "tel:+880…" },
  { key: "phoneSecondary", label: "Secondary phone", hint: "contact page" },
  { key: "phoneSecondaryHref", label: "Secondary phone href" },
  { key: "phoneFooter", label: "Footer hotline", hint: "footer Call us row" },
  { key: "phoneFooterHref", label: "Footer hotline href" },
  { key: "locations", label: "Locations", hint: "e.g. Dhaka · Singapore" },
  {
    key: "navbarCtaLabel",
    label: "Navbar CTA label",
    hint: "the header's orange button",
  },
  { key: "facebookHref", label: "Facebook URL", hint: "https://…" },
  { key: "linkedinHref", label: "LinkedIn URL", hint: "https://…" },
  { key: "copyrightLine", label: "Copyright line", hint: "footer bottom bar" },
  { key: "footerBlurb", label: "Footer blurb", hint: "under the logo", kind: "long" },
  {
    key: "footerSitemapJson",
    label: "Footer sitemap links",
    hint: 'JSON — [{"label":"…","href":"…"}]',
    kind: "json",
  },
  {
    key: "footerCompanyJson",
    label: "Footer company links",
    hint: 'JSON — [{"label":"…","href":"…"}]',
    kind: "json",
  },
];

/** hrefs must be in-site (/… or # …), absolute web links, or mail/tel. */
const HREF_OK = /^([/#]|https?:\/\/|mailto:|tel:)/;

function validate(values: Record<string, string>): string | null {
  for (const key of ["facebookHref", "linkedinHref", "phonePrimaryHref", "phoneSecondaryHref", "phoneFooterHref"]) {
    const v = (values[key] ?? "").trim();
    if (v && !HREF_OK.test(v)) {
      return `${key}: links must start with /, #, http(s)://, mailto: or tel:`;
    }
  }
  for (const field of FIELDS.filter((f) => f.kind === "json")) {
    const raw = values[field.key] ?? "";
    if (!raw.trim()) continue;
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return `${field.label}: invalid JSON`;
    }
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return `${field.label}: must be a non-empty array`;
    }
    for (const item of parsed) {
      if (
        typeof item?.label !== "string" ||
        !item.label.trim() ||
        typeof item?.href !== "string" ||
        !HREF_OK.test(item.href)
      ) {
        return `${field.label}: every item needs a label and an href starting with /, #, http(s):// or mailto:`;
      }
    }
  }
  return null;
}

export function SettingsForm({
  initial,
}: {
  initial: Record<string, string>;
}) {
  const [values, setValues] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [signingOut, setSigningOut] = useState(false);

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setError("");
        const problem = validate(values);
        if (problem) {
          setError(problem);
          return;
        }
        setSaving(true);
        setSaved(false);
        try {
          await saveSettingsAction(values);
          setSaved(true);
        } catch (err) {
          setError(err instanceof Error ? err.message : "Save failed");
        } finally {
          setSaving(false);
        }
      }}
      className="rounded-2xl border border-navy/10 bg-white p-5"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <label
            key={f.key}
            className={f.kind === "json" || f.kind === "long" ? "block sm:col-span-2" : "block"}
          >
            <span className="mb-1 flex items-baseline gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/60">
                {f.label}
              </span>
              {f.hint && (
                <span className="text-[10.5px] text-ink/40">{f.hint}</span>
              )}
            </span>
            {f.kind === "json" ? (
              <textarea
                rows={7}
                value={values[f.key] ?? ""}
                onChange={(e) => {
                  setValues((v) => ({ ...v, [f.key]: e.target.value }));
                  setSaved(false);
                }}
                className="w-full rounded-lg border border-navy/15 bg-white px-3 py-2 font-mono text-[12.5px] leading-relaxed text-ink outline-none transition-colors focus:border-orange-brand/60"
              />
            ) : f.kind === "long" ? (
              <textarea
                rows={3}
                value={values[f.key] ?? ""}
                onChange={(e) => {
                  setValues((v) => ({ ...v, [f.key]: e.target.value }));
                  setSaved(false);
                }}
                className="w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-[13.5px] text-ink outline-none transition-colors focus:border-orange-brand/60"
              />
            ) : (
              <input
                type="text"
                value={values[f.key] ?? ""}
                onChange={(e) => {
                  setValues((v) => ({ ...v, [f.key]: e.target.value }));
                  setSaved(false);
                }}
                className="w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-[13.5px] text-ink outline-none transition-colors focus:border-orange-brand/60"
              />
            )}
          </label>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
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
            <Check className="h-3.5 w-3.5" /> Saved — live on the site
          </span>
        )}
        {error && (
          <span role="alert" className="text-[12px] font-semibold text-destructive">
            {error}
          </span>
        )}
      </div>

      {/* Scope note (audit P9 decision): theme + top-nav structure stay
          code-controlled — free-text hrefs there can take the site's
          navigation down, so the panel exposes only the CTA label. */}
      <p className="mt-5 border-t border-navy/10 pt-4 text-[12px] leading-relaxed text-ink/45">
        Theme colors, fonts and the top navigation&apos;s link structure are
        code-controlled (brand-system decision) — only the navbar&apos;s CTA
        label is editable above. The footer&apos;s link columns are fully
        editable and validated before save.
      </p>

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
