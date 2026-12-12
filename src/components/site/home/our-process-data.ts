/**
 * Our-process section data (work log 90, audit P7) — extracted verbatim
 * from our-process.tsx for homepage:our-process. Step icons stay in the
 * component (STEP_ICONS, by index); pure JSON-safe here.
 */
export type ProcessStepData = {
  no: string;
  kicker: string;
  statement: string;
  bullets: string[];
};

export type OurProcessSectionData = { steps: ProcessStepData[] };

export const OUR_PROCESS_SECTION_DATA: OurProcessSectionData = {
  steps: [
    {
      no: "Step 1",
      kicker: "AI-Powered Discovery Audit",
      statement: "Zero-risk assessment, tailored roadmap",
      bullets: [
        "Free 60-min strategy session to analyze your tech stack",
        "AI-driven scoping tool estimates time/cost savings",
        "Receive a GDPR/ISO 27001-compliant project blueprint",
      ],
    },
    {
      no: "Step 2",
      kicker: "Hybrid Team Onboarding",
      statement: "Right talent + AI tools from day one",
      bullets: [
        "Match with vetted engineers",
        "AI-augmented sprint planning for 30% faster kickoff",
        "Dedicated PM + automated progress dashboards",
      ],
    },
    {
      no: "Step 3",
      kicker: "Build with AI Guardrails",
      statement: "Code, test, deploy—smarter",
      bullets: [
        "AI pair-programming assistants (70% faster dev)",
        "Self-healing test suites (99.9% reliability)",
        "Real-time compliance checks (ISO 27001 baked in)",
      ],
    },
    {
      no: "Step 4",
      kicker: "Scale with Confidence",
      statement: "Your growth, automated",
      bullets: [
        "AI-optimized cloud deployment",
        "Continuous performance monitoring + predictive scaling",
        "90-day post-launch support with AI-driven analytics",
      ],
    },
  ],
};
