import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import { BRAND } from "@/data/portfolio";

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
    },
    {
      "@type": "Person",
      "@id": `${BRAND.url}/#person`,
      name: BRAND.name,
      url: BRAND.url,
      jobTitle: BRAND.roles.join(" · "),
      sameAs: [BRAND.linkedin, BRAND.github],
      worksFor: { "@id": `${BRAND.url}/#business` },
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
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
