// Everything on the home page. Keep in step with resume/resume.tex and public/llms*.txt.

export type Row = {
  name: string;
  href?: string;
  /** An easter egg the row's name triggers, handled in components/Eggs.tsx. */
  egg?: "sheet" | "keys";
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
        href: "/work/computer-skills",
        note: "Grew the library from what top users asked for, then added search tags and plan limits.",
        meta: "195 skills",
      },
      {
        name: "ImagineAcademy",
        href: "/work/academy",
        note: "Courses that unlock in order, with free first lessons and a self-hosted player.",
        meta: "2026",
      },
      {
        name: "Campaign Director",
        href: "/work/campaign-director",
        note: "Open-source agent that turns a brief into a campaign video. Ran the launch.",
        meta: "May 2026",
      },
      {
        name: "AI Trip Planner",
        href: "/work/trip-planner",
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
        href: "/work/open-source#turborepo",
        note: "Git hashing keeps working for task inputs outside the repository.",
        meta: "+179 −6",
      },
      {
        name: "microsoft/markitdown",
        href: "/work/open-source#markitdown",
        note: "Pipes and line breaks survive CSV-to-Markdown conversion.",
        meta: "+104 −2",
      },
      {
        name: "cjpais/Handy",
        href: "/work/open-source#handy",
        note: "The microphone stream recovers after the capture worker dies.",
        meta: "+85 −14",
      },
      {
        name: "run-llama/llama_index",
        href: "/work/open-source#llama-index",
        note: "Claude Opus 4.6 context window corrected to 1M tokens.",
        meta: "+17 −4",
      },
      {
        name: "anomalyco/models.dev",
        href: "/work/open-source#models-dev",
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
        name: "Grabpic",
        href: "/work/grabpic",
        note: "Find every event photo you’re in from one selfie. Built solo at Vyrothon.",
        meta: "2026",
      },
      {
        name: "toolsmith",
        href: "/work/toolsmith",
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
  {
    id: "eggs",
    label: "Easter eggs",
    rows: [
      { name: "Spreadsheet mode", egg: "sheet", note: "The page as a workbook. Type sheets anywhere, Esc to leave." },
      { name: "Keyboard", egg: "keys", note: "Press ? for the list. J and K walk these rows; arrow keys page through the case studies." },
      { name: "Console", note: "There’s a note in devtools for anyone who looks." },
    ],
  },
];
