/**
 * Content for the Artistry by Mridhula case study (/work/artistry-by-mridhula-case-study).
 *
 * Fully isolated from every other case study in this portfolio (PB Art Academy's
 * management platform and website are separate, unrelated clients) — do not import
 * from or reference those elsewhere.
 *
 * Every technical claim here is sourced from the client's two source documents:
 * the SEO & Content Management System case study PDF and the Project Technical Brief PDF.
 * Screenshot `src` fields are left unset — drop files into
 * /public/case-studies/artistry-by-mridhula/<file>, then set `src` to make them live.
 */

const IMG_DIR = "/case-studies/artistry-by-mridhula";

export const ARB_BRAND = {
  name: "Artistry by Mridhula",
  domain: "artistrybymridhula.com",
};

export const ARB_HERO = {
  kicker: "Case Study",
  title: "Artistry by Mridhula",
  subtitle: "Premium Bridal Makeup Website, SEO Platform & Content Management System",
  badges: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Tailwind CSS", "Vercel"],
  meta: [
    { label: "Role", value: "Full Stack Developer" },
    { label: "Project Type", value: "Client Project" },
    { label: "Domain", value: "artistrybymridhula.com" },
    { label: "Modules", value: "7 feature modules" },
  ],
  shot: {
    src: `${IMG_DIR}/hero.png` as string | undefined,
    file: `${IMG_DIR}/hero.png`,
    alt: "Artistry by Mridhula homepage hero — Professional Bridal Makeup Artist in Chennai",
    caption: "Homepage — hero section",
  },
};

export const ARB_CHALLENGE = {
  kicker: "The Challenge",
  heading: "A talented artist, discovered only through Instagram.",
  paragraphs: [
    "Before this build, Artistry by Mridhula had no website at all — just an Instagram page to showcase her work, and no structured way to capture leads beyond a phone number or a DM.",
    "With nothing to be found on Google, every enquiry depended on someone already knowing to look her up on Instagram. There was no SEO presence, no blog, and no way to rank against other bridal makeup artists in Chennai.",
    "The brief was to build a real website from the ground up: a premium public-facing site that could actually rank in search, plus a private admin console that let the owner publish content and manage leads herself, without touching code.",
  ],
  before: [
    { icon: "Instagram", label: "Instagram-only presence", desc: "No standalone website — just a social media page" },
    { icon: "SearchX", label: "No SEO", desc: "No metadata, structured data or sitemap strategy" },
    { icon: "Newspaper", label: "No blog", desc: "No organic-traffic content engine" },
    { icon: "LayoutDashboard", label: "No CMS", desc: "Nothing to manage content through" },
    { icon: "Images", label: "No dedicated gallery", desc: "Portfolio work lived only in Instagram posts" },
    { icon: "ShoppingBag", label: "No product management", desc: "No way to list recommended products" },
    { icon: "CalendarX2", label: "No booking management", desc: "Leads arrived with no structured follow-up" },
    { icon: "Phone", label: "Phone/DM-only contact", desc: "No structured enquiry or booking form" },
  ],
};

export const ARB_OBJECTIVES = [
  { icon: "Sparkles", title: "Beautiful Premium Website", desc: "A public site that reflects the quality of the artistry itself." },
  { icon: "TrendingUp", title: "Generate Organic Traffic", desc: "An SEO-first build designed to win search, not just look good." },
  { icon: "PenLine", title: "Easy Content Updates", desc: "The owner publishes changes herself — no developer, no redeploy." },
  { icon: "Images", title: "Showcase Portfolio", desc: "A categorised gallery that grows with every new shoot." },
  { icon: "CalendarCheck", title: "Accept Bookings", desc: "A structured booking flow that captures real lead detail." },
  { icon: "Search", title: "Improve Google Rankings", desc: "Structured data and technical SEO built in from day one." },
  { icon: "MousePointerClick", title: "Improve Conversion", desc: "Clear paths from browsing to booking on every page." },
  { icon: "LayoutDashboard", title: "Admin Dashboard", desc: "One console to manage every piece of public content." },
  { icon: "Gauge", title: "Fast Performance", desc: "Server-first rendering with no client-side fetch waterfalls." },
  { icon: "Layers", title: "SEO-First Architecture", desc: "Metadata, structured data and rendering strategy designed together, not bolted on." },
];

export const ARB_SOLUTION_SHOT = {
  src: `${IMG_DIR}/hero.png` as string | undefined,
  file: `${IMG_DIR}/hero.png`,
  alt: "Artistry by Mridhula homepage",
  caption: "The homepage every module below feeds into",
};

