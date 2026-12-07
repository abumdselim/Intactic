import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Industry hero visuals (client request, 2026-12-03: "উন্নত svg ভিজ্যুয়াল
 * সহ খুবই খুবই হাই প্রোফেশনাল গ্রেড পেইজ") — one hand-built SVG scene per
 * industry, drawn in the brand language (navy canvas, brand-orange accent,
 * white data strokes, pixel motifs echoing the house icon set).
 *
 * Design contract:
 *   • every scene renders inside ONE shared shell (rounded panel, navy
 *     gradient sky, faint grid, corner ticks) so the family reads as a
 *     system — the client's "ভিজ্যুয়াল রিদম" requirement
 *   • each scene tells that industry's story in miniature: EdTech a
 *     progress loop, E-Commerce a funnel, Legal Tech a document trail,
 *     Pharma a molecular audit graph, Telecom a signal fan, Retail a
 *     store+online ledger, Software/ITES a deploy pipeline, Startups a
 *     launch trajectory
 *   • motion is decorative only — a slow drift/pulse via SMIL, all
 *     wrapped in a <prefers-reduced-motion> CSS guard (pure CSS, no JS)
 *   • gradients/ids are namespaced with useId (supported in server
 *     components, React 19) so multiple scenes can coexist on one page
 *     (related-industry strip) without id clashes
 *
 * 2026-12-03 (client report — scenes missing on every detail page):
 * the file carried a "use client" directive, which made the exported
 * INDUSTRY_VISUALS record a client-reference proxy — the server
 * component page-shell could not index it, `Visual` resolved falsy and
 * every hero panel rendered WITHOUT its SVG scene. Directive removed:
 * this module is pure SVG + SMIL (no state, no handlers), safe to
 * render on the server, and the registry is a real object again.
 */

/* ── shared pieces ────────────────────────────────────────── */

function Shell({
  children,
  className,
  label,
}: {
  children: React.ReactNode;
  className?: string;
  label: string;
}) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 560 420"
      role="img"
      aria-label={label}
      className={cn("h-auto w-full select-none", className)}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#101d3a" />
          <stop offset="1" stopColor="#070f22" />
        </linearGradient>
        <linearGradient id={`${id}-amber`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffd28f" />
          <stop offset="0.5" stopColor="#f5a524" />
          <stop offset="1" stopColor="#ff7a29" />
        </linearGradient>
        <linearGradient id={`${id}-amber-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5a524" stopOpacity="0.3" />
          <stop offset="1" stopColor="#f5a524" stopOpacity="0" />
        </linearGradient>
        <pattern id={`${id}-grid`} width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0v28" fill="none" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" />
        </pattern>
        <style>{`@media (prefers-reduced-motion: reduce){ .ind-anim { animation: none !important; } }`}</style>
      </defs>

      {/* canvas */}
      <rect width="560" height="420" rx="24" fill={`url(#${id}-sky)`} />
      <rect width="560" height="420" rx="24" fill={`url(#${id}-grid)`} />

      {/* corner ticks — the brand's precision motif */}
      <path d="M26 40V26h14M534 26h14v14M26 380v14h14M548 380v14h-14" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.6" fill="none" strokeLinecap="round" />

      {children}
    </svg>
  );
}

/** Small floating stat chip used across scenes. */
function Chip({ x, y, main, sub }: { x: number; y: number; main: string; sub: string }) {
  const id = useId();
  return (
    <g className="ind-anim" style={{ animation: `indFloat 6s ease-in-out infinite` }}>
      <style>{`@keyframes indFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-5px) } }`}</style>
      <rect x={x} y={y} width="118" height="52" rx="12" fill="#0b1830" stroke="#ffffff" strokeOpacity="0.14" />
      <rect x={x + 12} y={y + 12} width="26" height="4" rx="2" fill="#ffffff" fillOpacity="0.28" />
      <text x={x + 12} y={y + 36} fontSize="15" fontWeight="700" fill="#ffd28f" fontFamily="var(--font-pjs), sans-serif">{main}</text>
      <rect x={x + 74} y={y + 14} width="30" height="26" rx="6" fill="#f5a524" fillOpacity="0.16" />
      <circle cx={x + 89} cy={y + 27} r="3" fill="#f5a524" />
      <rect x={x + 80} y={y + 22} width="18" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.2" />
      <rect x={x + 80} y={y + 30} width="12" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.2" />
      <title>{sub}</title>
    </g>
  );
}

/* ── the eight scenes ─────────────────────────────────────── */

/** EdTech — the learning loop: orbit of progress around a cap. */
export function VisualEdtech() {
  const id = useId();
  return (
    <Shell label="Learning progress orbit — students advancing through a course loop">
      {/* orbit rings */}
      <ellipse cx="280" cy="210" rx="170" ry="118" fill="none" stroke="#ffffff" strokeOpacity="0.1" strokeDasharray="3 7" />
      <ellipse cx="280" cy="210" rx="120" ry="82" fill="none" stroke="#ffffff" strokeOpacity="0.07" strokeDasharray="2 6" />

      {/* the loop: three nodes with progress arcs */}
      <g className="ind-anim" style={{ animation: "indOrbit 18s linear infinite", transformOrigin: "280px 210px" }}>
        <style>{`@keyframes indOrbit { to { transform: rotate(360deg) } }`}</style>
        <circle cx="280" cy="98" r="17" fill="#0b1830" stroke="#f5a524" strokeWidth="1.6" />
        <circle cx="392" cy="256" r="17" fill="#0b1830" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.6" />
        <circle cx="168" cy="256" r="17" fill="#0b1830" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.6" />
      </g>
      {/* counter-rotating node fills keep the dots upright */}
      <g className="ind-anim" style={{ animation: "indOrbit 18s linear infinite", transformOrigin: "280px 210px" }}>
        <circle cx="280" cy="98" r="5" fill="#f5a524" />
      </g>

      {/* center: the cap */}
      <path d="M280 148 342 176 280 204 218 176Z" fill="#0b1830" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M252 190v14c0 8 12.6 14.5 28 14.5s28-6.5 28-14.5v-14" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="338" y="172" width="7" height="7" rx="2" fill="#f5a524" />

      {/* rising progress bars, bottom */}
      <g>
        {[
          { x: 176, h: 26 }, { x: 208, h: 44 }, { x: 240, h: 38 },
          { x: 272, h: 62 }, { x: 304, h: 54 }, { x: 336, h: 76 },
        ].map((b, i) => (
          <rect key={i} x={b.x} y={330 - b.h} width="16" height={b.h} rx="4" fill={i >= 4 ? `url(#${id}-amber)` : "#ffffff"} fillOpacity={i >= 4 ? 1 : 0.25} />
        ))}
        <path d="M170 332h196" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      <Chip x={404} y={88} main="+38%" sub="Completion lift" />
      <Chip x={38} y={120} main="12k" sub="Learners onboarded" />
    </Shell>
  );
}

/** E-Commerce — the funnel: sessions to orders, narrowing honestly. */
export function VisualEcommerce() {
  const id = useId();
  const rows = [
    { w: 380, label: "Sessions", v: "100%", o: 0.9 },
    { w: 300, label: "Product views", v: "64%", o: 0.75 },
    { w: 220, label: "Add to cart", v: "28%", o: 0.55 },
    { w: 140, label: "Checkout", v: "14%", o: 0.8 },
  ];
  return (
    <Shell label="Conversion funnel — sessions narrowing to completed orders">
      {rows.map((r, i) => (
        <g key={i}>
          <rect
            x={280 - r.w / 2}
            y={86 + i * 62}
            width={r.w}
            height="42"
            rx="10"
            fill={i === 3 ? `url(#${id}-amber)` : "#ffffff"}
            fillOpacity={i === 3 ? 1 : 0.1 + i * 0.02}
            stroke="#ffffff"
            strokeOpacity={i === 3 ? 0 : 0.18}
          />
          <text
            x={280 - r.w / 2 + 18}
            y={113 + i * 62}
            fontSize="14"
            fill={i === 3 ? "#0c162c" : "#ffffff"}
            fillOpacity={i === 3 ? 1 : 0.75}
            fontFamily="var(--font-pjs), sans-serif"
            fontWeight={i === 3 ? 700 : 500}
          >
            {r.label}
          </text>
          <text
            x={280 + r.w / 2 - 18}
            y={113 + i * 62}
            fontSize="14"
            textAnchor="end"
            fill={i === 3 ? "#0c162c" : "#ffd28f"}
            fontFamily="var(--font-pjs), sans-serif"
            fontWeight="700"
          >
            {r.v}
          </text>
        </g>
      ))}
      {/* flow connectors */}
      <path d="M280 128v18M280 190v18M280 252v18" stroke="#f5a524" strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="3 4" strokeLinecap="round" />
      {/* confirmed order chip under the funnel mouth */}
      <g>
        <rect x="216" y="356" width="128" height="34" rx="17" fill="#0b1830" stroke="#f5a524" strokeOpacity="0.5" />
        <circle cx="238" cy="373" r="4" fill="#f5a524" />
        <text x="252" y="378" fontSize="12" fill="#ffffff" fillOpacity="0.8" fontFamily="var(--font-pjs), sans-serif">Order confirmed</text>
      </g>
    </Shell>
  );
}

/** Legal Tech — the document trail: versions across a matter timeline. */
export function VisualLegaltech() {
  const id = useId();
  return (
    <Shell label="Document timeline — matter records with verified version history">
      {/* matter spine */}
      <path d="M92 210h376" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1.6" />
      {/* document cards alternating around the spine */}
      {[
        { x: 92, up: true, t: "Intake" }, { x: 186, up: false, t: "Draft v1" },
        { x: 280, up: true, t: "Redline" }, { x: 374, up: false, t: "Execution" },
        { x: 468, up: true, t: "Filed" },
      ].map((d, i) => (
        <g key={i}>
          <circle cx={d.x} cy="210" r="7" fill="#0b1830" stroke={i === 4 ? "#f5a524" : "#ffffff"} strokeOpacity={i === 4 ? 1 : 0.5} strokeWidth="1.6" />
          {i === 4 && <circle cx={d.x} cy="210" r="2.6" fill="#f5a524" />}
          {/* connector */}
          <path d={`M${d.x} 210V${d.up ? 156 : 264}`} stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1.4" strokeDasharray="2 3" />
          {/* doc card */}
          <g transform={`translate(${d.x - 34}, ${d.up ? 106 : 264})`}>
            <rect width="68" height="50" rx="9" fill="#0b1830" stroke="#ffffff" strokeOpacity="0.16" />
            <path d="M12 18h44M12 27h34M12 36h24" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
            <rect x="48" y="32" width="9" height="9" rx="2.4" fill="#f5a524" fillOpacity={i === 4 ? 1 : 0.55} />
            <text x="34" y="64" fontSize="10.5" textAnchor="middle" fill="#ffffff" fillOpacity="0.5" fontFamily="var(--font-pjs), sans-serif">{d.t}</text>
          </g>
        </g>
      ))}
      {/* audit seal */}
      <g transform="translate(430, 320)">
        <rect width="94" height="52" rx="12" fill="#0b1830" stroke="#f5a524" strokeOpacity="0.45" />
        <path d="M47 12l8.8 4.4v5.4c0 5.2-3.5 9-8.8 10.6-5.3-1.6-8.8-5.4-8.8-10.6v-5.4L47 12Z" fill="none" stroke="#f5a524" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="45.4" y="23.4" width="3.2" height="3.2" rx="1" fill="#f5a524" />
        <text x="47" y="46" fontSize="9" textAnchor="middle" fill="#ffffff" fillOpacity="0.55" fontFamily="var(--font-pjs), sans-serif">Audit trail</text>
      </g>
      <Chip x={30} y={320} main="100%" sub="Attribution coverage" />
    </Shell>
  );
}

/** Pharma — the audit graph: values recorded, flagged and signed. */
export function VisualPharma() {
  const id = useId();
  const pts = "70,300 130,268 190,282 250,232 310,246 370,196 430,212 490,160";
  return (
    <Shell label="Data integrity record — measured values with in-range verification">
      {/* axes */}
      <path d="M70 320V96M70 320h420" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1.6" strokeLinecap="round" />
      {/* acceptable range band */}
      <rect x="70" y="150" width="420" height="110" rx="8" fill="#f5a524" fillOpacity="0.07" />
      <path d="M70 150h420M70 260h420" stroke="#f5a524" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="4 5" />
      <text x="484" y="144" fontSize="10.5" textAnchor="end" fill="#ffd28f" fillOpacity="0.8" fontFamily="var(--font-pjs), sans-serif">Accepted range</text>
      {/* the measured line */}
      <polyline points={pts} fill="none" stroke={`url(#${id}-amber)`} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* measured points — one flagged */}
      {pts.split(" ").map((p, i) => {
        const [x, y] = p.split(",").map(Number);
        const flagged = i === 5;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={flagged ? 6 : 4.4} fill={flagged ? "#ff7a29" : "#0b1830"} stroke={flagged ? "#ffd28f" : "#f5a524"} strokeWidth="1.6" />
            {flagged && <circle cx={x} cy={y} r="11" fill="none" stroke="#ff7a29" strokeWidth="1.4" opacity="0.6" />}
          </g>
        );
      })}
      {/* signature row */}
      <g transform="translate(336, 346)">
        <rect width="154" height="44" rx="11" fill="#0b1830" stroke="#ffffff" strokeOpacity="0.14" />
        <path d="M18 22c4-7 7-7 10 0s7 7 10 0 7-7 10 0 7 7 10 0" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <rect x="110" y="14" width="28" height="16" rx="5" fill="#f5a524" fillOpacity="0.2" />
        <text x="124" y="26" fontSize="10" textAnchor="middle" fill="#ffd28f" fontFamily="var(--font-pjs), sans-serif">e-sign</text>
      </g>
      <Chip x={40} y={60} main="ALCOA" sub="Record principles held" />
    </Shell>
  );
}

