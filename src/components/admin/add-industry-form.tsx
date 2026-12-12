"use client";

import { useState, useTransition } from "react";
import { Plus, Loader2 } from "lucide-react";
import { createIndustryDocAction } from "@/app/admin/actions";

/**
 * "Add industry" — the manager's inline creator (audit P6). Name +
 * auto-suggested slug produce a new unpublished ContentDoc seeded with
 * a blank Industry template; the server action redirects into the
 * editor. It goes live only when the admin publishes it.
 */
export function AddIndustryForm() {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  const suggest = (t: string) =>
    t
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setError("");
        const s = slugTouched ? slug : suggest(name);
        start(async () => {
          try {
            await createIndustryDocAction(s, name);
          } catch (err) {
            // redirect() throws NEXT_REDIRECT — let it through (the
            // action redirects into the new editor on success)
            if (err && typeof err === "object" && "digest" in err) throw err;
            setError(err instanceof Error ? err.message : "Failed to create.");
          }
        });
      }}
      className="mb-5 flex flex-col gap-3 rounded-2xl border border-navy/10 bg-white p-4 sm:flex-row sm:items-end sm:gap-4 sm:p-5"
    >
      <label className="min-w-0 flex-1">
        <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/60">
          New industry name
        </span>
        <input
          type="text"
          value={name}
          required
          placeholder="Agrotech"
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-[13.5px] text-ink outline-none transition-colors focus:border-orange-brand/60"
        />
      </label>
      <label className="min-w-0 flex-1">
        <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/60">
          Slug{" "}
          <span className="font-normal normal-case tracking-normal text-ink/40">
            (auto-suggested — /industries/&lt;slug&gt;)
          </span>
        </span>
        <input
          type="text"
          value={slugTouched ? slug : suggest(name)}
          onChange={(e) => {
            setSlugTouched(true);
            setSlug(e.target.value);
          }}
          placeholder="agrotech"
          className="w-full rounded-lg border border-navy/15 bg-white px-3 py-2 font-mono text-[13px] text-ink outline-none transition-colors focus:border-orange-brand/60"
        />
      </label>
      <button
        type="submit"
        disabled={pending || !name.trim()}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-navy px-4 py-2.5 text-[12.5px] font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Plus className="h-4 w-4" />
        )}
        {pending ? "Creating…" : "Add industry"}
      </button>
      {error && (
        <p role="alert" className="text-[12px] font-medium text-destructive sm:basis-full">
          {error}
        </p>
      )}
    </form>
  );
}