export const ARB_SOLUTION_PILLARS = [
  { icon: "Globe", title: "Website", desc: "A premium, responsive public site across Home, About, Services, Gallery, Blog, Products, Contact and Book." },
  { icon: "LayoutDashboard", title: "CMS", desc: "A private admin console covering blogs, gallery, products, bookings, messages and settings." },
  { icon: "Search", title: "SEO", desc: "21 SEO mechanisms across metadata, structured data, semantics and rendering strategy." },
  { icon: "CalendarCheck", title: "Booking System", desc: "A structured booking form with event type, date and venue, backed by an instant Telegram alert." },
  { icon: "Newspaper", title: "Blog", desc: "A custom block-based content renderer — headings, lists, tables, callouts, FAQ blocks — with no MDX dependency." },
  { icon: "Images", title: "Gallery", desc: "Drag-and-drop upload, a 12-category taxonomy, and automatic homepage sync of the latest work." },
  { icon: "ShoppingBag", title: "Affiliate Products", desc: "A simple, filterable recommendations page for makeup products the owner actually uses." },
  { icon: "Gauge", title: "Performance", desc: "Server Components, targeted ISR and a sharp-powered image pipeline for a fast, light site." },
  { icon: "Smartphone", title: "Responsive UI", desc: "Every section — hero to footer — designed mobile-first." },
];

/**
 * Public website screenshots. Every entry gets its own title, description and
 * business value per the brief.
 */
