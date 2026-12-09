// Everything on the home page. Keep in step with resume/resume.tex and public/llms*.txt.

export type Row = {
  name: string;
  href?: string;
  note: string;
  meta?: string;
};

export type Group = { id: string; label: string; rows: Row[] };

export const groups: Group[] = [
  {
    id: "work",
    label: "Work",
    rows: [
      {
        name: "AI Sheets",
        href: "/work/ai-sheets",
        note: "Spreadsheets with formulas, pivots and charts from one prompt. Feature lead, prototype to launch.",
        meta: "2026",
      },
      {
        name: "Imagine Computer skills",
        href: "https://www.imagine.art/computer",
        note: "Grew the library from what top users asked for, then added search tags and plan limits.",
        meta: "195 skills",
      },
      {
        name: "ImagineAcademy",
        href: "https://www.imagine.art/academy",
        note: "Courses that unlock in order, with free first lessons and a self-hosted player.",
        meta: "2026",
      },
      {
        name: "Campaign Director",
        href: "https://github.com/Vyro-ai/imagine-campaign-director",
        note: "Open-source agent that turns a brief into a campaign video. Ran the launch.",
        meta: "May 2026",
      },
      {
        name: "AI Trip Planner",
        note: "Trip planning in chat, with the itinerary on a 3D map. Owned end to end.",
        meta: "2026",
      },
      {
        name: "Imagine Echo",
        note: "Taking the Imagine Computer product line into voice.",
        meta: "In progress",
      },
    ],
  },
  {
    id: "open-source",
    label: "Open source",
    rows: [
      {
        name: "vercel/turborepo",
        href: "https://github.com/vercel/turborepo/pull/14979",
        note: "Git hashing keeps working for task inputs outside the repository.",
        meta: "+179 −6",
      },
      {
        name: "microsoft/markitdown",
        href: "https://github.com/microsoft/markitdown/pull/2266",
        note: "Pipes and line breaks survive CSV-to-Markdown conversion.",
        meta: "+104 −2",
      },
      {
        name: "cjpais/Handy",
        href: "https://github.com/cjpais/Handy/pull/1838",
        note: "The microphone stream recovers after the capture worker dies.",
        meta: "+85 −14",
      },
      {
        name: "run-llama/llama_index",
        href: "https://github.com/run-llama/llama_index/pull/22555",
        note: "Claude Opus 4.6 context window corrected to 1M tokens.",
        meta: "+17 −4",
      },
      {
        name: "anomalyco/models.dev",
        href: "https://github.com/anomalyco/models.dev/pull/3961",
        note: "Temperature dropped from Claude models that reject sampling parameters.",
        meta: "+2 −10",
      },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    rows: [
      {
        name: "Gallerist",
        href: "/work/gallerist",
        note: "Product Hunt gallery images from seven slide layouts, in the browser.",
        meta: "2026",
      },
      {
        name: "Grabpic",
        href: "https://github.com/asjad3/vyro-thon",
        note: "Find every event photo you’re in from one selfie. Built solo at Vyrothon.",
        meta: "2026",
      },
      {
        name: "toolsmith",
        href: "https://github.com/asjad3/toolsmith",
        note: "Design for an agent that builds, tests and uses its own API connectors.",
        meta: "2026",
      },
      {
        name: "MCP knowledge store",
        href: "https://github.com/asjad3/agentic-knowledge",
        note: "Markdown notes with a SQLite full-text index, served over MCP.",
        meta: "2025",
      },
    ],
  },
  {
    id: "experience",
    label: "Experience",
    rows: [
      { name: "ImagineArt", href: "https://www.imagine.art", note: "Associate product manager", meta: "2026 – now" },
      { name: "LootMart", note: "Product engineer intern", meta: "2026" },
      { name: "WeZero Studios", note: "Full-stack developer intern", meta: "2025" },
    ],
  },
];
