/**
 * Pdfing Pro — flagship product (slot 03 of the flagship series) detail data.
 * Single source of truth for the /products/pdfingpro route and its portfolio
 * card on /products.
 *
 * HONESTY RULE (§2.1.3) — every claim below is grounded in the Pdfing Pro
 * codebase and its own published copy (pdfingpro.intactic.net, December 2026):
 *   • "109 PDF tools" — the literal count of tool routes in the product's
 *     app directory (109 folders under app/(tools), counted 2026-12-08; the
 *     product's own landing rounds this to "100+ completely free editing
 *     tools").
 *   • "Your files never leave your device" / "no uploads, zero server
 *     tracking" — the product's own metadata description (app/layout.tsx)
 *     and footer tagline ("Most tools run locally inside your browser, so
 *     your files never leave your device"). The privacy policy's three
 *     processing models (Local / Server / Limited) are carried below
 *     verbatim in substance — including the honest exception (Website to
 *     PDF renders on a server) — never flattened into an absolute claim.
 *   • "10,000+ students & professionals" and the 4.8 rating are the
 *     product's own published landing claims (home page trust strip).
 *   • Feature copy (merge/split/convert/OCR/sign/redact/watermark, batch
 *     workflow, page numbers, Bates numbering, PDF-to-Word/Excel/PowerPoint,
 *     PDF-to-audio) follows the tool routes present in the repo and the
 *     dependency list (pdf-lib, PDF.js, Tesseract.js, ZXing, kokoro-js,
 *     mammoth, docx, xlsx, pptxgenjs).
 *   • Stack facts (Next.js PWA, Electron desktop app, Firebase Auth +
 *     Firestore, Cloudflare Workers + R2 incremental cache) come from the
 *     deployment configuration in the repo (package.json, wrangler.jsonc,
 *     open-next.config.ts, next.config.mjs, electron/).
 *   • Screenshots (home.png, merge.png, ocr.png) are real captures of the
 *     running system at pdfingpro.intactic.net taken 2026-12-08.
 *   • No user counts beyond the product's own published strip, no revenue
 *     or pricing claims.
 */

