export type Skill = { name: string; description: string };

// "Most used": ponytail is the default on every coding task; the rest are
// ranked by how often they have been edited, since there are no usage logs.
export const mostUsed: Skill[] = [
  { name: "ponytail", description: "Lazy senior dev mode: the smallest change that fully solves the task, and a reply a busy human understands in one read." },
  { name: "resend-design-system", description: "The Resend dashboard's components, tokens and patterns, so new UI looks like it was always there." },
  { name: "broadcast-editor-sync", description: "Rules for how the broadcast editor saves drafts, with fewer re-renders and fewer cache invalidations." },
  { name: "design-audit", description: "Checks a UI change against the dashboard's design rules before it ships." },
  { name: "resend-design-skills", description: "Entry point that routes to the right Resend design skill: brand, tokens, components, marketing pages." },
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
      { name: "resend-design-system", description: "Components, tokens and patterns of the Resend dashboard." },
      { name: "resend-design-skills", description: "Routes to brand, tokens, components and marketing page skills." },
      { name: "design-start", description: "How to start a piece of product UI work." },
      { name: "design-audit", description: "Checks a UI change against the dashboard's design rules." },
      { name: "design-review-before-after", description: "Before and after screenshots for every UI change in a PR." },
      { name: "resend-brand", description: "Resend's brand and visual identity." },
      { name: "marketing-pages", description: "Patterns for Resend marketing pages." },
      { name: "resend-voice", description: "Resend's voice and tone for product copy (co-written)." },
      { name: "broadcast-editor-sync", description: "How the broadcast editor saves drafts." },
    ],
  },
  {
    title: "Side projects",
    skills: [
      { name: "coverify-covers", description: "Design Spotify playlist covers with Coverify." },
    ],
  },
];
