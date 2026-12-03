import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { BRAND, SERVICES, TESTIMONIALS } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const KEYWORDS = [
  "AI software engineer",
  "full stack developer",
  "cloud architect",
  "business website development",
  "landing page design",
  "corporate website",
  "school website development",
  "hospital website",
  "restaurant website",
  "ecommerce website development",
  "admin dashboard development",
  "CRM development",
  "ERP software",
  "inventory management system",
  "billing software",
  "HRMS development",
  "custom business software",
  "AI chatbot development",
  "AI automation",
  "mobile app development",
  "Android app development",
  "iOS app development",
  "React Native developer",
  "SaaS development",
  "LMS development",
  "cloud application development",
  "API development",
  "AWS deployment",
  "DevOps engineer",
];

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.url),
  title: {
    default: `${BRAND.name} — ${BRAND.roles.join(" · ")}`,
    template: `%s — ${BRAND.name}`,
  },
  description: BRAND.subtitle,
  keywords: KEYWORDS,
  authors: [{ name: BRAND.name, url: BRAND.url }],
  creator: BRAND.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.roles.join(" · ")}`,
    description: BRAND.subtitle,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — ${BRAND.roles.join(" · ")}`,
    description: BRAND.subtitle,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${BRAND.url}/#website`,
      name: BRAND.name,
      url: BRAND.url,
      description: BRAND.subtitle,
      publisher: { "@id": `${BRAND.url}/#person` },
      inLanguage: "en-US",
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "[data-testid=\"hero-subtitle\"]"],
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${BRAND.url}/#business`,
      name: BRAND.name,
      url: BRAND.url,
      description: BRAND.subtitle,
      areaServed: "Worldwide",
      sameAs: [BRAND.linkedin, BRAND.github],
      knowsAbout: [
        "Business Websites",
        "Landing Pages",
        "Ecommerce Development",
        "Web Applications",
        "CRM Development",
        "ERP Software",
        "HRMS",
        "Billing Systems",
        "Mobile App Development",
        "AI Software Development",
        "AI Chatbots",
        "Cloud Architecture",
        "DevOps",
        "SaaS Development",
        "LMS Development",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Software Development Services",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.name,
            description: s.desc,
          },
        })),
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: BRAND.email,
          url: BRAND.url,
          availableLanguage: "English",
        },
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          url: BRAND.whatsapp,
          availableLanguage: "English",
        },
        {
          "@type": "ContactPoint",
          contactType: "sales",
          url: BRAND.calendly,
          availableLanguage: "English",
        },
      ],
      review: TESTIMONIALS.map((t) => ({
        "@type": "Review",
        author: { "@type": "Person", name: t.name, jobTitle: t.title },
        reviewBody: t.quote,
        reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      })),
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5",
        reviewCount: String(TESTIMONIALS.length),
        bestRating: "5",
      },
    },
    {
      "@type": "Person",
      "@id": `${BRAND.url}/#person`,
      name: BRAND.name,
      url: BRAND.url,
      jobTitle: BRAND.roles.join(" · "),
      description: `${BRAND.name} is a full-stack AI software engineer and cloud architect building business websites, web applications, mobile apps and production-ready AI systems for startups, schools and enterprises worldwide.`,
      image: `${BRAND.url}/opengraph-image`,
      sameAs: [BRAND.linkedin, BRAND.github],
      worksFor: { "@id": `${BRAND.url}/#business` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${BRAND.url}/#profilepage`,
      url: BRAND.url,
      mainEntity: { "@id": `${BRAND.url}/#person` },
      about: { "@id": `${BRAND.url}/#person` },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