export const ARB_WEBSITE_SHOWCASE = [
  {
    file: `${IMG_DIR}/hero.png`, src: `${IMG_DIR}/hero.png` as string | undefined,
    alt: "Homepage hero — Professional Bridal Makeup Artist in Chennai",
    title: "Homepage Hero",
    desc: "A clear positioning statement — \"Professional Bridal Makeup Artist in Chennai\" — paired with a real portrait, immediate CTAs and a Google rating badge.",
    value: "Tells a visitor exactly who this is and what to do next within the first second on the page.",
  },
  {
    file: `${IMG_DIR}/services-preview.png`, src: `${IMG_DIR}/services-preview.png` as string | undefined,
    alt: "Homepage services preview cards",
    title: "Services Preview",
    desc: "Six service cards — Bridal, Reception, Engagement, Hairstyling, Saree Draping, Photoshoot Makeup — each with a one-line description.",
    value: "Lets a visitor self-identify their occasion in seconds, with a direct link to the full Services page.",
  },
  {
    file: `${IMG_DIR}/recent-looks.png`, src: `${IMG_DIR}/recent-looks.png` as string | undefined,
    alt: "Recent Looks portfolio grid on the homepage",
    title: "Recent Looks",
    desc: "A homepage portfolio strip pulling in real client photos — the six most recent gallery uploads, synced automatically.",
    value: "Fresh proof of work on the homepage with zero manual maintenance once a photo is uploaded in admin.",
  },
  {
    file: `${IMG_DIR}/testimonials-home.png`, src: `${IMG_DIR}/testimonials-home.png` as string | undefined,
    alt: "What My Brides Say testimonial cards",
    title: "Testimonials",
    desc: "Three five-star client quotes with names and occasions, presented as clean editorial cards.",
    value: "Social proof placed directly in the homepage scroll, right where a visitor is deciding whether to enquire.",
  },
  {
    file: `${IMG_DIR}/faq.png`, src: `${IMG_DIR}/faq.png` as string | undefined,
    alt: "Frequently Asked Questions accordion page",
    title: "FAQ",
    desc: "A ten-question accordion covering booking lead time, trials, brands used, timing, travel, and cancellation policy.",
    value: "Answers the objections that would otherwise become repetitive phone calls, and doubles as FAQ-schema content for search.",
  },
  {
    file: `${IMG_DIR}/instagram-cta.png`, src: `${IMG_DIR}/instagram-cta.png` as string | undefined,
    alt: "Follow the Journey Instagram grid and CTA",
    title: "Instagram + CTA",
    desc: "A six-photo Instagram preview grid linking to @artistry_by_mridhula, followed by a \"Let's Create Your Dream Look\" call-to-action.",
    value: "Cross-promotes the Instagram following while giving a second, lower-pressure conversion moment before the footer.",
  },
  {
    file: `${IMG_DIR}/cta-footer.png`, src: `${IMG_DIR}/cta-footer.png` as string | undefined,
    alt: "Closing CTA and site footer",
    title: "Closing CTA + Footer",
    desc: "A final \"Book on WhatsApp\" / \"Send Enquiry\" pairing, followed by a footer with site navigation and direct contact details.",
    value: "Two distinct conversion paths — instant WhatsApp or a tracked enquiry form — so no visitor is forced into a channel they don't want.",
  },
  {
    file: `${IMG_DIR}/about.png`, src: `${IMG_DIR}/about.png` as string | undefined,
    alt: "About page — The artist behind Artistry by Mridhula",
    title: "About",
    desc: "Viji's personal story — how she started at sixteen, her philosophy, and stat tiles (5+ years, 150+ brides, 100+ weddings, 30+ editorial shoots).",
    value: "Turns an anonymous service into a trusted relationship before a bride ever gets on a call.",
  },
  {
    file: `${IMG_DIR}/philosophy.png`, src: `${IMG_DIR}/philosophy.png` as string | undefined,
    alt: "Makeup that moves with you philosophy section",
    title: "Philosophy",
    desc: "A quote-led section on staying power through a 12-hour wedding day, and makeup that enhances rather than transforms.",
    value: "Differentiates on craft philosophy, not just service listings — the kind of detail that builds trust with a discerning bride.",
  },
  {
    file: `${IMG_DIR}/why-choose-me.png`, src: `${IMG_DIR}/why-choose-me.png` as string | undefined,
    alt: "The Artistry by Mridhula difference section",
    title: "Why Choose Me",
    desc: "Four differentiators — certified training, premium products (MAC, PAC, Estée Lauder, NARS), a personal approach, and on-location service.",
    value: "Directly answers \"why her, not someone else\" right before the page's own booking CTA.",
  },
  {
    file: `${IMG_DIR}/services-detail.png`, src: `${IMG_DIR}/services-detail.png` as string | undefined,
    alt: "Services page with detailed Bridal and Reception Makeup cards",
    title: "Services (Detail)",
    desc: "Full service cards for Bridal and Reception Makeup, each with what's included and a numbered process — consultation through touch-ups.",
    value: "Sets clear expectations up front, reducing back-and-forth before a booking is confirmed.",
  },
  {
    file: `${IMG_DIR}/gallery-public.png`, src: `${IMG_DIR}/gallery-public.png` as string | undefined,
    alt: "Public gallery page with category filters",
    title: "Gallery",
    desc: "A filterable portfolio — Wedding, Engagement, Reception, Party, Hairstyle, Saree Draping, Photoshoot and more — with live counts per category.",
    value: "Lets a bride browse specifically for her own occasion type instead of scrolling everything.",
  },
  {
    file: `${IMG_DIR}/blog-public.png`, src: `${IMG_DIR}/blog-public.png` as string | undefined,
    alt: "Beauty Tips and Guides blog listing page",
    title: "Blog",
    desc: "A blog index — \"Beauty Tips & Guides\" — with cover images, publish dates and excerpts for posts like bridal skincare timelines and makeup mistakes to avoid.",
    value: "The primary organic-traffic engine — long-form, search-intent content that simply didn't exist before this site.",
  },
  {
    file: `${IMG_DIR}/products-public.png`, src: `${IMG_DIR}/products-public.png` as string | undefined,
    alt: "Viji's Recommendations affiliate products page",
    title: "Products",
    desc: "A curated \"Viji's Recommendations\" page — real products she uses and trusts, each with a description and a Shop Now affiliate link.",
    value: "A monetisable page maintained in minutes, with no inventory or payment system to run.",
  },
  {
    file: `${IMG_DIR}/contact-public.png`, src: `${IMG_DIR}/contact-public.png` as string | undefined,
    alt: "Contact page with details and enquiry form",
    title: "Contact",
    desc: "Phone/WhatsApp, email and location, a WhatsApp shortcut, an Instagram link, a peak-season booking note, and a structured enquiry form.",
    value: "Every contact channel a bride could want on one page, with a nudge to book early during peak wedding season.",
  },
  {
    file: `${IMG_DIR}/booking-public.png`, src: `${IMG_DIR}/booking-public.png` as string | undefined,
    alt: "Book Your Look booking request form",
    title: "Book Your Look",
    desc: "A dedicated booking form — name, phone/WhatsApp, event date, event type, venue and notes — with a 24-hour confirmation promise.",
    value: "Captures the exact detail needed to quote and confirm a booking in one submission, instead of a back-and-forth over WhatsApp.",
  },
];

/**
 * Admin panel screenshots. Every entry gets purpose, features and business value.
 */
