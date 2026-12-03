"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { TrailArrow } from "./icons";
import { INDUSTRIES, type Industry } from "./industries/data";

/**
 * "Personalized for every industry" (client refinements, 2026-12-03):
 *   • DESKTOP (md+): all eight industries visible at once as a clean
 *     4×2 grid — "পিসিতে এক row তে ৪ টা করে ২ টা row তে ৮ টা ইন্ড্রাস্টি
 *     সব একসাথে দেখাবে" — no slider, no progress hairline, no chrome
 *   • MOBILE: the horizontal swipe slider stays (right-to-left swipe
 *     with the paired round buttons — client: "মোবাইলে এইটা ডান থেকে
 *     বামে স্লাইড করে দেখতে হয় এবং বাটন ও আছে. ডিজাইনটা চমৎকার"),
 *     but the progress hairline is GONE (client: "প্রগ্রেস বার টাও
 *     থাকবে না")
 *   • NO shadows anywhere in this section on any viewport (client:
 *     "পিসিস বা মোবাইল ভিউ কোনোটাতে কোথাওই শ্যাডো থাকবে না"); the only
 *     darkening is INSIDE the image box — a bottom gradient whose one
 *     job is to keep the white "Explore more" pill legible (client:
 *     shadow only "ছবির বাক্সের ভেতরে... উদ্দেশ্য শুধু Explore More
 *     বাটনটাকে সঠিকভাবে ভিজ্যুয়াল করা উজ্জ্বল সাদা রঙে")
 *   • NO icon medallion on the cards (client: premium icons belong on
 *     the detail pages, not on the home cards)
 *   • native touch swipe on mobile (overflow scroll + scroll-snap, no
 *     JS carousel machinery); the buttons drive the same scroller
 */

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

// SiteControl (2026-12-03): the home route passes DB-driven industry
// data; the code data stays the default so the component is safe alone.
export function Industries({ items = INDUSTRIES }: { items?: Industry[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
  };

  const nudge = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section
      id="industries"
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        {/* header block — display heading left, editorial copy right;
            the slider buttons render on MOBILE only (the desktop shows
            the full 4×2 grid, so there is nothing to page through) */}
        <div className="grid items-end gap-8 md:grid-cols-[1.35fr_1fr] md:gap-12 lg:gap-16">
          <motion.h2
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-white md:text-6xl"
          >
            Personalized for{" "}
            <span className="text-white/50">every industry.</span>
          </motion.h2>

          <div>
            <motion.p
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              custom={1}
              className="max-w-[46ch] leading-relaxed text-white/65"
            >
              Different industries bring different users, workflows,
              regulations and business models. Our approach adapts to your
              business and your customers — not the other way around.
            </motion.p>

            {/* slider controls — mobile only; equal solid-white circles,
                edge buttons dim at the track's ends */}
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              custom={2}
              className="mt-6 flex items-center gap-3 md:hidden"
            >
              <button
                onClick={() => nudge(-1)}
                aria-label="Previous industries"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy-deep transition-all duration-200 hover:brightness-110 active:scale-95 aria-disabled:opacity-25"
                aria-disabled={atStart}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                  <path d="M15 5 L8 12 L15 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                onClick={() => nudge(1)}
                aria-label="Next industries"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy-deep transition-all duration-200 hover:brightness-110 active:scale-95 aria-disabled:opacity-25"
                aria-disabled={atEnd}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                  <path d="M9 5 L16 12 L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </motion.div>
          </div>
        </div>

        {/* MOBILE — the swipe slider (kept per client: swipe right-to-left
            + buttons); scroll-px matches the px padding so every snap
            stop lands flush with the section's content grid */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          custom={2}
          className="relative mt-12 md:hidden"
        >
          <div
            ref={track}
            onScroll={sync}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-5 pb-2 scroll-px-5"
          >
            {items.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                data-card
                className="group relative aspect-[4/5] w-[74vw] max-w-[340px] shrink-0 snap-start overflow-hidden rounded-2xl"
              >
                {/* photograph — fills the card; gentle zoom on hover */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/industries/${ind.slug}.jpg`}
                  alt={ind.name}
                  loading="lazy"
                  draggable={false}
                  className="absolute inset-0 h-full w-full select-none object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />

                {/* in-image bottom gradient — the ONLY darkening, and its
                    one job is legibility: the white "Explore more" pill
                    and the copy must stay bright and readable over any
                    photography. Nothing casts a shadow out of the box. */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#060d1c]/95 via-[#0a1428]/70 to-transparent"
                />

                {/* card copy — industry name + one-liner + explore pill */}
                <div className="absolute inset-x-0 bottom-0 z-10 flex min-h-[54%] flex-col justify-end p-5">
                  <h3 className="font-heading text-[1.45rem] font-medium leading-tight text-white">
                    {ind.name}
                  </h3>
                  <p className="mt-2 max-w-[30ch] text-[13px] leading-snug text-white/80">
                    {ind.cardBlurb}
                  </p>
                  <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/55 px-4 py-1.5 text-xs font-semibold tracking-wide text-white transition-all duration-200 group-hover:border-white group-hover:bg-white group-hover:text-navy-deep">
                    Explore more
                    <TrailArrow className="h-2.5 w-[18px]" />
                  </span>
                </div>
              </Link>
            ))}

            {/* trailing spacer so the last card snaps clear of the edge */}
            <div aria-hidden="true" className="w-1 shrink-0" />
          </div>
        </motion.div>

        {/* DESKTOP — the full 4×2 grid: all eight industries at once,
            one calm rhythm, no slider, no hairline, no shadows */}
        <div className="mt-12 hidden gap-5 md:mt-16 md:grid md:grid-cols-4 lg:gap-6">
          {items.map((ind, i) => (
            <motion.div
              key={ind.slug}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              custom={i % 4}
            >
              <Link
                href={`/industries/${ind.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-2xl"
              >
                {/* photograph — fills the card; gentle zoom on hover */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/industries/${ind.slug}.jpg`}
                  alt={ind.name}
                  loading="lazy"
                  draggable={false}
                  className="absolute inset-0 h-full w-full select-none object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />

                {/* in-image bottom gradient — legibility only, inside
                    the box; no shadow leaves the card on either view */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#060d1c]/95 via-[#0a1428]/70 to-transparent"
                />

                {/* card copy */}
                <div className="absolute inset-x-0 bottom-0 z-10 flex min-h-[54%] flex-col justify-end p-5 lg:p-6">
                  <h3 className="font-heading text-[1.35rem] font-medium leading-tight text-white lg:text-[1.45rem]">
                    {ind.name}
                  </h3>
                  <p className="mt-2 max-w-[30ch] text-[13px] leading-snug text-white/80">
                    {ind.cardBlurb}
                  </p>
                  <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/55 px-4 py-1.5 text-xs font-semibold tracking-wide text-white transition-all duration-200 group-hover:border-white group-hover:bg-white group-hover:text-navy-deep">
                    Explore more
                    <TrailArrow className="h-2.5 w-[18px]" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
