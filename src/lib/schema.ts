import { cases } from "@/content/cases";
import { personId, site, websiteId } from "./site";

// The one description of the person, shared by every page's JSON-LD.
export const person = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  alternateName: [site.fullName, "asjad3"],
  givenName: "Asjad",
  familyName: "Abbas",
  jobTitle: site.jobTitle,
  description: site.description,
  url: site.url,
  image: `${site.url}/og.png`,
  email: `mailto:${site.email}`,
  mainEntityOfPage: `${site.url}/about`,
  worksFor: {
    "@type": "Organization",
    name: site.company.name,
    url: site.company.url,
    parentOrganization: { "@type": "Organization", name: site.company.parent, url: "https://vyro.ai" },
  },
  hasOccupation: [
    {
      "@type": "Occupation",
      name: "Product Manager",
      occupationalCategory: "11-2021.00",
      skills: site.skills.product.join(", "),
    },
    {
      "@type": "Occupation",
      name: "Product Engineer",
      occupationalCategory: "15-1252.00",
      skills: site.skills.engineering.join(", "),
    },
  ],
  knowsAbout: [
    "Product management",
    "Product engineering",
    "AI products",
    "LLM agents",
    "Spreadsheet agents",
    "Model evaluation",
    "Developer tools",
    "Open source",
    ...site.skills.engineering,
  ],
  knowsLanguage: "en",
  sameAs: [site.github, site.linkedin],
  subjectOf: cases.map((c) => ({ "@id": `${site.url}/work/${c.slug}#work` })),
};

export const website = { "@type": "WebSite", "@id": websiteId, url: site.url, name: site.name, inLanguage: "en", publisher: { "@id": personId } };