export const ARB_ADMIN_SHOWCASE = [
  {
    file: `${IMG_DIR}/admin-dashboard.png`, src: `${IMG_DIR}/admin-dashboard.png` as string | undefined,
    alt: "Admin dashboard with live content counts",
    title: "Dashboard",
    purpose: "The landing screen after login — a live status view of the whole business.",
    features: ["Live counts across blogs, gallery, products and bookings", "8 enquiries tracked at a glance", "Quick-create shortcuts for new posts, images and products"],
    value: "The owner sees the state of her whole content operation in one glance, with zero clicks to start the next task.",
  },
  {
    file: `${IMG_DIR}/admin-blog-editor.png`, src: `${IMG_DIR}/admin-blog-editor.png` as string | undefined,
    alt: "New blog post editor with write/preview/split modes",
    title: "Blog Editor",
    purpose: "Publishing long-form content without a heavyweight CMS or MDX dependency.",
    features: ["Write / Preview / Split view modes", "Custom toolbar — headings, lists, quotes, tables, tips, notes, FAQ blocks", "Auto-slugify, excerpt, publish date and cover image upload", "Live word count and reading-time estimate"],
    value: "Publishes SEO-ready long-form content — the primary organic-traffic lever — without hiring a developer per post.",
  },
  {
    file: `${IMG_DIR}/admin-gallery.png`, src: `${IMG_DIR}/admin-gallery.png` as string | undefined,
    alt: "Gallery admin with upload form and image grid of 106 photos",
    title: "Gallery",
    purpose: "Publishing new portfolio work anywhere beyond an Instagram post.",
    features: ["Drag-and-drop upload with title/alt text and category", "12-category taxonomy", "106 images already managed live", "Delete removes the image and its generated variants"],
    value: "New work goes from phone camera to live portfolio — and the homepage — in under a minute, with zero image-editing skill required.",
  },
  {
    file: `${IMG_DIR}/admin-products.png`, src: `${IMG_DIR}/admin-products.png` as string | undefined,
    alt: "Add Product form for affiliate recommendations",
    title: "Products",
    purpose: "Curating an affiliate storefront without a full e-commerce stack.",
    features: ["Product name, category, description", "Affiliate URL field, validated as a real link", "Optional product image upload"],
    value: "A monetisable recommendations page maintained in minutes, with no inventory or payment system to run.",
  },
  {
    file: `${IMG_DIR}/admin-bookings.png`, src: `${IMG_DIR}/admin-bookings.png` as string | undefined,
    alt: "Bookings list with status workflow actions",
    title: "Bookings",
    purpose: "Triaging structured leads from the booking form without a separate CRM.",
    features: ["Search by name or phone, filter by status", "Event type, date and venue shown per booking", "4-stage status workflow — Pending, Confirmed, Completed, Cancelled"],
    value: "Every booking lead is tracked from first contact to confirmed job in one place, backed by an instant Telegram alert on arrival.",
  },
  {
    file: `${IMG_DIR}/admin-messages.png`, src: `${IMG_DIR}/admin-messages.png` as string | undefined,
    alt: "Enquiries inbox with search",
    title: "Messages",
    purpose: "A simple inbox for general enquiries that aren't full booking requests.",
    features: ["Search by name, email or phone", "Service and event date shown per enquiry", "One-click delete"],
    value: "General questions get triaged separately from firm bookings, so nothing falls through the cracks.",
  },
  {
    file: `${IMG_DIR}/admin-settings.png`, src: `${IMG_DIR}/admin-settings.png` as string | undefined,
    alt: "Settings page for business details",
    title: "Settings",
    purpose: "Business details that change occasionally shouldn't require a code change.",
    features: ["Business name, owner name, phone, WhatsApp", "Email and address", "Instagram, Facebook and YouTube URLs"],
    value: "One place to update contact details site-wide instead of hunting through component files — it feeds the footer, floating actions and structured data everywhere at once.",
  },
];

/**
 * SEO Engineering — 21 mechanisms, transcribed from the client's SEO documentation,
 * grouped exactly as the source document groups them.
 */
