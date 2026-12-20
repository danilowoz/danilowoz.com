export type Skill = { name: string; description: string };

// "Most used": ponytail is the default on every coding task; there are no usage logs.
export const mostUsed: Skill[] = [
  { name: "ponytail", description: "Lazy senior dev mode: the smallest change that fully solves the task, and a reply a busy human understands in one read." },
  { name: "ponytail-review", description: "Code review in plain English: is it right, safe, tested, fast enough, and is every line needed." },
  { name: "resend-design-skills", description: "Entry point that routes to the right Resend design resource: brand and visual identity." },
];

export const groups: { title: string; skills: Skill[] }[] = [
  {
    title: "Everyday",
    skills: [
      { name: "ponytail", description: "Lazy senior dev mode: the smallest change that fully solves the task." },
      { name: "ponytail-review", description: "Code review in plain English: is it right, safe, tested, fast enough, and is every line needed." },
      { name: "ui-research", description: "Research a UI question by measuring how the best products solve it, then give one recommendation." },
      { name: "first-principles", description: "Solve a stuck problem from checked facts instead of copied answers." },
      { name: "goal", description: "Set a goal and iterate on a coding task until it is met." },
      { name: "design-roast", description: "A candid, kind critique of existing UI: what a first-time person trips on, worst first." },
    ],
  },
  {
    title: "Writing",
    skills: [
      { name: "essay-coach", description: "Coaches an essay toward my own style with questions and hints, never rewrites." },
      { name: "writing-coach", description: "Helps with English drafts in my notes: translations, correctness, synonyms." },
      { name: "publish-research", description: "Drafts and scaffolds a new issue for research.danilowoz.com." },
    ],
  },
  {
    title: "Resend design",
    skills: [
      { name: "resend-design-skills", description: "Routes to Resend's design resources." },
      { name: "resend-brand", description: "Resend's brand and visual identity." },
    ],
  },
  {
    title: "Side projects",
    skills: [
      { name: "coverify-covers", description: "Design Spotify playlist covers with Coverify." },
    ],
  },
];