export const PDFINGPRO_PRODUCT = {
  slug: "pdfingpro",
  index: "03",
  name: "Pdfing Pro",
  tagline: "The privacy-focused PDF suite that runs in your browser.",
  status: "Live — pdfingpro.intactic.net",
  liveUrl: "https://pdfingpro.intactic.net",
  blurb:
    "A privacy-focused suite of 109 free PDF tools — merge, split, convert, compress, OCR, sign and redact, all processed in your browser so your files never leave your device. Designed, engineered and operated end-to-end by Intactic.",
  icon: "app",

  meta: {
    title: "Pdfing Pro — privacy-focused PDF tools",
    description:
      "Pdfing Pro is Intactic's privacy-focused SaaS product: 109 free PDF tools — merge, split, convert, compress, OCR, sign and redact — that run locally in your browser so your files never leave your device. Live at pdfingpro.intactic.net.",
  },

  /* ── HERO — minimal by design (the home flagship recipe: title, one
        line, the wordmark, CTAs) ── */
  hero: {
    breadcrumb: "Pdfing Pro",
    eyebrow: "Flagship product · 03",
    headline: "109 PDF tools,",
    accent: "zero uploads.",
    line: "The privacy-focused PDF suite — merge, split, convert, compress, OCR, sign and redact, all in your browser. No uploads, no server tracking, no account required for the tools. Live at pdfingpro.intactic.net.",
    logo: "/products/pdfingpro/pdfingpro-logo.png",
  },

  stats: [
    { value: "109", label: "Free PDF tools in the suite" },
    { value: "10,000+", label: "Students & professionals trust it" },
    { value: "4.8/5", label: "Rating on the product's own landing" },
  ],

  /* ── FEATURE TOUR — one block per capability group, each with its own
        real capture of the running system ── */
  tourTitle: "The whole toolkit,",
  tourAccent: "one browser tab.",
  tourIntro:
    "Every tool lives one search away, organised into Organize, Convert, Edit and Security. These are real captures of the running system — the same build that serves pdfingpro.intactic.net.",

  featureTour: [
    {
      no: "01",
      title: "The complete PDF workspace",
      body: "Pdfing Pro opens onto the full suite — 109 tools laid out by task, with search that finds the right tool before you finish typing. Merge, split, extract, rotate, organize, crop, resize and batch-process PDFs from one place, with nothing to install first.",
      bullets: [
        "Organize, Convert, Edit and Security tool families with instant search",
        "Batch workflows — queue a whole folder of documents in one pass",
        "Drag-to-reorder merging with page-level control",
      ],
      shot: {
        src: "/products/pdfingpro/home.png",
        alt: "The Pdfing Pro home screen — 100+ free editing tools, privacy-focused badge and tool categories.",
        caption:
          "The suite landing — every tool one click away, no account required.",
      },
    },
    {
      no: "02",
      title: "Convert, extract, repurpose",
      body: "PDFs stop being dead ends. Convert Word, Excel, PowerPoint, HTML, images and more into PDFs — and pull PDFs back out as Word, Excel, PowerPoint, HTML, Markdown or images. Extract embedded text, images and attachments; generate QR codes, page numbers, headers and Bates numbering for production documents.",
      bullets: [
        "Office-grade round trips — docx, xlsx, pptx, HTML, Markdown, images",
        "Extract text, images, attachments and bookmarks intact",
        "Page numbers, stamps, watermarks and Bates numbering",
      ],
      shot: {
        src: "/products/pdfingpro/merge.png",
        alt: "The Merge PDF tool — local processing badge, drop zone and split-by-bookmarks option.",
        caption:
          "Merge PDF with its Local badge — processing happens in the browser.",
      },
    },
    {
      no: "03",
      title: "Read, secure, understand",
      body: "The deep tools run where the documents run: OCR pulls text out of scans entirely in the browser, redaction and sanitisation strip what shouldn't ship, signing and signature verification close the loop, and PDF-to-audio turns any document into spoken audio you can listen to on the commute.",
      bullets: [
        "In-browser OCR — scanned pages become text, files stay local",
        "Redact, sanitise, protect and unlock with full control",
        "PDF to audio — listen to documents via on-device speech",
      ],
      shot: {
        src: "/products/pdfingpro/ocr.png",
        alt: "The OCR PDF tool with its local processing badge.",
        caption: "OCR PDF — text extraction without the file ever leaving the device.",
      },
    },
  ],

  /* ── PRIVACY — the product's honest three-tier processing model,
        carried from its own privacy policy ── */
  privacyTitle: "Privacy is the product,",
  privacyAccent: "not the disclaimer.",
  privacyIntro:
    "Pdfing Pro was built around one architectural decision: documents are processed in the browser, in memory, and cleared when the tab closes. The product's own privacy policy publishes exactly where that rule bends — we carry it here, unchanged.",
  privacyModels: [
    {
      name: "Local",
      body: "The overwhelming majority of tools process your files entirely in your browser. Document content is not uploaded to any server — processing happens in the tab's memory and is cleared when you close it, refresh, or wipe browser data.",
    },
    {
      name: "Server",
      body: "One tool needs a server: Website to PDF renders a public URL you submit, returns the generated file, and retains neither the URL nor the PDF after the request completes — responses ship with no-store caching headers.",
    },
    {
      name: "Limited",
      body: "A few browser-bound tools are documented honestly as limited — PDF/A output without a full archival audit, signature presence checks that aren't a qualified trust service, OCR that produces text rather than an embedded text layer.",
    },
  ],

  /* ── PLATFORM — installable, offline, everywhere ── */
  platformTitle: "Runs where you work,",
  platformAccent: "online or off.",
  platformIntro:
    "The suite installs as a PWA and keeps working when the connection doesn't — and for teams that want a native shell, the same codebase ships as a desktop app. Preferences and task history stay on the device; an account is only ever optional.",
  platformBullets: [
    "Installable PWA — the full suite runs from the dock or home screen",
    "Offline-capable — tools keep working when the internet drops",
    "Electron desktop build from the same codebase",
    "Optional accounts — preferences and task history stay on your device",
    "No advertising or third-party tracking cookies, per its privacy policy",
  ],

  stackTitle: "Under the hood",
  stackAccent: "the honest stack.",
  stackIntro:
    "The stack is chosen for one property: the document work happens on the user's machine, not on ours. Open-source PDF engines run locally in the browser; the server exists to serve the app and the handful of tools that genuinely need one.",
  stackChips: [
    "Next.js · React",
    "PDF.js",
    "pdf-lib",
    "Tesseract.js",
    "ZXing (QR)",
    "Kokoro (on-device TTS)",
    "PWA / service worker",
    "Electron",
    "Firebase Auth & Firestore",
    "Cloudflare Workers + R2",
  ],

  ctaTitle: "Your documents never had to travel.",
  ctaBody:
    "Open the suite and put a file through it — the file stays in your browser while you work. The team that designed, engineered and operates Pdfing Pro is the same in-house team Intactic brings to every engagement.",
  ctaLive: "pdfingpro.intactic.net",
  ctaContact: "Start the conversation",
} as const;

export type PdfingProProductData = typeof PDFINGPRO_PRODUCT;
