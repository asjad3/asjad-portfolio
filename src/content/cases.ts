// Every case study, in reading order. The index rows, prev/next links, sitemap and JSON-LD all read from here.

export type Case = {
  slug: string;
  name: string;
  /** One sentence under the title, and the meta description. */
  lede: string;
};

export const cases: Case[] = [
  {
    slug: "ai-sheets",
    name: "AI Sheets",
    lede: "A spreadsheet agent in Chatly that turns one prompt into a working workbook. I built the first prototype over a weekend and led it to launch.",
  },
  {
    slug: "computer-skills",
    name: "Imagine Computer skills",
    lede: "The library of skills the Imagine Computer agent loads for specific jobs. I decide what goes in, how people find it, and what each plan gets.",
  },
  {
    slug: "academy",
    name: "ImagineAcademy",
    lede: "Courses on making fashion and product imagery with ImagineArt. I designed how a course works: what’s free, what unlocks, and how you know where you are.",
  },
  {
    slug: "campaign-director",
    name: "Campaign Director",
    lede: "An open-source repo that has a coding agent plan, generate and cut a campaign video inside ImagineArt. I ran its launch.",
  },
  {
    slug: "trip-planner",
    name: "AI Trip Planner",
    lede: "Trip planning in Chatly. It asks a few questions, finds routes, tickets and hotels, and lays the itinerary out on a 3D map. I owned it end to end.",
  },
  {
    slug: "open-source",
    name: "Open source",
    lede: "Fixes I’ve had merged into developer tools I use. Each started with a bug I could reproduce or a value I could check against its source.",
  },
  {
    slug: "grabpic",
    name: "Grabpic",
    lede: "Upload a selfie, get back every event photo you’re in. I built it solo at Vyrothon, then wrote down what I’d change with more memory.",
  },
  {
    slug: "toolsmith",
    name: "toolsmith",
    lede: "A design for an agent that builds the API connector it’s missing, proves it works, then uses it to finish the task. One recorded run, end to end.",
  },
];

export function getCase(slug: string) {
  const i = cases.findIndex((c) => c.slug === slug);
  if (i < 0) throw new Error(`Unknown case study: ${slug}`);
  // the list wraps, so every page has a previous and a next
  const n = cases.length;
  return { ...cases[i], prev: cases[(i - 1 + n) % n], next: cases[(i + 1) % n] };
}
