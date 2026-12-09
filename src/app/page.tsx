import { JsonLd } from "@/components/JsonLd";
import { Index } from "@/components/Index";
import { personId, site, websiteId } from "@/lib/site";

const person = {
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
  worksFor: {
    "@type": "Organization",
    name: site.company.name,
    url: site.company.url,
    parentOrganization: { "@type": "Organization", name: site.company.parent, url: "https://vyro.ai" },
  },
  homeLocation: { "@type": "Place", name: `${site.city}, ${site.country}` },
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "PK" },
  sameAs: [site.github, site.linkedin],
  knowsAbout: ["Product management", "AI products", "Spreadsheet agents", "Coding agents", "Rust", "TypeScript", "Next.js"],
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": websiteId, url: site.url, name: site.name, inLanguage: "en", publisher: { "@id": personId } },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profile`,
      url: site.url,
      name: `${site.name}, Associate Product Manager at ImagineArt`,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
      dateModified: site.updated,
      inLanguage: "en",
    },
    person,
    {
      "@type": "ItemList",
      name: "Selected work",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "AI Sheets", url: `${site.url}/work/ai-sheets` },
        { "@type": "ListItem", position: 2, name: "Gallerist", url: `${site.url}/work/gallerist` },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Index />
      <JsonLd data={structuredData} />
    </>
  );
}