/** Telecom — the signal fan: one tower, coverage to every screen. */
export function VisualTelecom() {
  const id = useId();
  return (
    <Shell label="Network coverage — a broadcast tower reaching subscriber devices">
      {/* tower */}
      <path d="M280 330 258 128h44L280 330Z" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M264 176h32M261 208h38M258 240h44M255 272h50" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="280" cy="122" r="6" fill="#f5a524" />
      {/* signal rings */}
      {[54, 92, 130].map((r, i) => (
        <circle
          key={r}
          cx="280" cy="122" r={r}
          fill="none"
          stroke="#f5a524"
          strokeOpacity={0.34 - i * 0.09}
          strokeWidth="1.6"
          strokeDasharray={i === 2 ? "5 9" : undefined}
          className="ind-anim"
          style={{ animation: `indPulse 3.2s ease-out ${i * 0.45}s infinite` }}
        />
      ))}
      <style>{`@keyframes indPulse { 0% { opacity: .18 } 45% { opacity: .7 } 100% { opacity: .18 } }`}</style>
      {/* subscriber screens */}
      {[
        { x: 92, y: 96 }, { x: 452, y: 96 }, { x: 92, y: 252 }, { x: 452, y: 252 },
      ].map((d, i) => (
        <g key={i}>
          <path d={`M280 122 L${d.x + 26} ${d.y + 20}`} stroke="#ffffff" strokeOpacity="0.1" strokeWidth="1.3" strokeDasharray="3 6" />
          <rect x={d.x} y={d.y} width="52" height="40" rx="8" fill="#0b1830" stroke="#ffffff" strokeOpacity="0.2" />
          <rect x={d.x + 10} y={d.y + 10} width="32" height="4" rx="2" fill="#ffffff" fillOpacity="0.25" />
          <rect x={d.x + 10} y={d.y + 20} width="20" height="4" rx="2" fill="#f5a524" fillOpacity="0.7" />
          <circle cx={d.x + 40} cy={d.y + 30} r="2.6" fill="#f5a524" />
        </g>
      ))}
      {/* deflected ticket chip */}
      <g transform="translate(196, 356)">
        <rect width="168" height="36" rx="18" fill="#0b1830" stroke="#ffffff" strokeOpacity="0.14" />
        <text x="84" y="23" fontSize="12" textAnchor="middle" fill="#ffffff" fillOpacity="0.75" fontFamily="var(--font-pjs), sans-serif">Self-service · resolved</text>
      </g>
    </Shell>
  );
}

