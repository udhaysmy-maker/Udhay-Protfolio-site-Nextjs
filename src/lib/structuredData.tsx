import { BRAND } from "@/data/portfolio";

/**
 * Builds CreativeWork + BreadcrumbList JSON-LD for a case study page.
 * Used only for the 6 real, source-verified case studies (not the
 * placeholder/concept entries under /work/[slug]).
 */
export function caseStudyJsonLd({
  name,
  description,
  path,
  image,
  tech,
  datePublished,
}: {
  name: string;
  description: string;
  path: string;
  image: string;
  tech?: string[];
  datePublished?: string;
}) {
  const url = `${BRAND.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}/#case-study`,
        name,
        headline: name,
        description,
        url,
        image: `${BRAND.url}${image}`,
        inLanguage: "en-US",
        author: { "@id": `${BRAND.url}/#person` },
        creator: { "@id": `${BRAND.url}/#person` },
        ...(tech && tech.length ? { keywords: tech.join(", ") } : {}),
        ...(datePublished ? { datePublished } : {}),
        isPartOf: { "@id": `${BRAND.url}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BRAND.url}/` },
          { "@type": "ListItem", position: 2, name: "Work", item: `${BRAND.url}/#work` },
          { "@type": "ListItem", position: 3, name, item: url },
        ],
      },
    ],
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
