"use client";

import { useEffect, useMemo, useState } from "react";
import {
  IconMoonStars,
  IconSunHigh,
  IconSunMoon,
  IconSunrise,
  IconSunset,
} from "../icons";
import { CONTACT } from "../header/nav-data";
import { Eyebrow } from "../official/page-shell";

/**
 * Global availability (client request, 2026-12-03 — musemind-inspired
 * contact page, OUR take instead of their office cards):
 *
 * The team is reachable 10:00 AM – 12:00 AM Bangladesh Time (GMT+6) —
 * that is 04:00–18:00 UTC. For each well-known city we compute TODAY'S
 * overlap window in THAT city's local time (DST-safe: every lookup is
 * anchored to today's date and resolved through Intl with the IANA
 * timezone), constrained to the city's civil 8 AM – 8 PM when possible
 * so the recommended window reads like human working hours. The chip
 * icon shows what that window IS at OUR side — sunrise, midday sun,
 * sunset or night — the day-part pictograms are original house-style
 * SVGs in the brand orange.
 *
 * All times render client-side only (SSR shows the base window) — no
 * hydration mismatch, and the numbers are always right for the visitor.
 */

const OPEN_UTC = 4 * 60; // 10:00 BDT
const CLOSE_UTC = 18 * 60; // 24:00 BDT

type City = {
  city: string;
  country: string;
  tz: string;
  hq?: boolean;
};

const CITIES: City[] = [
  { city: "Dhaka", country: "Bangladesh", tz: "Asia/Dhaka", hq: true },
  { city: "Singapore", country: "Singapore", tz: "Asia/Singapore" },
  { city: "Dubai", country: "United Arab Emirates", tz: "Asia/Dubai" },
  { city: "London", country: "United Kingdom", tz: "Europe/London" },
  { city: "New York", country: "United States", tz: "America/New_York" },
  { city: "San Francisco", country: "United States", tz: "America/Los_Angeles" },
  { city: "Sydney", country: "Australia", tz: "Australia/Sydney" },
];

/** Format a UTC-minute-of-day instant in the given timezone (today's date
    anchor → DST-correct clock time, e.g. "8:00 PM"). */
function fmtTime(tz: string, utcMinutes: number): string {
  const now = new Date();
  const d = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );
  d.setUTCMinutes(d.getUTCMinutes() + utcMinutes);
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: tz,
  }).format(d);
}

/** Local wall-clock hour (0-23) of a UTC-minute-of-day instant. */
function localHour(tz: string, utcMinutes: number): number {
  const now = new Date();
  const d = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );
  d.setUTCMinutes(d.getUTCMinutes() + utcMinutes);
  const parts = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    hour12: true,
    timeZone: tz,
  }).formatToParts(d);
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const period = parts.find((p) => p.type === "dayPeriod")?.value ?? "AM";
  return (h % 12) + (period.toUpperCase().startsWith("P") ? 12 : 0);
}

type Window = {
  /** recommended window in the CITY's local clock times */
  local: string;
  /** the same window on OUR clock (BDT) */
  ours: string;
  /** our day-part for that window */
  part: "sunrise" | "sun" | "sunset" | "moon" | "sunmoon";
};

function partAt(bdHour: number): Window["part"] {
  if (bdHour < 11) return "sunrise";
  if (bdHour < 16) return "sun";
  if (bdHour < 19) return "sunset";
  return "moon";
}

function computeWindow(city: City): Window {
  if (city.hq) {
    // the home base: the full opening window IS local time
    return {
      local: "10:00 AM – 12:00 AM",
      ours: "10:00 AM – 12:00 AM",
      part: "sunmoon",
    };
  }
  // full overlap, in UTC minutes of day
  const fullA = OPEN_UTC;
  const fullB = CLOSE_UTC;
  // recommended: the slice falling in the city's 8 AM – 8 PM
  let a = -1;
  let b = -1;
  for (let m = fullA; m <= fullB; m += 15) {
    const h = localHour(city.tz, m);
    const inCivil = h >= 8 && h < 20;
    if (inCivil && a < 0) a = m;
    if (inCivil) b = m;
  }
  if (a < 0 || b - a < 120) {
    // almost nothing inside civil hours — show the whole overlap
    a = fullA;
    b = fullB;
  }
  const bdMid = (((a + b) / 2) / 60 + 6) % 24;
  return {
    local: `${fmtTime(city.tz, a)} – ${fmtTime(city.tz, b)}`,
    ours: `${fmtTime("Asia/Dhaka", a)} – ${fmtTime("Asia/Dhaka", b)}`,
    part: partAt(bdMid),
  };
}

const PART_META: Record<
  Window["part"],
  { label: string; Icon: (p: { className?: string }) => React.ReactElement }