/** Retail — one ledger: store counter and online shelf in sync. */
export function VisualRetail() {
  const id = useId();
  return (
    <Shell label="Omnichannel ledger — store and online inventory synchronized">
      {/* left: the storefront */}
      <g transform="translate(64, 96)">
        <rect width="170" height="120" rx="12" fill="#0b1830" stroke="#ffffff" strokeOpacity="0.16" />
        <path d="M10 30h150l-8-18H18l-8 18Z" fill="none" stroke="#f5a524" strokeOpacity="0.75" strokeWidth="1.6" strokeLinejoin="round" />
        <rect x="26" y="46" width="52" height="60" rx="6" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1.4" fill="none" />
        <rect x="96" y="46" width="46" height="26" rx="5" fill="#f5a524" fillOpacity="0.16" />
        <rect x="96" y="82" width="46" height="24" rx="5" fill="#ffffff" fillOpacity="0.06" />
        <text x="85" y="140" fontSize="11" textAnchor="middle" fill="#ffffff" fillOpacity="0.5" fontFamily="var(--font-pjs), sans-serif">Store · POS</text>
      </g>
      {/* right: the app */}
      <g transform="translate(326, 84)">
        <rect width="112" height="176" rx="18" fill="#0b1830" stroke="#ffffff" strokeOpacity="0.16" />
        <rect x="12" y="12" width="88" height="10" rx="5" fill="#ffffff" fillOpacity="0.12" />
        <rect x="12" y="32" width="88" height="46" rx="8" fill="#f5a524" fillOpacity="0.16" />
        <rect x="12" y="86" width="40" height="34" rx="6" fill="#ffffff" fillOpacity="0.07" />
        <rect x="60" y="86" width="40" height="34" rx="6" fill="#ffffff" fillOpacity="0.07" />
        <rect x="12" y="128" width="88" height="12" rx="6" fill="#f5a524" fillOpacity="0.55" />
        <rect x="12" y="148" width="60" height="8" rx="4" fill="#ffffff" fillOpacity="0.14" />
        <text x="56" y="200" fontSize="11" textAnchor="middle" fill="#ffffff" fillOpacity="0.5" fontFamily="var(--font-pjs), sans-serif">App · online</text>
      </g>
      {/* the sync spine between them */}
      <g>
        <path d="M234 156h92" stroke="#f5a524" strokeWidth="1.8" strokeDasharray="6 6" strokeLinecap="round" className="ind-anim" style={{ animation: "indDash 1.4s linear infinite" }} />
        <style>{`@keyframes indDash { to { stroke-dashoffset: -24 } }`}</style>
        <circle cx="280" cy="156" r="15" fill="#0b1830" stroke="#f5a524" strokeWidth="1.6" />
        <path d="m274 156 4 4 8-8" stroke="#ffd28f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      {/* shared ledger bar */}
      <g transform="translate(64, 268)">
        <rect width="374" height="46" rx="12" fill="#0b1830" stroke="#ffffff" strokeOpacity="0.14" />
        <text x="16" y="29" fontSize="11.5" fill="#ffffff" fillOpacity="0.55" fontFamily="var(--font-pjs), sans-serif">One stock ledger</text>
        <rect x="150" y="16" width="120" height="14" rx="7" fill="#ffffff" fillOpacity="0.08" />
        <rect x="150" y="16" width="92" height="14" rx="7" fill={`url(#${id}-amber)`} />
        <text x="358" y="29" fontSize="12.5" textAnchor="end" fill="#ffd28f" fontWeight="700" fontFamily="var(--font-pjs), sans-serif">1,284 SKUs</text>
      </g>
      <Chip x={404} y={336} main="0" sub="Oversell incidents" />
    </Shell>
  );
}

