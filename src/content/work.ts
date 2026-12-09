export type Item = {
  name: string;
  description: string;
  link?: { label: string; href: string };
};

export const groups: { title: string; items: Item[] }[] = [
  {
    title: "At work",
    items: [
      {
        name: "Imagine Computer skills",
        description: "I grew the skills library to 195 by going through what top users asked for, then added search tags and plan-based limits.",
        link: { label: "Website", href: "https://www.imagine.art/computer" },
      },
      {
        name: "ImagineAcademy",
        description: "Courses whose lessons unlock in order, with the first lesson of each module free to watch, on a self-hosted video player.",
        link: { label: "Website", href: "https://www.imagine.art/academy" },
      },
      {
        name: "Campaign Director",
        description: "An open-source agent that turns a brief into a campaign video. I ran the launch, including ten influencer videos and paid social.",
        link: { label: "GitHub", href: "https://github.com/Vyro-ai/imagine-campaign-director" },
      },
      {
        name: "AI Trip Planner",
        description: "Trip planning in chat, with the itinerary laid out on an interactive 3D map. I owned it end to end.",
      },
      {
        name: "Imagine Echo",
        description: "Taking the Imagine Computer product line into voice. In progress.",
      },
    ],
  },
  {
    title: "Open source",
    items: [
      {
        name: "Turborepo",
        description: "A merged fix to Vercel’s build system so git hashing keeps working for task inputs outside the repository.",
        link: { label: "Pull request", href: "https://github.com/vercel/turborepo/pull/14979" },
      },
      {
        name: "MarkItDown",
        description: "A merged fix to Microsoft’s document converter so pipes and line breaks survive the trip from CSV to Markdown.",
        link: { label: "Pull request", href: "https://github.com/microsoft/markitdown/pull/2266" },
      },
      {
        name: "Handy",
        description: "A merged fix to the open-source dictation app so the microphone stream recovers after the audio capture worker dies.",
        link: { label: "Pull request", href: "https://github.com/cjpais/Handy/pull/1838" },
      },
      {
        name: "LlamaIndex",
        description: "A merged fix correcting the Claude Opus 4.6 context window to 1M tokens.",
        link: { label: "Pull request", href: "https://github.com/run-llama/llama_index/pull/22555" },
      },
      {
        name: "models.dev",
        description: "A merged fix dropping temperature support from Claude models that reject sampling parameters.",
        link: { label: "Pull request", href: "https://github.com/anomalyco/models.dev/pull/3961" },
      },
    ],
  },
  {
    title: "On my own",
    items: [
      {
        name: "Grabpic",
        description: "Upload the photos from an event, then find every one you’re in with a single selfie. Built solo at Vyrothon.",
        link: { label: "GitHub", href: "https://github.com/asjad3/vyro-thon" },
      },
      {
        name: "toolsmith",
        description: "A design for an agent that builds its own API connectors when it needs one, tests them, then uses them.",
        link: { label: "GitHub", href: "https://github.com/asjad3/toolsmith" },
      },
      {
        name: "MCP knowledge store",
        description: "Markdown files as the source of truth with a SQLite full-text index, served over MCP to any agent.",
        link: { label: "GitHub", href: "https://github.com/asjad3/agentic-knowledge" },
      },
    ],
  },
];
