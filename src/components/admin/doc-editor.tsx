"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  EMBLEM_KEYS,
  EMBLEM_LABELS,
} from "@/components/site/industries/emblem-keys";
import {
  Check,
  ChevronDown,
  ExternalLink,
  ImagePlus,
  Loader2,
  Plus,
  RotateCcw,
  X,
} from "lucide-react";
import {
  saveDocAction,
  resetDocAction,
  uploadImageAction,
} from "@/app/admin/actions";

/**
 * DocEditor — the auto-schema content editor at the heart of SiteControl.
 *
 * Given ANY page-data document (an Industry object, the Shamlai product
 * object, the products index…), it walks the shape and renders a
 * structured form — no hand-built forms per page:
 *   string        → input (short) or textarea (long)
 *   number/bool   → number input / switch-style checkbox
 *   object        → nested group (two levels deep)
 *   array         → repeatable rows; rows of objects render their fields,
 *                   rows of strings render one input per row
 *   deeper data   → JSON textarea (power mode)
 * Saving writes the full document back to SQLite as ContentDoc.dataJson;
 * public pages are force-dynamic, so the change is live on the next
 * request. "Reset to code" deletes the row — the site instantly falls
 * back to the version-controlled data file.
 */

/* ── value helpers ─────────────────────────────────────────────── */

type Json = unknown;
const isObj = (v: Json): v is Record<string, Json> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v));
}

function blankLike(v: Json): Json {
  if (typeof v === "string") return "";
  if (typeof v === "number") return 0;
  if (typeof v === "boolean") return false;
  if (Array.isArray(v)) return [];
  if (isObj(v)) {
    const out: Record<string, Json> = {};
    for (const [k, val] of Object.entries(v)) out[k] = blankLike(val);
    return out;
  }
  return null;
}

