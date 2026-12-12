/**
 * Work-together section data (work log 90, audit P7) — extracted
 * verbatim from work-together.tsx for homepage:work-together.
 */
export type WorkStepData = { n: string; title: string; body: string };

export type WorkTogetherSectionData = { steps: WorkStepData[] };

export const WORK_TOGETHER_SECTION_DATA: WorkTogetherSectionData = {
  steps: [
    {
      n: "01",
      title: "We map what you need",
      body: "Roles, skills, team shape, budget, start date and the way you like to run things — we ask the questions first, so the engagement starts from a picture both of us trust.",
    },
    {
      n: "02",
      title: "We bring the right people",
      body: "We shortlist from the top 1% of our talent pool — or open a targeted hunt when your stack demands it. The final call on who joins your team is always yours.",
    },
    {
      n: "03",
      title: "We set you up for a strong start",
      body: "Onboarding, tooling, access and rituals are ready before day one, so your new developer walks in with the same information, tools and meetings as the rest of your team.",
    },
    {
      n: "04",
      title: "We stay in it for the long run",
      body: "You manage the work directly; we carry the employment, HR and local follow-up behind it — and the team scales up or down whenever the roadmap says so.",
    },
  ],
};
