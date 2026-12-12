import {
  OfficialPage,
  OfficialSection,
} from "@/components/site/official/page-shell";
import { CONTACT } from "@/components/site/header/nav-data";

/**
 * Official-page document model (work log 90, audit P8): the six static
 * pages (about / selim / contact copy / privacy / terms / cookies) share
 * ONE JSON shape — DocEditable, DB-first with the code data below as the
 * safety net. Inline conventions keep the JSON plain-text-safe:
 *   {email} {phonePrimary} {phoneSecondary} {locations} → live CONTACT values
 *   [label](href)  → inline link (the house light-link style)
 *   `text`         → inline code chip
 */

export type PageListItem = { label: string; tagline: string };
export type PageStat = { value: string; label: string };

export type PageSectionDoc = {
  title: string;
  paragraphs?: string[];
  list?: PageListItem[];
  stats?: PageStat[];
};

export type OfficialPageDoc = {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  sections: PageSectionDoc[];
};

/* ── inline renderer — server-safe, deterministic ─────────────── */

const TOKENS: Record<string, string> = {
  email: CONTACT.email,
  phonePrimary: CONTACT.phonePrimary,
  phoneSecondary: CONTACT.phoneSecondary,
  locations: CONTACT.locations,
};

const LINK_CLASS =
  "text-navy underline decoration-navy/30 underline-offset-[3px] transition-colors hover:decoration-orange-brand";

/** Renders ONE paragraph string with tokens, links and code chips. */
export function RichParagraph({ text }: { text: string }) {
  // split on [label](href) first, then decode tokens/`code` inside each part
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  const renderInline = (s: string, prefix: string) => {
    // bold **chunks** first, then tokens and code chips inside each part
    const nodes: React.ReactNode[] = [];
    const boldRe = /\*\*([^*]+)\*\*/g;
    let bidx = 0;
    let bm: RegExpExecArray | null;
    let bkey = 0;
    while ((bm = boldRe.exec(s))) {
      if (bm.index > bidx) nodes.push(s.slice(bidx, bm.index));
      nodes.push(
        <span key={`${prefix}-b${bkey++}`} className="font-medium text-ink">
          {bm[1]}
        </span>
      );
      bidx = bm.index + bm[0].length;
    }
    if (bidx < s.length) nodes.push(s.slice(bidx));
    // tokens + code chips inside plain strings
    const final: React.ReactNode[] = [];
    for (const node of nodes) {
      if (typeof node !== "string") {
        final.push(node);
        continue;
      }
      // live tokens
      const tokenRe = /\{(email|phonePrimary|phoneSecondary|locations)\}/g;
      const tokened: React.ReactNode[] = [];
      let idx = 0;
      let tm: RegExpExecArray | null;
      while ((tm = tokenRe.exec(node))) {
        if (tm.index > idx) tokened.push(node.slice(idx, tm.index));
        tokened.push(TOKENS[tm[1]] ?? tm[0]);
        idx = tm.index + tm[0].length;
      }
      if (idx < node.length) tokened.push(node.slice(idx));
      // code chips inside plain strings
      for (const tok of tokened) {
        if (typeof tok !== "string") {
          final.push(tok);
          continue;
        }
        const codeRe = /`([^`]+)`/g;
        let i = 0;
        let cm: RegExpExecArray | null;
        while ((cm = codeRe.exec(tok))) {
          if (cm.index > i) final.push(tok.slice(i, cm.index));
          final.push(
            <code
              key={`${prefix}-c${key++}`}
              className="rounded-md bg-navy/[0.07] px-1.5 py-0.5 font-medium text-navy"
            >
              {cm[1]}
            </code>
          );
          i = cm.index + cm[0].length;
        }
        if (i < tok.length) final.push(tok.slice(i));
      }
    }
    return final;
  };
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(...renderInline(text.slice(last, m.index), `p${key++}`));
    parts.push(
      <a key={`l${key++}`} href={m[2]} className={LINK_CLASS}>
        {m[1]}
      </a>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(...renderInline(text.slice(last), `p${key++}`));
  return <p>{parts}</p>;
}

/** Renders a whole official-page document (title band + sections). */
export function OfficialPageDocView({
  doc,
  children,
}: {
  doc: OfficialPageDoc;
  /** Extra sections rendered FIRST (e.g. selim's portrait block). */
  children?: React.ReactNode;
}) {
  return (
    <OfficialPage
      eyebrow={doc.eyebrow}
      title={doc.title}
      accent={doc.accent}
      intro={doc.intro}
    >
      {children}
      {doc.sections.map((s) => (
        <OfficialSection key={s.title} title={s.title}>
          {s.paragraphs?.map((p, i) => (
            <RichParagraph key={i} text={p} />
          ))}
          {s.list && (
            <ul className="mt-2 flex flex-col gap-2">
              {s.list.map((li) => (
                <li key={li.label} className="flex items-start gap-3">
                  <span
                    className="bg-orange-brand mt-2 h-px w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="font-medium text-ink">{li.label}</span>
                    <span className="block text-sm text-ink/60">
                      {li.tagline}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          )}
          {s.stats && (
            <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
              {s.stats.map((st) => (
                <div key={st.label} className="flex flex-col gap-2">
                  <span className="font-heading text-3xl font-bold tracking-tight text-ink tabular-nums">
                    {st.value}
                  </span>
                  <span className="bg-orange-brand h-px w-4" aria-hidden="true" />
                  <span className="text-sm text-ink/60">{st.label}</span>
                </div>
              ))}
            </div>
          )}
        </OfficialSection>
      ))}
    </OfficialPage>
  );
}