export const ARB_SEO_GROUPS = [
  {
    id: "discovery",
    title: "Discovery & Metadata",
    items: [
      { icon: "Link2", title: "Metadata API + metadataBase", desc: "One absolute base URL for every relative OG/canonical link, set once in the root layout.", impact: "Correct absolute URLs in every share preview — no domain hard-coded across pages." },
      { icon: "FileText", title: "Dynamic Metadata Generation", desc: "generateMetadata() derives each blog post's title, excerpt and OG image from live content.", impact: "Every new post is search- and share-ready the moment it's published — zero manual SEO entry." },
      { icon: "Share2", title: "Open Graph Tags", desc: "Per-page openGraph blocks — title, description, url, images — with type: \"article\" on blog posts.", impact: "Booking links shared on WhatsApp render as branded cards, not bare URLs." },
      { icon: "Twitter", title: "Twitter Card Tags", desc: "summary_large_image cards on the root layout and every blog post.", impact: "Consistent branded preview across platforms, not just Open Graph consumers." },
      { icon: "Link", title: "Canonical URLs", desc: "alternates.canonical declared on every static and dynamic page.", impact: "Search engines consolidate ranking signal onto one URL per page." },
      { icon: "ShieldOff", title: "Dynamic robots.txt", desc: "MetadataRoute.Robots disallows /admin/, /login and /api/, and links the sitemap.", impact: "Admin UI and API responses never leak into Google results." },
      { icon: "Map", title: "Blog-Aware Sitemap", desc: "MetadataRoute.Sitemap combines 8 static routes with every published blog slug, live from Supabase — revalidated hourly.", impact: "New blog posts get discovered by crawlers within the hour, with no manual sitemap edits." },
      { icon: "BadgeCheck", title: "Search Console Verification", desc: "A verification meta tag proves domain ownership to Google.", impact: "Enables indexing reports, coverage errors and performance data in Search Console." },
    ],
  },
  {
    id: "structured-data",
    title: "Structured Data — 7 JSON-LD Schemas",
    items: [
      { icon: "Store", title: "LocalBusiness + BeautySalon", desc: "One @graph node in the root layout — name, phone, email, address, geo-coordinates, hours, price range, social profiles.", impact: "Eligible for Google's local business panel and Maps-linked rich results." },
      { icon: "GitBranch", title: "BreadcrumbList", desc: "A reusable component rendered on every page — Home / Section / (Post title on blog).", impact: "Breadcrumb trail renders directly under the result snippet, improving click-through." },
      { icon: "ListChecks", title: "Service (×9, @graph)", desc: "One Service node per offering — Bridal, Reception, Engagement, Party, Groom, Bridesmaid, Hairstyling, Saree Draping, Photoshoot.", impact: "Improves relevance for service-intent queries like \"bridal makeup Chennai\"." },
      { icon: "Newspaper", title: "BlogPosting / Article", desc: "Headline, image, datePublished/dateModified, word count, Person author, Organization publisher.", impact: "Eligible for \"Top stories\"-style placements and author attribution in search." },
      { icon: "HelpCircle", title: "FAQPage (×2 instances)", desc: "A static 10-question set on the homepage, plus a second instance on every blog post with inline-authored FAQs.", impact: "Can occupy multiple expandable answer slots directly in the SERP, increasing result real estate." },
      { icon: "FolderOpen", title: "CollectionPage", desc: "A name + description node marking the products page as a curated listing.", impact: "Signals a browsable collection rather than a single product to crawlers." },
      { icon: "CalendarPlus", title: "ReserveAction", desc: "A schema.org ReserveAction/EntryPoint targeting /book for desktop and mobile web.", impact: "Positions the site for booking-intent rich results as support broadens." },
    ],
  },
  {
    id: "rendering",
    title: "Content, Semantics & Rendering",
    items: [
      { icon: "ImageIcon", title: "Image SEO / Alt Text", desc: "Every content image carries descriptive, keyword-relevant alt text — gallery items reuse the title field.", impact: "A secondary discovery channel through Google Images for portfolio work." },
      { icon: "Heading", title: "Semantic HTML & Heading Hierarchy", desc: "One <h1> per page via a shared PageHero, <article> around blog posts, <nav aria-label> for pagination, skip-to-content link.", impact: "A clean outline for crawlers and screen readers alike — accessibility and SEO share the same fix." },
      { icon: "Link2", title: "Clean URL Structure", desc: "Flat static segments (/services, /gallery, /blog/[slug]); slugs are validated, not generated from IDs.", impact: "URLs like /blog/bridal-makeup-tips-chennai instead of /blog/48fa2..." },
      { icon: "Zap", title: "Static Generation + ISR", desc: "generateStaticParams() pre-renders every blog slug at build; each route sets its own revalidate window (1800–3600s).", impact: "Pages serve from cache but self-refresh within the hour as content changes — no redeploy needed." },
      { icon: "Type", title: "Font Optimization", desc: "next/font/google self-hosts Cormorant Garamond + Karla at build time with display: swap.", impact: "No third-party request to Google Fonts at runtime — better Core Web Vitals (LCP/CLS)." },
      { icon: "Layers", title: "Image Optimization Pipeline", desc: "next/image with a scoped Supabase allowlist, layered on sharp-generated WebP + JPEG + thumbnail variants.", impact: "Faster gallery and blog loads without any manual image resizing by the site owner." },
      { icon: "Share2", title: "Social Sharing", desc: "One-click share to WhatsApp, Facebook, Pinterest and X, plus copy-link, on every blog post.", impact: "Turns readers into a secondary distribution channel for content marketing." },
    ],
  },
];

