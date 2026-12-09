// Who this site is about. Metadata, JSON-LD, the about page and llms*.txt all read from here, so keep it true.

export const site = {
  url: "https://www.asjad.codes",
  name: "Asjad Abbas",
  fullName: "Hussain Asjad Abbas",
  jobTitle: "Associate Product Manager",
  company: { name: "ImagineArt", url: "https://www.imagine.art", parent: "Vyro.ai" },
  email: "h.asjad.abbas@gmail.com",
  github: "https://github.com/asjad3",
  linkedin: "https://www.linkedin.com/in/hussain-asjad-abbas-5a5a6b353/",
  updated: "2026-12-09",
  resume: "/resume",
  /** The roles he does and is open to. Used in titles, the about page and structured data. */
  roles: ["Product Manager", "Product Engineer"],
  description:
    "Asjad Abbas is a product manager and product engineer at ImagineArt who writes the spec and then helps build it. He took AI Sheets from a weekend prototype to launch, owned the AI Trip Planner, grew the Imagine Computer skills library to 195 skills, and has fixes merged in Turborepo, MarkItDown and LlamaIndex. Open to product engineer and product manager roles.",
  skills: {
    product: [
      "product specs and PRDs",
      "zero-to-one AI features",
      "LLM model evaluation and selection",
      "vendor and build-versus-buy evaluation",
      "pricing and plan limits",
      "launches and influencer marketing",
      "Google Ads",
      "SEO and GEO",
      "learning from user chat logs",
    ],
    engineering: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Python",
      "FastAPI",
      "Rust",
      "PostgreSQL and pgvector",
      "LLM agents",
      "Model Context Protocol (MCP)",
    ],
  },
} as const;

export const personId = `${site.url}/#person`;
export const websiteId = `${site.url}/#website`;
