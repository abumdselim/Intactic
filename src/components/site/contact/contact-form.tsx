"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, TrailArrow } from "../icons";
import { CONTACT } from "../header/nav-data";
import { cn } from "@/lib/utils";

/**
 * Project inquiry form (musemind-inspired structure, our brand language):
 * name / company / email + service & budget selects + details. There is
 * no mail backend in this static deployment, so submit composes a
 * mailto: with every field prefilled and opens the visitor's own email
 * app — always functional, zero moving parts, no third-party sink.
 * The composed URL is mirrored onto data-mailto (used by tests).
 */

const SERVICES = [
  "Web & SaaS development",
  "Mobile apps",
  "UI/UX design systems",
  "AI product development",
  "Not sure yet — advise me",
];

const BUDGETS = [
  "Under $5,000",
  "$5,000 – $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000 and up",
];

const FIELD =
  "w-full rounded-xl border border-navy/15 bg-white/80 px-4 py-3.5 text-[15px] text-ink placeholder:text-ink/40 outline-none transition-colors duration-200 focus:border-amber-brand/70 focus:bg-white";
const LABEL =
  "mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-ink/70";

export function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    company: "",
    email: "",
    service: "",
    budget: "",
    details: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [mailto, setMailto] = useState("");

  const set = (k: keyof typeof values) => (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: "" }));
  };

  const compose = (): string => {
    const subject = `Project inquiry — ${values.service}${values.company ? ` (${values.company})` : ""}`;
    const body = [
      `Name: ${values.name}`,
      `Company: ${values.company || "—"}`,
      `Email: ${values.email}`,
      `Service: ${values.service}`,
      `Budget: ${values.budget}`,
      "",
      "Project details:",
      values.details,
    ].join("\n");
    return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      next.email = "A valid email keeps the loop closed.";
    if (!values.service) next.service = "Pick the closest service.";
    if (!values.budget) next.budget = "Pick a budget range.";
    if (values.details.trim().length < 10)
      next.details = "A sentence or two about the project helps us prepare.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    const url = compose();
    setMailto(url);
    setSent(true);
    window.location.href = url;
  };

  const selectWrap = (k: keyof typeof values, opts: string[], label: string) => (
    <div>
      <label className={LABEL} htmlFor={`f-${k}`}>
        {label}
      </label>
      <div className="relative">
        <select
          id={`f-${k}`}
          value={values[k]}
          onChange={set(k)}
          className={cn(FIELD, "appearance-none pr-11", !values[k] && "text-ink/40")}
        >
          <option value="" disabled className="bg-white">
            Select…
          </option>
          {opts.map((o) => (
            <option key={o} value={o} className="bg-white text-ink">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/45" />
      </div>
      {errors[k] && <p className="mt-1.5 text-xs font-medium text-destructive">{errors[k]}</p>}
    </div>
  );

  const status = useMemo(
    () =>
      sent
        ? "Your email app is opening with everything filled in — just hit send. If it didn't open, write us directly at " +
          CONTACT.email
        : "",
    [sent],
  );

  return (
    <form
      onSubmit={submit}
      noValidate
      data-mailto={mailto}
      className="rounded-3xl border border-navy/10 bg-white/70 p-6 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={LABEL} htmlFor="f-name">
            Your name
          </label>
          <input
            id="f-name"
            className={FIELD}
            placeholder="Jane Rahman"
            value={values.name}
            onChange={set("name")}
            autoComplete="name"
          />
          {errors.name && <p className="mt-1.5 text-xs font-medium text-destructive">{errors.name}</p>}
        </div>
        <div>
          <label className={LABEL} htmlFor="f-company">
            Company
          </label>
          <input
            id="f-company"
            className={FIELD}
            placeholder="Acme Ltd."
            value={values.company}
            onChange={set("company")}
            autoComplete="organization"
          />
        </div>
        <div className="sm:col-span-2">
          <label className={LABEL} htmlFor="f-email">
            Email
          </label>
          <input
            id="f-email"
            type="email"
            className={FIELD}
            placeholder="jane@acme.com"
            value={values.email}
            onChange={set("email")}
            autoComplete="email"
          />
          {errors.email && <p className="mt-1.5 text-xs font-medium text-destructive">{errors.email}</p>}
        </div>
        {selectWrap("service", SERVICES, "Service")}
        {selectWrap("budget", BUDGETS, "Project budget")}
        <div className="sm:col-span-2">
          <label className={LABEL} htmlFor="f-details">
            Project details
          </label>
          <textarea
            id="f-details"
            rows={5}
            className={cn(FIELD, "resize-none")}
            placeholder="What are you building, and where is it stuck?"
            value={values.details}
            onChange={set("details")}
          />
          {errors.details && (
            <p className="mt-1.5 text-xs font-medium text-destructive">{errors.details}</p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Client request (2026-12-03): official-page buttons are #fffc00
            with DEEP NAVY inner elements (text + TrailArrow). */}
        <button
          type="submit"
          className="inline-flex items-center gap-2.5 rounded-full bg-[#fffc00] px-7 py-3.5 text-sm font-semibold text-navy-deep transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
        >
          <TrailArrow className="h-3 w-[24px]" />
          Send the inquiry
        </button>
        {/* Client request (2026-12-03): links are REGULAR size (15px). */}
        <p className="text-[15px] text-ink/60">
          Prefer email? Write to{" "}
          <a
            href={`mailto:${CONTACT.email}`}
            className="text-navy underline decoration-navy/30 underline-offset-[3px] transition-colors hover:decoration-amber-brand"
          >
            {CONTACT.email}
          </a>
        </p>
      </div>

      <AnimatePresence>
        {sent && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 rounded-xl border border-amber-brand/50 bg-amber-brand/[0.12] px-4 py-3 text-sm text-ink"
          >
            {status}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