> = {
  sunrise: { label: "Morning for us", Icon: IconSunrise },
  sun: { label: "Midday for us", Icon: IconSunHigh },
  sunset: { label: "Evening for us", Icon: IconSunset },
  moon: { label: "Night for us", Icon: IconMoonStars },
  sunmoon: { label: "First light to midnight", Icon: IconSunMoon },
};

export function AvailabilityWorldwide() {
  // computed client-side only — SSR carries the neutral base line
  const [windows, setWindows] = useState<Record<string, Window> | null>(null);
  const [dhakaNow, setDhakaNow] = useState<string | null>(null);
  const [openNow, setOpenNow] = useState(false);

  useEffect(() => {
    const compute = () => {
      const next: Record<string, Window> = {};
      CITIES.forEach((c) => {
        next[c.city] = computeWindow(c);
      });
      setWindows(next);
      const now = new Date();
      setDhakaNow(
        new Intl.DateTimeFormat("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
          timeZone: "Asia/Dhaka",
        }).format(now)
      );
      const bd = new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        hour12: false,
        timeZone: "Asia/Dhaka",
      }).formatToParts(now);
      const h = Number(bd.find((p) => p.type === "hour")?.value ?? 0);
      setOpenNow(h >= 10 && h < 24);
    };
    compute();
    const id = window.setInterval(compute, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const cities = useMemo(() => CITIES, []);

  return (
    <section className="relative mx-auto max-w-[1200px] px-5 pb-24 md:px-10">
      <div className="mb-10 flex flex-col gap-4 md:mb-14">
        <Eyebrow>Global availability</Eyebrow>
        <h2 className="font-heading max-w-[24ch] text-3xl font-bold leading-[1.1] tracking-tight text-ink md:text-5xl">
          One team,{" "}
          <span className="font-accent text-navy">every timezone.</span>
        </h2>
        <p className="max-w-[62ch] leading-relaxed text-ink/65">
          We work 10:00 AM – 12:00 AM Bangladesh Time (GMT+6), every day.
          Below is today&apos;s overlap with well-known cities worldwide —
          each window is comfortable for you and well inside our working
          hours, with the icon marking what that time is on our side.
        </p>
        <p className="tabular-clock text-sm font-medium text-ink/60">
          {dhakaNow
            ? `${dhakaNow} in Dhaka right now — ${openNow ? "we're online." : "we reopen at 10:00 AM."}`
            : "10:00 AM – 12:00 AM (GMT+6), every day."}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cities.map((c) => {
          const w = windows?.[c.city];
          const meta = PART_META[w?.part ?? "sunmoon"];
          const { Icon } = meta;
          return (
            <div
              key={c.city}
              className="rounded-2xl border border-navy/10 bg-white/70 p-5 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] transition-colors duration-200 hover:border-orange-brand/50"
            >
              <div className="flex items-start gap-4">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-orange-brand/40 bg-white text-orange-brand"
                  aria-label={meta.label}
                >
                  <Icon className="h-[22px] w-[22px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-heading text-lg font-medium text-ink">
                    {c.city}
                    {c.hq && (
                      <span className="ml-2 rounded-full border border-orange-brand/50 bg-orange-brand/[0.08] px-2 py-0.5 align-middle text-[9px] font-semibold uppercase tracking-[0.16em] text-navy">
                        HQ
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-ink/60">{c.country}</p>
                </div>
              </div>
              <div className="mt-4 border-t border-navy/10 pt-4">
                <p className="tabular-clock text-[15px] font-medium text-ink">
                  {w ? w.local : "—"}
                </p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-ink/55">
                  {w ? meta.label : "Your local window"}
                </p>
                <p className="tabular-clock mt-2 text-xs font-medium text-ink/60">
                  {w ? `That's ${w.ours} for us (GMT+6)` : "10:00 AM – 12:00 AM for us (GMT+6)"}
                </p>
              </div>
            </div>
          );
        })}

        {/* closer card — every timezone not listed */}
        <div className="rounded-2xl border border-dashed border-navy/25 bg-transparent p-5">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-navy/15 bg-white/60 text-navy/70">
              <IconMoonStars className="h-[22px] w-[22px]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-heading text-lg font-medium text-ink">
                Somewhere else?
              </p>
              <p className="text-xs text-ink/60">Every timezone covered</p>
            </div>
          </div>
          <div className="mt-4 border-t border-navy/10 pt-4">
            {/* Client request (2026-12-03): links are REGULAR size (15px). */}
            <p className="text-[15px] leading-relaxed text-ink/70">
              Email reaches us around the clock —{" "}
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-navy underline decoration-navy/30 underline-offset-[3px] transition-colors hover:decoration-orange-brand"
              >
                {CONTACT.email}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