/**
 * Content Management Workflow — the real data flow from visitor to published update,
 * verified against the Server Action / Route Handler code paths in the technical brief.
 */
export const ARB_WORKFLOW = [
  { icon: "User", title: "Visitor", desc: "A prospective bride browses the site and fills the booking or enquiry form." },
  { icon: "CalendarCheck", title: "Booking Form", desc: "The form is validated and rate-limited (2/hr by phone) before it's accepted." },
  { icon: "Database", title: "Supabase", desc: "The submission is inserted into Postgres, protected by Row Level Security." },
  { icon: "Send", title: "Telegram Notification", desc: "The Telegram Bot API pushes an instant, formatted alert to the owner's phone." },
  { icon: "LayoutDashboard", title: "Admin Dashboard", desc: "The lead appears in Bookings or Messages, ready to search, filter and action." },
  { icon: "User", title: "Owner", desc: "The owner reviews the lead and progresses its status — Pending → Confirmed." },
  { icon: "Globe", title: "Website Updated", desc: "Any related content change goes live instantly via revalidatePath() — no rebuild, no redeploy." },
];

/**
 * Technical Architecture — grounded in the Architecture and Security sections
 * of the Project Technical Brief.
 */
export const ARB_ARCHITECTURE = [
  { icon: "Layout", title: "Frontend", desc: "Next.js 16 App Router — Server Components, Server Actions and Route Handlers in one deployable, no separate backend service." },
  { icon: "Server", title: "Backend", desc: "Route Handlers and Server Actions run as Vercel serverless functions — no standalone backend framework." },
  { icon: "KeyRound", title: "Authentication", desc: "Supabase Auth (email + password) via /login, with HttpOnly SSR-managed session cookies." },
  { icon: "Database", title: "Database", desc: "PostgreSQL via Supabase — 7 flat tables, no ORM, no foreign keys, schema managed via hand-written SQL." },
  { icon: "HardDrive", title: "Storage", desc: "Two public Supabase Storage buckets — gallery and blog-images — server-side uploads only." },
  { icon: "Rocket", title: "Deployment", desc: "Vercel Git integration — build on push, no separate CI workflow or admin subdomain." },
  { icon: "Bell", title: "Notifications", desc: "Telegram Bot API pushes instant alerts on every booking and enquiry — no email or SMS provider." },
  { icon: "Timer", title: "Caching", desc: "Next.js Data Cache with targeted revalidatePath() on every admin write; React cache() memoises settings per request." },
  { icon: "Gauge", title: "Performance", desc: "Server-first rendering with no client-side fetch waterfalls on public pages; route-level code splitting is automatic." },
  { icon: "ShieldCheck", title: "Security", desc: "Two-layer auth guard (route proxy + per-action requireAdmin()), on top of Postgres Row Level Security." },
  { icon: "ImagePlus", title: "Image Processing", desc: "sharp resizes, recompresses and reformats every upload into JPEG + WebP, full-size + thumbnail, at upload time." },
  { icon: "Network", title: "API Architecture", desc: "REST-ish Route Handlers for public forms and uploads; authenticated admin mutations use Server Actions instead of a shared API layer." },
  { icon: "Terminal", title: "Server Actions", desc: "6 Server Action files power all admin CRUD — each opens with requireAdmin() and ends with revalidatePath()." },
  { icon: "Route", title: "Route Handlers", desc: "9 API route handlers cover public forms, admin uploads, auth and a Telegram diagnostic endpoint." },
  { icon: "Lock", title: "Admin Authentication", desc: "A single privileged owner account — no tiers or granular permissions — re-verified on every privileged request." },
  { icon: "ShieldCheck", title: "Row Level Security", desc: "Enabled on all 7 tables — public read-only or insert-only policies, with a service-role bypass reserved for the trusted server client." },
];

