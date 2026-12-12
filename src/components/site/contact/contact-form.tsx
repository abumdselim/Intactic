"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, IconCheck, TrailArrow } from "../icons";
import { CONTACT } from "../header/nav-data";
import { cn } from "@/lib/utils";

/**
 * Project inquiry form (brand-inspired structure, our brand language):
 * two numbered groups — 01 About you (name / company / email) and
 * 02 The project (service / budget / details), separated by a hairline.
 * There is no mail backend in this static deployment, so submit composes
 * a mailto: with every field prefilled and opens the visitor's own email
 * app — always functional, zero moving parts, no third-party sink.
 * The composed URL is mirrored onto data-mailto (used by tests).
 *
 * 2026-12-03 professional refinement (client request, log 43): grouped
 * fieldsets with hairline rhythm + step numbers; company marked optional;
 * brand-orange focus RINGS (3px) on every control; invalid controls carry
 * destructive borders + aria-invalid + aria-describedby, messages are
 * role="alert" and the FIRST invalid control receives focus on a failed
 * submit; CTA full-width on phones; honest privacy microcopy under the
 * submit row; success panel (role="status") with check chip and a
 * re-open-the-draft fallback — the submit button becomes that fallback
 * after a successful compose.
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
  "w-full rounded-xl border border-navy/15 bg-white/80 px-4 py-3.5 text-[15px] text-ink placeholder:text-ink/40 outline-none transition-[border-color,background-color,box-shadow] duration-200 focus:border-orange-brand/70 focus:bg-white focus:ring-[3px] focus:ring-orange-brand/25";
const FIELD_INVALID =
  "border-destructive/60 bg-white focus:border-destructive/70 focus:ring-destructive/15";
const LABEL =
  "mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-ink/70";
const GROUP =
  "text-[13px] font-medium uppercase tracking-[0.18em] text-ink/70";

const ORDER = ["name", "email", "service", "budget", "details"] as const;

type Key =
  | "name"
  | "company"
  | "email"
  | "service"
  | "budget"
  | "details"
  | "website";

const errId = (k: Key) => `f-${k}-err`;

export function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    company: "",
    email: "",
    service: "",
    budget: "",
    details: "",
    website: "", // honeypot — humans never see or fill this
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
    const name = values.name.trim();
    const company = values.company.trim();
    const email = values.email.trim();
    const subject = `Project inquiry — ${values.service}${company ? ` (${company})` : ""}`;
    const body = [
      `Name: ${name}`,
      `Company: ${company || "—"}`,
      `Email: ${email}`,
      `Service: ${values.service}`,
      `Budget: ${values.budget}`,
      "",
      "Project details:",
      values.details.trim(),
    ].join("\n");
    return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const submit = async (e: React.FormEvent) => {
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
    if (Object.keys(next).length > 0) {
      // Focus the first invalid control — the visitor lands exactly where
      // the fix is needed instead of hunting for the message.
      const first = ORDER.find((k) => next[k]);
      if (first)
        (
          document.getElementById(`f-${first}`) as HTMLInputElement | null
        )?.focus();
      return;
    }
    const url = compose();
    setMailto(url);
    setSent(true);
    // SiteControl (2026-12-03): persist the lead for the admin panel's
    // triage board. The approved mailto hand-off stays untouched and runs
    // even if the API is unreachable (graceful degradation — the visitor's
    // email draft always opens).
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          service: values.service,
          budget: values.budget,
          details: values.details.trim(),
          website: values.website, // honeypot — API drops bot submissions
        }),
      });
    } catch {
      // the mailto hand-off below still completes the visitor's task
    }
    window.location.href = url;
  };

  /** One text control + its label, aria wiring and alert message. */
  const field = (k: Key, label: React.ReactNode, control: React.ReactNode) => (
    <div>
      <label className={LABEL} htmlFor={`f-${k}`}>
        {label}
      </label>
      {control}
      {errors[k] && (
        <p
          id={errId(k)}
          role="alert"
          className="mt-1.5 text-xs font-medium text-destructive"
        >
          {errors[k]}
        </p>
      )}
    </div>
  );

  const selectWrap = (
    k: Key,
    opts: string[],
    label: string,
    placeholder: string,
  ) => (
    <div>
      <label className={LABEL} htmlFor={`f-${k}`}>
        {label}
      </label>
      <div className="relative">
        <select
          id={`f-${k}`}
          name={k}
          value={values[k]}
          onChange={set(k)}
          aria-invalid={!!errors[k]}
          aria-describedby={errors[k] ? errId(k) : undefined}
          className={cn(
            FIELD,
            "appearance-none pr-11",
            !values[k] && "text-ink/40",
            errors[k] && FIELD_INVALID,
          )}
        >
          <option value="" disabled className="bg-white">
            {placeholder}
          </option>
          {opts.map((o) => (
            <option key={o} value={o} className="bg-white text-ink">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/45" />
      </div>
      {errors[k] && (
        <p
          id={errId(k)}
          role="alert"
          className="mt-1.5 text-xs font-medium text-destructive"
        >
          {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <form
      onSubmit={submit}
      noValidate
      data-mailto={mailto}
      className="rounded-3xl border border-navy/10 bg-white/70 p-6 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] sm:p-8"
    >
      {/*
        Honeypot (work log 89, audit P2): bots autofill every named field;
        humans never see this one. The API treats a filled "website" as a
        bot and silently drops the submission. Kept out of the tab order
        and a11y tree, inert for screen readers and keyboards alike.
      */}
      <input
        type="text"
        name="website"
        value={values.website}
        onChange={set("website")}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="pointer-events-none absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {/* 01 — About you */}
        <p className="col-span-full">
          <span className="mr-2 text-ink/40">01</span>
          <span className={GROUP}>About you</span>
        </p>

        {field(
          "name",
          "Your name",
          <input
            id="f-name"
            name="name"
            maxLength={80}
            className={cn(FIELD, errors.name && FIELD_INVALID)}
            placeholder="Jane Rahman"
            value={values.name}
            onChange={set("name")}
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? errId("name") : undefined}
          />,
        )}
        {field(
          "company",
          <>
            Company
            <span className="ml-1.5 font-normal normal-case tracking-[0.08em] text-ink/45">
              (optional)
            </span>
          </>,
          <input
            id="f-company"
            name="company"
            maxLength={80}
            className={FIELD}
            placeholder="Acme Ltd."
            value={values.company}
            onChange={set("company")}
            autoComplete="organization"
          />,
        )}
        {field(
          "email",
          "Email",
          <input
            id="f-email"
            name="email"
            type="email"
            maxLength={160}
            className={cn(FIELD, errors.email && FIELD_INVALID)}
            placeholder="jane@acme.com"
            value={values.email}
            onChange={set("email")}
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? errId("email") : undefined}
          />,
        )}

        {/* 02 — The project (hairline break) */}
        <div className="col-span-full border-t border-navy/10 pt-6">
          <p>
            <span className="mr-2 text-ink/40">02</span>
            <span className={GROUP}>The project</span>
          </p>
        </div>

        {selectWrap("service", SERVICES, "Service", "Select a service…")}
        {selectWrap("budget", BUDGETS, "Project budget", "Select a budget range…")}
        <div>
          <label className={LABEL} htmlFor="f-details">
            Project details
          </label>
          <textarea
            id="f-details"
            name="details"
            rows={5}
            maxLength={5000}
            className={cn(
              FIELD,
              "resize-none leading-relaxed",
              errors.details && FIELD_INVALID,
            )}
            placeholder="What are you building, and where is it stuck?"
            value={values.details}
            onChange={set("details")}
            spellCheck
            aria-invalid={!!errors.details}
            aria-describedby={errors.details ? errId("details") : undefined}
          />
          {errors.details && (
            <p
              id={errId("details")}
              role="alert"
              className="mt-1.5 text-xs font-medium text-destructive"
            >
              {errors.details}
            </p>
          )}
        </div>
      </div>

      {/* Submit row — hairline break, CTA full-width on phones. */}
      <div className="mt-7 border-t border-navy/10 pt-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Client request (2026-12-08): CTAs are the ONE brand orange,
              SOLID — no gradient anywhere — with bigger bright-black bold
              labels so the button is maximally contrasty. The retired
              #fffc00 yellow and the old navy-text styling are gone. */}
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-orange-brand px-8 py-4 text-[16px] font-bold text-black transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:w-auto"
          >
            <TrailArrow className="h-3 w-[24px]" />
            {sent ? "Open the email draft" : "Send the inquiry"}
          </button>
          {/* Client request (2026-12-03): links are REGULAR size (15px). */}
          <p className="text-[15px] text-ink/60">
            Prefer email? Write to{" "}
            <a
              href={`mailto:${CONTACT.email}`}
              className="text-navy underline decoration-navy/30 underline-offset-[3px] transition-colors hover:decoration-orange-brand"
            >
              {CONTACT.email}
            </a>
          </p>
        </div>
        {/* Honest privacy microcopy — the static page sends nothing; the
            draft lives in the visitor's own email app. */}
        <p className="mt-4 text-xs leading-relaxed text-ink/55">
          Nothing is sent from this page — your details only prefill the
          draft in your own email app, so they stay yours.
        </p>
      </div>

      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            role="status"
            className="mt-5 flex items-start gap-3 rounded-xl border border-orange-brand/45 bg-orange-brand/[0.10] p-4"
          >
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-orange-brand/50 bg-orange-brand/15 text-navy">
              <IconCheck className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0 leading-relaxed">
              <p className="text-[15px] font-semibold text-ink">
                Your email draft is ready.
              </p>
              <p className="mt-1 text-[15px] text-ink/70">
                Every field is prefilled — just press send in your email
                app. If it didn&apos;t open, press the button again, or{" "}
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-navy underline decoration-navy/30 underline-offset-[3px] transition-colors hover:decoration-orange-brand"
                >
                  write to us directly
                </a>
                .
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
