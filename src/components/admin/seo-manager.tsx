"use client";

import { useState } from "react";
import { ChevronDown, ImagePlus, Loader2, RotateCcw, Save } from "lucide-react";
import { saveSeoMetaAction, uploadImageAction } from "@/app/admin/actions";
import { META_TITLE_MAX, META_DESCRIPTION_MAX } from "@/lib/meta";

/**
 * /admin/seo editor (audit P11, work log 92). One card per public
 * route: title / description (with live length meters), OG image
 * (preview + P10 upload or paste), noindex toggle. Empty fields mean
 * "keep the code default" — a save with EVERYTHING empty deletes the
 * override row server-side, so the route returns to its code state.
 */

export type SeoRoute = {
  path: string;
  label: string;
  override: {
    title?: string;
    description?: string;
    ogImage?: string;
    noindex?: boolean;
  } | null;
};

const INPUT =
  "w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-[13.5px] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-orange-brand/60";

function Meter({ n, max }: { n: number; max: number }) {
  const over = n > max;
  return (
    <span
      className={`text-[10.5px] font-medium tabular-nums ${
        over ? "text-destructive" : "text-ink/40"
      }`}
    >
      {n}/{max}
    </span>
  );
}

function RouteCard({ route }: { route: SeoRoute }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(route.override?.title ?? "");
  const [description, setDescription] = useState(
    route.override?.description ?? ""
  );
  const [ogImage, setOgImage] = useState(route.override?.ogImage ?? "");
  const [noindex, setNoindex] = useState(route.override?.noindex ?? false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [noteBad, setNoteBad] = useState(false);

  const isCustom = Boolean(route.override);
  const dirty =
    title !== (route.override?.title ?? "") ||
    description !== (route.override?.description ?? "") ||
    ogImage !== (route.override?.ogImage ?? "") ||
    noindex !== (route.override?.noindex ?? false);

  async function save() {
    setBusy(true);
    setNote("");
    try {
      await saveSeoMetaAction(
        route.path,
        JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          ogImage: ogImage.trim(),
          noindex,
        })
      );
      setNoteBad(false);
      setNote(
        Object.keys({ title, description, ogImage, noindex }).length >= 0 &&
          !title.trim() &&
          !description.trim() &&
          !ogImage.trim() &&
          !noindex
          ? "Cleared — the code default is live again."
          : "Saved — live on the next request."
      );
    } catch (e) {
      setNoteBad(true);
      setNote(e instanceof Error ? e.message : "Save failed.");
    } finally {
      setBusy(false);
    }
  }

  async function upload(file: File) {
    setNote("");
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await uploadImageAction(fd);
      setOgImage(res.url);
    } catch (e) {
      setNoteBad(true);
      setNote(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  const meters = (
    <>
      <Meter n={title.length} max={META_TITLE_MAX} />
      <Meter n={description.length} max={META_DESCRIPTION_MAX} />
    </>
  );
  void meters;

  return (
    <div className="rounded-xl border border-navy/10 bg-white/60">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left"
        aria-expanded={open}
      >
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-ink/40 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
        <span className="min-w-0 flex-1">
          <span className="block font-mono text-[13px] font-semibold text-navy">
            {route.path}
          </span>
          <span className="block text-[11.5px] text-ink/50">{route.label}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5">
          {noindex && (
            <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-red-600">
              Noindex
            </span>
          )}
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
              isCustom
                ? "bg-emerald-50 text-emerald-700"
                : "bg-navy/5 text-ink/45"
            }`}
          >
            {isCustom ? "Custom" : "Default"}
          </span>
        </span>
      </button>

      {open && (
        <div className="border-t border-navy/10 px-4 py-4">
          <label className="mb-3 block">
            <span className="mb-1 flex items-baseline justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/60">
                Meta title
              </span>
              <Meter n={title.length} max={META_TITLE_MAX} />
            </span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Code default in use — type to override"
              className={INPUT}
            />
            <span className="mt-0.5 block text-[10.5px] text-ink/40">
              Rendered as “{title.trim() || "Page title"} — Intactic” (the
              site-wide template keeps branding consistent).
            </span>
          </label>

          <label className="mb-3 block">
            <span className="mb-1 flex items-baseline justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/60">
                Meta description
              </span>
              <Meter n={description.length} max={META_DESCRIPTION_MAX} />
            </span>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Code default in use — type to override"
              className={`${INPUT} leading-relaxed`}
            />
          </label>

          <div className="mb-3">
            <span className="mb-1 flex items-baseline gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/60">
                OG image
              </span>
              <span className="text-[10.5px] text-ink/40">
                1200×630 recommended
              </span>
            </span>
            {ogImage.trim() && (
              <span className="mb-1.5 flex h-20 w-36 items-center justify-center overflow-hidden rounded-lg border border-navy/15 bg-navy/5">
                <img
                  src={ogImage}
                  alt=""
                  className="max-h-full max-w-full object-contain"
                />
              </span>
            )}
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={ogImage}
                onChange={(e) => setOgImage(e.target.value)}
                placeholder="/og-image.png (code default)"
                className={INPUT}
              />
              <label
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-navy/15 bg-white px-3 py-2 text-[12px] font-semibold text-navy transition-colors hover:border-orange-brand/60 ${
                  busy ? "pointer-events-none opacity-60" : ""
                }`}
              >
                {busy ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <ImagePlus className="h-3.5 w-3.5" />
                )}
                Upload
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) upload(f);
                    e.target.value = "";
                  }}
                />
              </label>
              {ogImage.trim() && (
                <button
                  type="button"
                  aria-label="Clear OG image override"
                  onClick={() => setOgImage("")}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink/40 transition-colors hover:bg-red-50 hover:text-red-500"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <label className="mb-4 flex cursor-pointer items-center gap-2.5">
            <input
              type="checkbox"
              checked={noindex}
              onChange={(e) => setNoindex(e.target.checked)}
              className="h-4 w-4 rounded border-navy/25 accent-[#ff7a29]"
            />
            <span className="text-[12.5px] font-medium text-ink/75">
              Hide from search engines (noindex) — the route also drops out
              of the sitemap
            </span>
          </label>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={save}
              disabled={busy || !dirty}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-brand px-4 py-2 text-[12.5px] font-semibold text-white shadow-sm transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            >
              {busy ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              Save
            </button>
            {note && (
              <span
                role="status"
                className={`text-[12px] font-medium ${
                  noteBad ? "text-destructive" : "text-emerald-700"
                }`}
              >
                {note}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function SeoManager({ routes }: { routes: SeoRoute[] }) {
  const customCount = routes.filter((r) => r.override).length;
  return (
    <div>
      <p className="mb-3 text-[12px] text-ink/50">
        {routes.length} routes · {customCount} with saved overrides. Overrides
        are stored in the database and go live on the next request — git is
        never touched.
      </p>
      <div className="flex flex-col gap-2">
        {routes.map((r) => (
          <RouteCard key={r.path} route={r} />
        ))}
      </div>
    </div>
  );
}
