// Everything on the home page. Keep in step with resume/resume.tex and public/llms*.txt.

export type Row = {
  name: string;
  href?: string;
  note: string;
  meta?: string;
};

/** compact groups put the note on the same line as the name on wide screens */
export type Group = { id: string; label: string; rows: Row[]; compact?: boolean };

export const groups: Group[] = [
  {
    id: "work",
    label: "Work",
    rows: [
      {
        name: "AI Sheets",
        href: "/work/ai-sheets",
        note: "Spreadsheets with formulas, pivots and charts from one prompt. Feature lead, prototype to launch.",
      },
      {
        name: "Imagine Computer skills",
        href: "/work/computer-skills",
        note: "Grew the library from what top users asked for, then added search tags and plan limits.",
      },
      {
        name: "ImagineAcademy",
        href: "/work/academy",
        note: "Courses that unlock in order, with free first lessons and a self-hosted player.",
      },
      {
        name: "Campaign Director",
        href: "/work/campaign-director",
        note: "Open-source agent that turns a brief into a campaign video. Ran the launch.",
      },
      {
        name: "AI Trip Planner",
        href: "/work/trip-planner",
        note: "Trip planning in chat, with the itinerary on a 3D map. Owned end to end.",
      },
      {
        name: "Imagine Echo",
        note: "Taking the Imagine Computer product line into voice.",
      },
    ],
  },
  {
    id: "open-source",
    label: "Open source",
    compact: true,
    rows: [
      {
        name: "vercel/turborepo",
        href: "/work/open-source#turborepo",
        note: "Git hashing for task inputs outside the repo.",
      },
      {
        name: "microsoft/markitdown",
        href: "/work/open-source#markitdown",
        note: "Pipes and line breaks survive CSV tables.",
      },
      {
        name: "cjpais/Handy",
        href: "/work/open-source#handy",
        note: "The mic recovers when its capture worker dies.",
      },
      {
        name: "run-llama/llama_index",
        href: "/work/open-source#llama-index",
        note: "Opus 4.6 context window corrected to 1M.",
      },
      {
        name: "anomalyco/models.dev",
        href: "/work/open-source#models-dev",
        note: "No temperature on models that reject it.",
      },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    rows: [
      {
        name: "Grabpic",
        href: "/work/grabpic",
        note: "Find every event photo you’re in from one selfie. Built solo at Vyrothon.",
      },
      {
        name: "toolsmith",
        href: "/work/toolsmith",
        note: "Design for an agent that builds, tests and uses its own API connectors.",
      },
      {
        name: "MCP knowledge store",
        href: "https://github.com/asjad3/agentic-knowledge",
        note: "Markdown notes with a SQLite full-text index, served over MCP.",
      },
    ],
  },
  {
    id: "experience",
    label: "Experience",
    compact: true,
    rows: [
      { name: "ImagineArt", href: "https://www.imagine.art", note: "Associate product manager", meta: "2026 – now" },
      { name: "LootMart", note: "Product engineer intern", meta: "2026" },
      { name: "WeZero Studios", note: "Full-stack developer intern", meta: "2025" },
    ],
  },
];