export const ARB_TECH_STACK = {
  frontend: [
    { name: "Next.js", meta: "v16.2.7", desc: "App Router — Server Components, Server Actions, file-based routing, route handlers." },
    { name: "React / React DOM", meta: "v19.2.4", desc: "Core UI library, function components with hooks throughout." },
    { name: "TypeScript", meta: "^5", desc: "Static typing across app, lib and components." },
    { name: "Tailwind CSS", meta: "^4", desc: "Utility-first styling via @tailwindcss/postcss with a custom OKLCH design-token theme." },
    { name: "lucide-react", meta: "v1.17.0", desc: "The icon set used across admin and public UI." },
    { name: "next/font (Google)", meta: "Self-hosted", desc: "Cormorant Garamond (serif display) + Karla (sans body), no runtime font requests." },
  ],
  backend: [
    { name: "Supabase JS SDK", meta: "^2.107.0", desc: "Database, Auth and Storage client SDK — Postgres, Auth and Storage as one backend-as-a-service." },
    { name: "@supabase/ssr", meta: "^0.10.3", desc: "Cookie-based Supabase session client for App Router server/browser contexts." },
    { name: "sharp", meta: "v0.35.1", desc: "Server-side image pipeline — resize, recompress, JPEG/WebP conversion at upload time." },
    { name: "PostgreSQL", meta: "via Supabase", desc: "7 tables, no ORM or migration tool — hand-written SQL applied directly." },
    { name: "Telegram Bot API", meta: "lib/telegram.ts", desc: "Instant booking and enquiry alerts — no email or SMS provider integrated." },
    { name: "Vercel", meta: "Hosting", desc: "Serverless function hosting, build pipeline and next/image optimisation." },
  ],
};

export const ARB_FEATURES = [
  { icon: "LayoutDashboard", title: "Custom CMS", desc: "A self-serve admin console spanning blogs, gallery, products, bookings and enquiries." },
  { icon: "CalendarCheck", title: "Booking System", desc: "A structured request form with a 4-stage status workflow and instant Telegram alerts." },
  { icon: "Newspaper", title: "Blog Engine", desc: "A hand-built content renderer with headings, tables, callouts and inline FAQ blocks — no MDX." },
  { icon: "Search", title: "SEO Engineering", desc: "21 mechanisms across metadata, 7 JSON-LD schemas, and rendering strategy." },
  { icon: "Images", title: "Gallery Management", desc: "Drag-and-drop upload, 12-category taxonomy, automatic homepage sync." },
  { icon: "ShoppingBag", title: "Product Management", desc: "Affiliate product CRUD with URL validation and a filterable public grid." },
  { icon: "Bell", title: "Telegram Alerts", desc: "Sub-minute lead awareness on every booking and enquiry, with no vendor cost." },
  { icon: "BarChart3", title: "Analytics, Opt-In", desc: "Google Analytics 4 and Meta Pixel components render only when their env vars are set." },
  { icon: "ImagePlus", title: "Image Optimization", desc: "Dual-format, dual-resolution pipeline — JPEG + WebP, full-size + thumbnail." },
  { icon: "Smartphone", title: "Responsive Design", desc: "Every page, admin included, built mobile-first with a slide-in admin sidebar." },
  { icon: "Gauge", title: "Performance", desc: "Server Components, targeted ISR, and zero client-side fetch waterfalls." },
  { icon: "LayoutDashboard", title: "Admin Dashboard", desc: "Live counts across 5 content types with one-click quick-create shortcuts." },
];

/**
 * Business Impact — qualitative before/after pairs only, per the brief's own
 * instruction not to invent metrics.
 */
export const ARB_IMPACT = [
  { before: "No website — Instagram was the only public presence", after: "A premium, SEO-ready website with a self-serve CMS the owner publishes through herself" },
  { before: "No SEO strategy at all", after: "21 SEO mechanisms and 7 JSON-LD schemas built into the architecture" },
  { before: "No blog, no organic content engine", after: "A working blog CMS actively publishing SEO-driven content" },
  { before: "No structured way to capture or track leads", after: "Two lead-capture flows, both logged to Postgres and alerted via Telegram" },
  { before: "Portfolio updates required editing files by hand", after: "Drag-and-drop gallery upload with automatic homepage sync" },
  { before: "No way to list recommended products", after: "A live, filterable affiliate product page" },
  { before: "Every content change meant a redeploy", after: "Every admin save goes live instantly via targeted cache revalidation" },
];