/** Software & ITES — the pipeline: commit to production, all green. */
export function VisualSoftwareItes() {
  const id = useId();
  const stages = ["Commit", "Review", "Build", "Deploy"];
  return (
    <Shell label="Delivery pipeline — commits moving through review and build to production">
      {/* pipeline rail */}
      <path d="M84 210h392" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="2" strokeLinecap="round" />
      {/* flowing packets */}
      <g className="ind-anim" style={{ animation: "indDash 1.6s linear infinite" }}>
        <path d="M84 210h392" stroke="#f5a524" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="4 44" strokeLinecap="round" />
        <style>{`@keyframes indDash { to { stroke-dashoffset: -48 } }`}</style>
      </g>
      {stages.map((s, i) => {
        const x = 84 + i * 130;
        const last = i === stages.length - 1;
        return (
          <g key={s}>
            <rect x={x - 46} y="160" width="92" height="100" rx="14" fill="#0b1830" stroke={last ? "#f5a524" : "#ffffff"} strokeOpacity={last ? 0.8 : 0.16} strokeWidth="1.6" />
            {/* stage glyph */}
            <rect x={x - 28} y="182" width="22" height="17" rx="4" fill="none" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.5" />
            <rect x={x - 24} y="186" width="14" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.3" />
            <rect x={x - 24} y="192" width="9" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.3" />
            {/* status */}
            <circle cx={x - 28} cy={216} r="4" fill={last ? "#f5a524" : "#ffffff"} fillOpacity={last ? 1 : 0.35} />
            <rect x={x - 18} y={213} width="30" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.2" />
            <rect x={x - 28} y={230} width={last ? 56 : 42} height="8" rx="4" fill={last ? "#f5a524" : "#ffffff"} fillOpacity={last ? 0.28 : 0.1} />
            <text x={x} y="284" fontSize="11.5" textAnchor="middle" fill="#ffffff" fillOpacity="0.55" fontFamily="var(--font-pjs), sans-serif">{s}</text>
          </g>
        );
      })}
      {/* release tag */}
      <g transform="translate(376, 316)">
        <rect width="148" height="42" rx="11" fill="#0b1830" stroke="#f5a524" strokeOpacity="0.45" />
        <circle cx="24" cy="21" r="4.6" fill="#f5a524" />
        <text x="40" y="26" fontSize="12" fill="#ffffff" fillOpacity="0.8" fontFamily="var(--font-pjs), sans-serif">Release v2.4 — live</text>
      </g>
      <Chip x={40} y={64} main="2×" sub="Release cadence gained" />
    </Shell>
  );
}

