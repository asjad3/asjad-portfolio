import { JsonLd } from "@/components/JsonLd";
import { Index } from "@/components/Index";
import { cases } from "@/content/cases";
import { person, website } from "@/lib/schema";
import { personId, site, websiteId } from "@/lib/site";


const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    website,
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profile`,
      url: site.url,
      name: `${site.name}, product manager and product engineer`,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
      dateModified: site.updated,
      inLanguage: "en",
    },
    person,
    {
      "@type": "ItemList",
      name: "Selected work",
      itemListElement: cases.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, url: `${site.url}/work/${c.slug}` })),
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