export const ARB_PROCESS = [
  { n: "01", title: "Discovery", desc: "Mapping the business's real workflow — services, leads, content habits — before any design work started." },
  { n: "02", title: "Planning", desc: "Scoping the CMS modules and SEO requirements against the site's actual content needs." },
  { n: "03", title: "Design", desc: "A Cherry Blossom design system — an OKLCH token set driving the entire Tailwind theme." },
  { n: "04", title: "Architecture", desc: "Server Components, Server Actions and Supabase laid out as one deployable, no separate backend." },
  { n: "05", title: "Development", desc: "Public site and admin console built module by module — blog, gallery, products, bookings, messages, settings." },
  { n: "06", title: "SEO", desc: "Metadata, 7 structured-data schemas, sitemap and semantic HTML implemented alongside the pages themselves, not after." },
  { n: "07", title: "Testing", desc: "Validation, rate limiting and upload hardening checked against real form submissions." },
  { n: "08", title: "Deployment", desc: "Shipped to Vercel via Git integration — the admin console and public site as one build." },
  { n: "09", title: "Optimization", desc: "Caching windows tuned per route, images passed through the sharp pipeline, fonts self-hosted." },
];

/**
 * Key Achievements — real numbers, transcribed directly from the "Project Statistics"
 * section of the Technical Brief and the SEO document's own counts.
 */
export const ARB_ACHIEVEMENTS = [
  { k: "21", v: "SEO mechanisms" },
  { k: "7", v: "JSON-LD schema types" },
  { k: "7", v: "database tables" },
  { k: "7", v: "feature modules" },
  { k: "9", v: "API route handlers" },
  { k: "6", v: "Server Action files" },
  { k: "24", v: "pages" },
  { k: "40", v: "components" },
  { k: "15", v: "npm dependencies" },
  { k: "2", v: "user roles" },
  { k: "106", v: "gallery images managed live" },
  { k: "4", v: "image variants per upload" },
];

export const ARB_HIGHLIGHTS = [
  { icon: "Layers", title: "Built Entirely on Next.js 16 App Router", desc: "Server Components, Server Actions and Route Handlers as one deployable — no separate backend service." },
  { icon: "Ban", title: "No Third-Party CMS", desc: "A hand-built admin console and content renderer, purpose-fit to this business instead of a generic platform." },
  { icon: "LayoutDashboard", title: "Custom Admin Dashboard", desc: "Live counts, quick-create shortcuts, and full CRUD across every content type." },
  { icon: "Terminal", title: "Server Actions Throughout", desc: "Admin mutations run as Server Actions — requireAdmin() in, revalidatePath() out, on every write." },
  { icon: "HardDrive", title: "Supabase Storage Pipeline", desc: "Two storage buckets feeding a sharp-powered dual-format image pipeline." },
  { icon: "Search", title: "SEO-First Architecture", desc: "Metadata and structured data designed alongside the pages, not retrofitted." },
  { icon: "Gauge", title: "Performance Optimized", desc: "ISR tuned per route, self-hosted fonts, and next/image throughout." },
  { icon: "ImagePlus", title: "Image Processing Pipeline", desc: "Every upload becomes JPEG + WebP, full-size + thumbnail, automatically." },
  { icon: "Sparkles", title: "Modern, Responsive UI", desc: "A cohesive Cherry Blossom design system across 24 pages, public and admin alike." },
];

export const ARB_LESSONS = [
  { icon: "Server", title: "Server Components as the default", desc: "Leaning on Server Components for data-heavy pages removed an entire class of client-side loading states and fetch waterfalls." },
  { icon: "Search", title: "SEO is architecture, not an afterthought", desc: "Structured data and metadata are easiest to get right when they're designed alongside the routes themselves, not bolted on at the end." },
  { icon: "LayoutDashboard", title: "A custom CMS can be the right call", desc: "For a single-owner business with well-defined content types, a purpose-built admin console was simpler to build and use than adapting a generic CMS." },
  { icon: "Gauge", title: "Performance is a pipeline, not a setting", desc: "Real speed came from the image pipeline and caching strategy working together, not any single optimisation." },
  { icon: "ImagePlus", title: "Image optimization pays for itself immediately", desc: "Generating WebP and thumbnail variants at upload time meant the browser never had to fetch a raw camera file, on any page." },
  { icon: "Users", title: "Design for the actual owner, not a persona", desc: "Every admin decision was tested against one real, non-technical user — which kept the CMS honest and simple." },
  { icon: "GitBranch", title: "A clear content workflow beats more features", desc: "The most valuable part of the build wasn't any single feature — it was the straight line from a visitor's booking to a Telegram alert to a status update, with nothing to lose in between." },
];

export const ARB_CLOSING = {
  heading: "Interested in building something similar?",
  paragraphs: [
    "Artistry by Mridhula now runs on a platform built specifically for how the business actually works — publish content in minutes, track every lead automatically, and let the site itself do the work of ranking in search.",
  ],
};
