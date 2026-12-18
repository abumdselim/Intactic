"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { CaseStudyCard } from "./data";
import { TrailArrow } from "../icons";

/**
 * Case-study list (client request, 2026-12-08: the reference site's
 * filterable case-study index language, rebuilt in our own cards).
 *
 * Client component — the topic/industry filter bars are interactive.
 * Counts are computed FROM the data (never hardcoded), so as new case
 * studies are appended to ./data.ts the chips and counts update by
 * themselves; an empty filter never renders.
 */

type FilterKind = "industry" | "topic";

export function CaseStudyList({ cases }: { cases: CaseStudyCard[] }) {
  const [kind, setKind] = useState<FilterKind>("topic");
  const [active, setActive] = useState<string | null>(null);

  const industries = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of cases) counts.set(c.industry, (counts.get(c.industry) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [cases]);

  const topics = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of cases) for (const t of c.topics) counts.set(t, (counts.get(t) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [cases]);

  const chips = kind === "industry" ? industries : topics;
  const filtered = active
    ? cases.filter((c) =>
        kind === "industry" ? c.industry === active : c.topics.includes(active),
      )
    : cases;

  return (
    <div>
      {/* filter switcher — Industry / Topics, the reference index pattern */}
      <div className="flex flex-wrap items-center gap-3">
        {(
          [
            ["topic", "Topics"],
            ["industry", "Industry"],
          ] as [FilterKind, string][]
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => {
              setKind(value);
              setActive(null);
            }}
            className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-colors ${
              kind === value
                ? "bg-navy-deep text-white"
                : "bg-[#e6eef5] text-navy/70 hover:bg-[#d9eaf3]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* the chips themselves — label + live count, from the data */}
      <div className="mt-4 flex flex-wrap gap-2">
        {chips.map(([label, count]) => (
          <button
            key={label}
            type="button"
            onClick={() => setActive(active === label ? null : label)}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12px] transition-colors ${
              active === label
                ? "border-orange-brand bg-orange-brand text-navy-deep"
                : "border-navy/15 bg-white text-navy/70 hover:border-navy/35"
            }`}
          >
            {label}
            <span
              className={`rounded-full px-1.5 py-px text-[10.5px] font-semibold ${
                active === label ? "bg-navy-deep/15 text-navy-deep" : "bg-[#e6eef5] text-navy/55"
              }`}
            >
              {count}
            </span>
          </button>
        ))}
        {active ? (
          <button
            type="button"
            onClick={() => setActive(null)}
            className="rounded-full border border-dashed border-navy/25 px-3.5 py-1.5 text-[12px] text-navy/55 transition-colors hover:border-navy/45"
          >
            Clear filter
          </button>
        ) : null}
      </div>

      {/* the entries — title, description, date · read time, tags */}
      <div className="mt-10 divide-y divide-navy/10 border-y border-navy/10">
        {filtered.map((c) => (
          <Link
            key={c.slug}
            href={c.href}
            className="group grid gap-6 py-8 transition-colors hover:bg-white/70 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-8 md:px-4"
          >
            {/* visual medallion */}
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_16px_40px_-24px_rgba(2,8,20,0.35)]">
              <img
                src={c.image}
                alt={c.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-ink/50">
                {c.featured ? (
                  <span className="rounded-full bg-orange-brand px-2.5 py-0.5 font-semibold text-navy-deep">
                    Featured
                  </span>
                ) : null}
                <span>{c.date}</span>
                <span aria-hidden="true">·</span>
                <span>{c.readTime}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-navy/70">{c.industry}</span>
              </div>
              {/* h2: the index page's only section level under the h1 title —
                  heading order audit (work log 103) flagged an h1→h3 skip */}
              <h2 className="font-heading mt-2 text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-navy md:text-2xl">
                {c.title}
              </h2>
              <p className="mt-2 max-w-[720px] text-[14.5px] leading-relaxed text-ink/60">
                {c.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {c.topics.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-[#e6eef5] px-2.5 py-0.5 text-[11px] font-medium text-navy/60"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <span className="hidden items-center gap-2 text-[13px] font-semibold text-navy md:flex">
              Read case
              <span className="bg-orange-brand block h-px w-6 transition-all group-hover:w-9" aria-hidden="true" />
              <TrailArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
        {filtered.length === 0 ? (
          <p className="py-10 text-center text-[14px] text-ink/50">
            No case studies match this filter yet — more are on the way.
          </p>
        ) : null}
      </div>
    </div>
  );
}