/** Startups — the launch arc: prototype to orbit with a milestone. */
export function VisualStartups() {
  const id = useId();
  return (
    <Shell label="Launch trajectory — a startup product climbing from prototype to scale">
      {/* trajectory */}
      <path
        d="M64 356 C 180 352, 300 322, 380 236 S 470 106, 496 84"
        fill="none"
        stroke={`url(#${id}-amber)`}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeDasharray="1 0"
      />
      {/* glow under the path */}
      <path
        d="M64 356 C 180 352, 300 322, 380 236 S 470 106, 496 84"
        fill="none"
        stroke="#f5a524"
        strokeOpacity="0.18"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* milestones */}
      {[
        { x: 64, y: 356, t: "Idea", r: 5 },
        { x: 214, y: 340, t: "Prototype", r: 5 },
        { x: 340, y: 292, t: "Launch", r: 6 },
        { x: 444, y: 152, t: "Traction", r: 6 },
      ].map((m, i) => (
        <g key={i}>
          <circle cx={m.x} cy={m.y} r={m.r} fill="#0b1830" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.6" />
          <text x={m.x} y={m.y + 24} fontSize="10.5" textAnchor="middle" fill="#ffffff" fillOpacity="0.5" fontFamily="var(--font-pjs), sans-serif">{m.t}</text>
        </g>
      ))}
      {/* the ship at the top of the arc */}
      <g transform="translate(496, 84) rotate(-42)" className="ind-anim" style={{ animation: "indFloat 5s ease-in-out infinite" }}>
        <style>{`@keyframes indFloat { 0%,100% { transform: translateY(0) rotate(-42deg) } 50% { transform: translateY(-6px) rotate(-42deg) } }`}</style>
        <path d="M0 -18c8 5.6 12 13.6 12 22.8 0 6.8-2.4 12.8-6.6 17.2h-10.8C-9.6 16.8-12 10.8-12 4.8-12-4.4-8-12.4 0-18Z" fill="#0b1830" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="0" cy="2" r="4.6" fill="none" stroke="#f5a524" strokeWidth="1.5" />
        <path d="M-6 22 -10 32l6.4-2.4M6 22 10 32l-6.4-2.4" fill="none" stroke="#f5a524" strokeOpacity="0.7" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M0 28v10" stroke="#f5a524" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <Chip x={38} y={92} main="6 wks" sub="Prototype to launch" />
    </Shell>
  );
}

/** Registry — slug → scene component (page-shell picks by industry). */
export const INDUSTRY_VISUALS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  edtech: VisualEdtech,
  ecommerce: VisualEcommerce,
  legaltech: VisualLegaltech,
  pharma: VisualPharma,
  telecom: VisualTelecom,
  retail: VisualRetail,
  "software-ites": VisualSoftwareItes,
  startups: VisualStartups,
};