/** Human label from a key: cardBlurb → Card blurb */
function labelFor(key: string): string {
  const spaced = key.replace(/([a-z])([A-Z])/g, "$1 $2");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

/* ── primitives ────────────────────────────────────────────────── */

const INPUT =
  "w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-[13.5px] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-orange-brand/60";

function FieldLabel({ text, hint }: { text: string; hint?: string }) {
  return (
    <span className="mb-1 flex items-baseline gap-2">
      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/60">
        {text}
      </span>
      {hint && <span className="text-[10.5px] text-ink/40">{hint}</span>}
    </span>
  );
}

function StringControl({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const long = value.length > 72 || value.includes("\n");
  return long ? (
    <textarea
      rows={Math.min(6, Math.max(2, Math.ceil(value.length / 90)))}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`${INPUT} leading-relaxed`}
    />
  ) : (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={INPUT}
    />
  );
}

/* ── image fields (work log 91, audit P10) ─────────────────────── */

/** A string is treated as an IMAGE field when it already looks like an
    image URL — or the field's NAME says image (logo/photo/tile/portrait/
    hero…) so blanked template fields get the uploader too. Non-matching
    strings stay plain text inputs — no false positives on hrefs. */
const IMAGE_EXT_RE = /\.(png|jpe?g|webp|gif|avif|svg)(\?.*)?$/i;
const IMAGE_NAME_RE = /(image|img|logo|photo|portrait|tile|thumb|icon|hero|artwork|src)/i;

export function isImageField(name: string, value: string): boolean {
  const v = value.trim();
  if (v && IMAGE_EXT_RE.test(v) && (v.startsWith("/") || v.startsWith("http"))) {
    return true;
  }
  return IMAGE_NAME_RE.test(name);
}

function ImageControl({
  name,
  value,
  onChange,
}: {
  name: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function upload(file: File) {
    setError("");
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await uploadImageAction(fd);
      onChange(res.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  const looksLikeImage = Boolean(value.trim()) && IMAGE_EXT_RE.test(value.trim());
  return (
    <div>
      {looksLikeImage && (
        /* checkerboard backdrop so transparent logos read correctly */
        <span
          className="mb-1.5 flex h-16 w-28 items-center justify-center overflow-hidden rounded-lg border border-navy/15"
          style={{
            backgroundImage:
              "repeating-conic-gradient(rgba(12,22,44,0.06) 0% 25%, transparent 0% 50%)",
            backgroundSize: "12px 12px",
          }}
        >
          <img
            src={value}
            alt=""
            className="max-h-full max-w-full object-contain"
          />
        </span>
      )}
      <div className="flex items-center gap-1.5">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={INPUT}
          placeholder="/path/to/image.png or paste a URL"
        />
        <label
          className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-navy/15 bg-white px-3 py-2 text-[12px] font-semibold text-navy transition-colors hover:border-orange-brand/60 ${
            busy ? "pointer-events-none opacity-60" : ""
          }`}
          title="Upload an image (PNG/JPEG/WebP/GIF/AVIF, max 4 MB) — stored in R2, served from this site"
        >
          {busy ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <ImagePlus className="h-3.5 w-3.5" />
          )}
          {busy ? "Uploading…" : "Upload"}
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
      </div>
      {error && (
        <span role="alert" className="mt-1 block text-[11.5px] font-medium text-destructive">
          {error}
        </span>
      )}
      <span className="mt-0.5 block text-[10.5px] text-ink/40">
        {name} · image field — upload or paste a path
      </span>
    </div>
  );
}

/* ── emblem field (D10 — redesign series Prompt 4) ─────────────── */

/** The Industry.icon picker for industry docs: the nine emblem choices
    (eight sectors + the generic drafting sheet) as a small select. A
    legacy value outside the emblem set stays selectable so nothing
    changes silently — the server allow-list (actions.ts) still accepts
    the historical keys, and unknown values render the generic emblem
    on the site (never broken art). */
function EmblemControl({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const known = EMBLEM_KEYS.find((k) => k === value);
  return (
    <div>
      <select
        value={known ? value : ""}
        onChange={(e) => onChange(e.target.value)}
        className={INPUT}
      >
        {!known && value.trim() && (
          <option value="">
            {value} (custom — renders the generic emblem)
          </option>
        )}
        {EMBLEM_KEYS.map((k) => (
          <option key={k} value={k}>
            {EMBLEM_LABELS[k]}
          </option>
        ))}
      </select>
      <span className="mt-0.5 block text-[10.5px] text-ink/40">
        icon · emblem — the drafting emblem on the home shelf (unknown →
        generic)
      </span>
    </div>
  );
}

/* ── recursive renderer ────────────────────────────────────────── */

function ValueNode({
  name,
  value,
  depth,
  onChange,
  docKey,
}: {
  name: string;
  value: Json;
  depth: number;
  onChange: (v: Json) => void;
  docKey: string;
}) {
  if (typeof value === "string") {
    if (name === "icon" && docKey.startsWith("industry:")) {
      return (
        <div>
          <FieldLabel text={labelFor(name)} hint="emblem" />
          <EmblemControl value={value} onChange={(v) => onChange(v)} />
        </div>
      );
    }
    if (isImageField(name, value)) {
      return (
        <div>
          <FieldLabel text={labelFor(name)} hint="image" />
          <ImageControl name={name} value={value} onChange={onChange} />
        </div>
      );
    }
    return (
      <label className="block">
        <FieldLabel text={labelFor(name)} />
        <StringControl value={value} onChange={onChange} />
      </label>
    );
  }

  if (typeof value === "number") {
    return (
      <label className="block">
        <FieldLabel text={labelFor(name)} hint="number" />
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className={INPUT}
        />
      </label>
    );
  }

  if (typeof value === "boolean") {
    return (
      <label className="flex cursor-pointer items-center gap-2.5 py-1">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          className="h-4 w-4 rounded border-navy/25 accent-[#ff7a29]"
        />
        <span className="text-[12.5px] font-medium text-ink/75">
          {labelFor(name)}
        </span>
      </label>
    );
  }

  // string list — one input per row
  if (Array.isArray(value) && value.every((v) => typeof v === "string")) {
    const list = value as string[];
    const set = (i: number, v: string) => {
      const next = [...list];
      next[i] = v;
      onChange(next);
    };
    return (
      <div>
        <FieldLabel text={labelFor(name)} hint={`${list.length} items`} />
        <div className="flex flex-col gap-1.5">
          {list.map((item, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <input
                type="text"
                value={item}
                onChange={(e) => set(i, e.target.value)}
                className={INPUT}
              />
              <button
                type="button"
                aria-label={`Remove item ${i + 1} of ${labelFor(name)}`}
                onClick={() => onChange(list.filter((_, j) => j !== i))}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink/40 transition-colors hover:bg-red-50 hover:text-red-500"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => onChange([...list, ""])}
            className="mt-1 inline-flex items-center gap-1.5 rounded-lg border border-dashed border-navy/25 px-3 py-1.5 text-[12px] font-semibold text-ink/60 transition-colors hover:border-orange-brand/60 hover:text-navy"
          >
            <Plus className="h-3 w-3" /> Add item
          </button>
        </div>
      </div>
    );
  }

  // object array — repeatable cards
  if (Array.isArray(value) && value.length > 0 && isObj(value[0])) {
    const rows = value as Record<string, Json>[];
    return (
      <div>
        <FieldLabel
          text={labelFor(name)}
          hint={`${rows.length} rows — click a row to expand`}
        />
        <RowList
          rows={rows}
          onChange={onChange}
          depth={depth}
          template={rows[0]}
          docKey={docKey}
        />
      </div>
    );
  }

  // empty array — offer the JSON escape hatch
  if (Array.isArray(value)) {
    return (
      <div>
        <FieldLabel text={labelFor(name)} hint="empty list" />
        <button
          type="button"
          onClick={() => onChange([{ placeholder: "" }])}
          className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-navy/25 px-3 py-1.5 text-[12px] font-semibold text-ink/60 transition-colors hover:border-orange-brand/60 hover:text-navy"
        >
          <Plus className="h-3 w-3" /> Start the list with one row
        </button>
      </div>
    );
  }

  // nested object — group (two levels deep, then JSON)
  if (isObj(value)) {
    const entries = Object.entries(value);
    return (
      <fieldset className="rounded-xl border border-navy/10 bg-navy/[0.015] p-3.5">
        <legend className="px-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/60">
          {labelFor(name)}
        </legend>
        {entries.length === 0 ? (
          <p className="text-[12px] text-ink/40">Empty object.</p>
        ) : (
          <div className={depth >= 2 ? "" : "grid gap-3.5 sm:grid-cols-2"}>
            {entries.map(([k, v]) => (
              <ValueNode
                key={k}
                name={k}
                value={v}
                depth={depth + 1}
                onChange={(nv) => onChange({ ...value, [k]: nv })}
                docKey={docKey}
              />
            ))}
          </div>
        )}
      </fieldset>
    );
  }

  // anything else — JSON textarea (power mode)
  return (
    <label className="block">
      <FieldLabel text={labelFor(name)} hint="JSON" />
      <textarea
        rows={4}
        value={JSON.stringify(value, null, 2)}
        onChange={(e) => {
          try {
            onChange(JSON.parse(e.target.value));
          } catch {
            /* keep typing — save validates */
          }
        }}
        className={`${INPUT} font-mono text-[12px]`}
      />
    </label>
  );
}

/** Collapsible repeatable rows for arrays of objects. */
function RowList({
  rows,
  onChange,
  depth,
  template,
  docKey,
}: {
  rows: Record<string, Json>[];
  onChange: (v: Json) => void;
  depth: number;
  template: Record<string, Json>;
  docKey: string;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const rowTitle = (row: Record<string, Json>, i: number) => {
    const first =
      (typeof row.title === "string" && row.title) ||
      (typeof row.name === "string" && row.name) ||
      (typeof row.value === "string" && row.value) ||
      (typeof row.label === "string" && row.label) ||
      (typeof row.alt === "string" && row.alt) ||
      "";
    return first ? first : `Row ${i + 1}`;
  };

  return (
    <div className="flex flex-col gap-2">
      {rows.map((row, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-xl border border-navy/10 bg-white"
        >
          <button
            type="button"
            onClick={() => setOpenIdx(openIdx === i ? null : i)}
            className="flex w-full items-center gap-2 px-3.5 py-2.5 text-left transition-colors hover:bg-navy/[0.02]"
            aria-expanded={openIdx === i}
          >
            <ChevronDown
              className={`h-3.5 w-3.5 shrink-0 text-ink/40 transition-transform ${
                openIdx === i ? "rotate-180" : ""
              }`}
            />
            <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-navy">
              {rowTitle(row, i)}
            </span>
            <span
              role="button"
              tabIndex={0}
              aria-label={`Remove ${rowTitle(row, i)}`}
              onClick={(e) => {
                e.stopPropagation();
                onChange(rows.filter((_, j) => j !== i));
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.stopPropagation();
                  onChange(rows.filter((_, j) => j !== i));
                }
              }}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-ink/35 transition-colors hover:bg-red-50 hover:text-red-500"
            >
              <X className="h-3.5 w-3.5" />
            </span>
          </button>
          {openIdx === i && (
            <div className="grid gap-3.5 border-t border-navy/[0.07] p-3.5 sm:grid-cols-2">
              {Object.entries(row).map(([k, v]) => (
                <ValueNode
                  key={k}
                  name={k}
                  value={v}
                  depth={depth + 1}
                  onChange={(nv) => {
                    const next = [...rows];
                    next[i] = { ...row, [k]: nv };
                    onChange(next);
                  }}
                  docKey={docKey}
                />
              ))}
            </div>
          )}
        </div>
      ))}
      <button
        type="button"
        onClick={() => {
          const next = [...rows, clone(blankLike(template))] as Record<
            string,
            Json
          >[];
          onChange(next);
          setOpenIdx(next.length - 1);
        }}
        className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-dashed border-navy/25 px-3 py-1.5 text-[12px] font-semibold text-ink/60 transition-colors hover:border-orange-brand/60 hover:text-navy"
      >
        <Plus className="h-3 w-3" /> Add row
      </button>
    </div>
  );
}

/* ── the editor ────────────────────────────────────────────────── */

export function DocEditor({
  docKey,
  title,
  previewHref,
  initialData,
  helpNote,
}: {
  docKey: string;
  title: string;
  previewHref?: string;
  initialData: Json;
  /** Optional editor guidance (e.g. how the index doc's arrays map to
      the public grid) — rendered under the title. */
  helpNote?: string;
}) {
  const [doc, setDoc] = useState<Json>(() => clone(initialData));
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const sections = useMemo(
    () => (isObj(doc) ? Object.entries(doc) : []),
    [doc]
  );
  const dirty = JSON.stringify(doc) !== JSON.stringify(initialData);

  const save = async () => {
    setSaving(true);
    setError(null);
    try {
      await saveDocAction(docKey, JSON.stringify(doc));
      setSavedAt(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const reset = async () => {
    if (
      !window.confirm(
        "Reset this page to the CODE version? The database copy is deleted and the site instantly shows the code data. Your edits here are lost."
      )
    )
      return;
    setSaving(true);
    try {
      await resetDocAction(docKey);
      window.location.reload();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="pb-28">
      {/* top bar */}
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50">
            {docKey}
          </p>
          <h1 className="font-heading mt-0.5 truncate text-xl font-bold tracking-tight text-navy sm:text-2xl">
            {title}
          </h1>
          {helpNote && (
            <p className="mt-1.5 max-w-2xl text-[12.5px] leading-relaxed text-ink/55">
              {helpNote}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {previewHref && (
            <a
              href={previewHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-navy/15 bg-white px-3.5 py-2 text-[12.5px] font-semibold text-navy transition-colors hover:border-orange-brand/60"
            >
              <ExternalLink className="h-3.5 w-3.5" /> View live
            </a>
          )}
          <button
            type="button"
            onClick={reset}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-xl border border-navy/15 bg-white px-3.5 py-2 text-[12.5px] font-semibold text-ink/60 transition-colors hover:border-red-300 hover:text-red-600 disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset to code
          </button>
        </div>
      </div>

      {/* sections */}
      <div className="flex flex-col gap-4">
        {sections.map(([k, v]) => (
          <section
            key={k}
            className="rounded-2xl border border-navy/10 bg-white p-4 sm:p-5"
          >
            <ValueNode
              name={k}
              value={v}
              depth={1}
              onChange={(nv) => setDoc({ ...(doc as object), [k]: nv })}
              docKey={docKey}
            />
          </section>
        ))}
      </div>

      {/* sticky save bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-navy/10 bg-white/95 backdrop-blur lg:left-60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={save}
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
          {dirty && (
            <span className="text-[12px] font-medium text-amber-600">
              Unsaved changes
            </span>
          )}
          {savedAt && !error && (
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-emerald-600">
              <Check className="h-3.5 w-3.5" />
              Saved {savedAt} — live on the site
            </span>
          )}
          {error && (
            <span className="text-[12px] font-semibold text-red-600">
              {error}
            </span>
          )}
          <Link
            href="/admin"
            className="ml-auto text-[12.5px] font-semibold text-ink/55 transition-colors hover:text-navy"
          >
            Back to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
