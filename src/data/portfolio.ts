export const BRAND = {
  name: "Udhaya Kumar SK",
  short: "UK",
  url: "https://udhayakumarsk.in",
  roles: ["AI Software Engineer", "Full Stack Engineer", "Cloud Architect", "Digital Solutions Partner"],
  tagline: "Building digital products that grow businesses.",
  subtitle:
    "I help startups, businesses, schools and enterprises design and build modern software — business websites, web applications, mobile apps, custom business software, AI applications, cloud solutions and SaaS platforms — end to end, on time.",
  email: "udhayakumarsk.in@gmail.com",
  linkedin: "https://linkedin.com/in/udhayakumarsk",
  github: "https://github.com/udhayakumarsk",
  whatsapp: "https://wa.me/919843273095",
  calendly: "https://calendly.com/udhayakumarsk/intro",
  resume: "#",
  location: "Available Worldwide · Remote-First",
};

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#manifesto" },
  { label: "Contact", href: "#contact" },
];

export const TECH_LOGOS = [
  "Next.js", "React", "NestJS", "Node.js", "TypeScript", "PostgreSQL",
  "Docker", "AWS", "Prisma", "Redis", "GitHub Actions", "Microservices",
  "OpenAI", "LangChain", "Kubernetes", "Render", "Cloudflare", "Kafka", 
  "MongoDB", "MongoDB Atlas", "FastAPI", 
  "Supabase", "Vercel", "Tailwind CSS", "Framer Motion", "Expo", "Flutter",
  "Capacitor", "Sanity", "Terraform", "GraphQL", "REST APIs", "CI/CD",
  ""
];

export const MANIFESTO = [
  {
    n: "01",
    kicker: "Philosophy",
    title: "Ship product, not prototypes.",
    body: "Every line I write is production-first — typed contracts, observability, tests, and a deploy pipeline from day one.",
  },
  {
    n: "02",
    kicker: "Craft",
    title: "Design is the interface of trust.",
    body: "Interfaces that feel considered convert. I obsess over motion, hierarchy, and micro-interactions until they feel inevitable.",
  },
  {
    n: "03",
    kicker: "Scale",
    title: "Architected to grow with you.",
    body: "From a single-location business site to multi-tenant SaaS and event-driven microservices — built on cloud-native infra that scales when you do.",
  },
  {
    n: "04",
    kicker: "AI-native",
    title: "Intelligence is a feature, not a demo.",
    body: "I ship LLM systems that stay evaluated, observable and safe — retrieval, guardrails, tool-use, and cost controls included.",
  },
];

export const PRODUCT_SHOWCASE = [
  {
    id: "showcase-karpi-lms",
    name: "Karpi LMS",
    category: "Enterprise SaaS",
    description:
      "Multi-tenant Learning Management System with authentication, student portal, course management, payments, analytics and cloud deployment.",
    tech: ["Next.js", "NestJS", "PostgreSQL", "AWS", "Docker"],
    status: "Completed",
    icon: "Layers",
    accent: ["#6366f1", "#22d3ee"],
    event: "New student registered",
    image: "/case-studies/karpi/Dashboard-super-admin.png",
    caseStudyUrl: "/work/karpi-case-study",
  },
  {
    id: "showcase-pb-art-academy",
    name: "PB Art Academy",
    category: "Business Management Software",
    description:
      "Business management platform for admissions, student management, payments, attendance and reports.",
    tech: ["Next.js", "NestJS", "PostgreSQL"],
    status: "Completed",
    icon: "Briefcase",
    accent: ["#8b5cf6", "#ec4899"],
    event: "Payment received",
    image: "/case-studies/pb-art-academy/dashboard-kpi-overview.png",
    caseStudyUrl: "/work/pb-art-academy-case-study",
  },
  {
    id: "showcase-pb-art-academy-website",
    name: "PB Art Academy Website",
    category: "Business Website",
    description: "Modern responsive website designed for admissions and lead generation.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    status: "Completed",
    icon: "Globe",
    accent: ["#06b6d4", "#3b82f6"],
    event: "New lead captured",
    image: "/case-studies/pb-art-academy-website/hero-home.png",
    caseStudyUrl: "/work/pb-art-academy-website-case-study",
  },
  {
    id: "showcase-artistry-by-mridhula",
    name: "ArtistryByMridhula.com",
    category: "Portfolio Website",
    description: "Professional business website with blog, gallery, SEO and product showcase.",
    tech: ["Next.js", "TypeScript", "Framer Motion"],
    status: "Completed",
    icon: "Palette",
    accent: ["#f97316", "#ec4899"],
    event: "Analytics updated",
    image: "/case-studies/artistry-by-mridhula/hero.png",
    caseStudyUrl: "/work/artistry-by-mridhula-case-study",
  },
  {
    id: "showcase-mitroo",
    name: "Mitroo",
    category: "Mobile App",
    description: "Cross-platform mobile application.",
    tech: ["React Native", "Expo"],
    status: "Completed",
    icon: "Smartphone",
    accent: ["#10b981", "#22d3ee"],
    event: "Build successful",
    image: "/case-studies/mitroo/dashboard.jpeg",
    caseStudyUrl: "/work/mitroo-case-study",
  },
  {
    id: "showcase-simple-billing",
    name: "Simple Billing",
    category: "Offline-First Android App",
    description: "Ledger balance, enquiry-to-booking funnel and WhatsApp-delivered PDF bills, fully offline.",
    tech: ["Flutter", "Dart", "Hive"],
    status: "Pre-Release",
    icon: "Receipt",
    accent: ["#22c55e", "#0ea5e9"],
    event: "Bill shared via WhatsApp",
    image: "/case-studies/simple-billing/home-dashboard.jpeg",
    caseStudyUrl: "/work/simple-billing-case-study",
  },
  {
    id: "showcase-school-website",
    name: "School Website",
    category: "Education Website",
    description: "Modern school website with CMS and responsive UI.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    status: "Completed",
    icon: "GraduationCap",
    accent: ["#f59e0b", "#f97316"],
    event: "Deployment complete",
  },
  {
    id: "showcase-billing-application",
    name: "Billing Application",
    category: "Business Software",
    description: "Billing and invoice management application.",
    tech: ["Next.js", "NestJS", "PostgreSQL"],
    status: "Completed",
    icon: "Receipt",
    accent: ["#6366f1", "#8b5cf6"],
    event: "Payment received",
  },
  {
    id: "showcase-cloud-monitoring-dashboard",
    name: "Cloud Monitoring Dashboard",
    category: "Cloud Monitoring",
    description: "AWS monitoring dashboard with alerts and analytics.",
    tech: ["AWS", "CloudWatch", "Grafana"],
    status: "Completed",
    icon: "ActivitySquare",
    accent: ["#06b6d4", "#6366f1"],
    event: "Build successful",
  },
];

export const SHOWCASE_TECH_BADGES = [
  { label: "Next.js", icon: "Hexagon" },
  { label: "NestJS", icon: "Server" },
  { label: "AWS", icon: "Cloud" },
  { label: "Docker", icon: "Box" },
  { label: "PostgreSQL", icon: "Database" },
  { label: "React Native", icon: "Smartphone" },
  { label: "TypeScript", icon: "Braces" },
  { label: "AI", icon: "Brain" },
  { label: "Cloud", icon: "CloudCog" },
];

export const WHAT_WE_BUILD = [
  { name: "Business Websites", icon: "Building2", desc: "Corporate, school, hospital, restaurant and portfolio sites that convert visitors into leads." },
  { name: "Landing Pages", icon: "Rocket", desc: "High-conversion, pixel-perfect pages for launches, campaigns and ads." },
  { name: "Ecommerce Stores", icon: "ShoppingCart", desc: "Fast, secure storefronts with payments, inventory and order management." },
  { name: "Mobile Apps", icon: "Smartphone", desc: "Native-feel Android, iOS and cross-platform apps with React Native & Expo." },
  { name: "Business Software", icon: "Layers", desc: "CRM, ERP, HRMS, billing and inventory systems built around your workflow." },
  { name: "AI Applications", icon: "Brain", desc: "AI chatbots, assistants, automations and LLM-powered product features." },
  { name: "LMS Platforms", icon: "GraduationCap", desc: "Cohort-based learning platforms with video, payments, quizzes and analytics." },
  { name: "Enterprise SaaS", icon: "Building", desc: "Multi-tenant, subscription-billed platforms built to outlive the seed round." },
  { name: "Cloud Solutions", icon: "CloudCog", desc: "AWS architecture, migrations, DevOps and monitoring that keep you online." },
];

export const PROJECTS = [
  {
    id: "karpi-lms",
    name: "Karpi LMS",
    tag: "Multi-Tenant SaaS · Education",
    year: "2026",
    caseStudyUrl: "/work/karpi-case-study",
    problem:
      "Coaching institutes wanted to sell and deliver courses online — video, payments, mobile, a multi-tenant admin system — but building any of that from scratch is out of reach for a business whose job is teaching, and generic global LMS platforms aren't built for Razorpay/UPI payments and WhatsApp-first communication.",
    solution:
      "A multi-tenant LMS built end-to-end, solo — a Super Admin portal, a Client Admin portal, a student web app and a student mobile app, all on one NestJS backend and one PostgreSQL database, with every academy's data isolated by Postgres Row-Level Security instead of application convention.",
    value:
      "Gives any academy a fully branded, fully functional LMS in a day — web and mobile — while I run the shared infrastructure, billing and platform operations centrally, so the academy's job stays 'run a great course,' never 'run a server.'",
    stack: ["Next.js 16", "NestJS", "PostgreSQL", "TypeORM", "Razorpay", "Bunny CDN", "Expo", "AWS", "Docker"],
    impact: [
      { k: "4", v: "applications shipped" },
      { k: "18", v: "backend modules" },
      { k: "50", v: "database tables" },
    ],
    image: "/case-studies/karpi/Dashboard-super-admin.png",
  },
  {
    id: "pb-art-academy",
    name: "PB Art Academy",
    tag: "Business Management Software · Education",
    year: "2026",
    caseStudyUrl: "/work/pb-art-academy-case-study",
    problem:
      "PB Art Academy ran admissions, attendance, fees and staff coordination across paper registers and spreadsheets, with no single source of truth as they scaled past 150 students.",
    solution:
      "A bespoke React 19 + PHP REST API + MySQL platform — role-based dashboards, digital attendance, a live financial ledger, performance tracking and WhatsApp automation — replacing every manual workflow.",
    value:
      "Consolidated five disconnected manual habits into one system of record, giving the Owner real-time visibility into enrolment, attendance and cash position instead of reconstructing it by hand each month.",
    stack: ["React 19", "React Router", "PHP", "MySQL", "Recharts", "Hostinger"],
    impact: [
      { k: "186", v: "active students" },
      { k: "11", v: "core modules" },
      { k: "4", v: "role-based access levels" },
    ],
    image: "/case-studies/pb-art-academy/dashboard-kpi-overview.png",
  },
  {
    id: "pb-art-academy-website",
    name: "PB Art Academy Website",
    tag: "Marketing Website · Education",
    year: "2026",
    caseStudyUrl: "/work/pb-art-academy-website-case-study",
    problem:
      "PB Art Academy had no public website that reflected the quality of its teaching — no way for a parent to browse courses, see real student work, read reviews or enquire without a phone call.",
    solution:
      "A premium Next.js 14 marketing site — course showcase, filterable student gallery, real Google reviews, founder story and a frictionless enquiry flow — built mobile-first end to end.",
    value:
      "Turned word-of-mouth reputation into a browsable, verifiable first impression, giving prospective parents everything they need to decide and enquire without ever picking up the phone.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    impact: [
      { k: "7", v: "pages designed" },
      { k: "5", v: "course tracks" },
      { k: "100%", v: "mobile responsive" },
    ],
    image: "/case-studies/pb-art-academy-website/hero-home.png",
  },
  {
    id: "mitroo",
    name: "Mitróo",
    tag: "Offline-First Android App · Education",
    year: "2026",
    caseStudyUrl: "/work/mitroo-case-study",
    problem:
      "Small coaching academies were running attendance and fees out of a notebook or a spreadsheet, with no backup if the phone or the book was lost, and no visibility into cash position without manually totalling a register.",
    solution:
      "An offline-first Android app — React + Capacitor with a real SQLite database compiled to WebAssembly running on the device, backed by a framework-free PHP API, MySQL, encrypted Google Drive backups and server-verified Google Play billing.",
    value:
      "Gave academy owners a system of record that works with zero signal, backs itself up automatically every 12 hours, and monetizes through a single, server-verified ₹250 lifetime purchase.",
    stack: ["React 18", "Capacitor", "TypeScript", "SQLite (WASM)", "PHP", "MySQL"],
    impact: [
      { k: "14", v: "app screens" },
      { k: "9", v: "MySQL tables" },
      { k: "12h", v: "auto-backup interval" },
    ],
    image: "/case-studies/mitroo/dashboard.jpeg",
    imageFit: "contain",
  },
  {
    id: "artistry-by-mridhula",
    name: "Artistry by Mridhula",
    tag: "SEO Platform & Content Admin · Beauty",
    year: "2026",
    caseStudyUrl: "/work/artistry-by-mridhula-case-study",
    problem:
      "A bridal makeup artist had no website at all — only Instagram to showcase her work — with no SEO presence, no blog, and no structured way to capture or manage leads.",
    solution:
      "A Next.js 16 + Supabase platform pairing a search-optimized public site with a self-serve admin console — blog, gallery, products, bookings and messages — plus 21 native SEO mechanisms and 7 JSON-LD schemas.",
    value:
      "Gave the business its first real website — one the owner can update herself — plus a genuine organic-search strategy it never had while relying on Instagram alone.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Tailwind CSS"],
    impact: [
      { k: "21", v: "SEO mechanisms" },
      { k: "7", v: "JSON-LD schemas" },
      { k: "106", v: "gallery images live" },
    ],
    image: "/case-studies/artistry-by-mridhula/hero.png",
  },
  {
    id: "simple-billing",
    name: "Simple Billing",
    tag: "Offline-First Android App · Pre-Release",
    year: "2026",
    caseStudyUrl: "/work/simple-billing-case-study",
    problem:
      "Solo beauty and event-service providers tracked customers, bookings and payments across a paper notebook, a WhatsApp chat history and a spreadsheet — with no single place to answer \"does this customer owe me money\" and no private, shareable document to hand them.",
    solution:
      "An offline-first Flutter + Hive Android app — a computed ledger balance, an Enquiry-to-booking funnel, PDF bills and receipts delivered over WhatsApp, and a PIN/biometric-locked, locally-backed-up dataset, with zero backend and zero network dependency.",
    value:
      "Replaces manual reconciliation with a single always-correct balance per customer and a professional document in the time it takes to tap Share — still in active development ahead of its first release.",
    stack: ["Flutter 3", "Dart", "Hive", "Local Auth", "PDF/Printing", "Share Plus"],
    impact: [
      { k: "37", v: "Dart source files" },
      { k: "7", v: "Hive typed models" },
      { k: "3", v: "unit-tested logic modules" },
    ],
    image: "/case-studies/simple-billing/home-dashboard.jpeg",
    imageFit: "contain",
  },
  {
    id: "ai-business-dashboard",
    name: "AI Business Dashboard",
    tag: "AI Analytics · Enterprise",
    year: "2024",
    problem:
      "A retail chain needed decision-grade insights from disparate sources — POS, inventory, marketing — but drowned in raw dashboards.",
    solution:
      "An AI copilot that ingests structured + unstructured data, answers plain-language questions, and forecasts revenue with citations.",
    value:
      "Store managers now get answers in seconds instead of waiting on a weekly analyst report, letting the business react to demand shifts in near real time.",
    stack: ["Next.js", "FastAPI", "OpenAI", "LangChain", "PostgreSQL", "Redis"],
    impact: [
      { k: "38%", v: "faster decisions" },
      { k: "2.1M", v: "rows analyzed / day" },
      { k: "5x", v: "report throughput" },
    ],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBVSSUyMHByb2R1Y3QlMjBwaG90b2dyYXBoeSUyMHByZW1pdW0lMjBkYXJrJTIwbW9kZXxlbnwwfHx8fDE3ODU1ODYyOTh8MA&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "cloud-monitoring",
    name: "Cloud Monitoring System",
    tag: "DevOps · Observability",
    year: "2023",
    problem:
      "A fintech had scattered metrics across three clouds — outages were detected by customers, not engineers.",
    solution:
      "A unified observability plane with SLO-based alerts, anomaly detection, and a single-pane-of-glass dashboard.",
    value:
      "Engineering caught incidents before customers noticed, protecting the fintech's compliance SLAs and avoiding costly downtime escalations.",
    stack: ["React", "Node.js", "Kafka", "Kubernetes", "Terraform", "AWS"],
    impact: [
      { k: "7 min", v: "mean-time-to-detect" },
      { k: "62%", v: "fewer P0 incidents" },
      { k: "3", v: "clouds unified" },
    ],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBVSSUyMHByb2R1Y3QlMjBwaG90b2dyYXBoeSUyMHByZW1pdW0lMjBkYXJrJTIwbW9kZXxlbnwwfHx8fDE3ODU1ODYyOTh8MA&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "fee-management",
    name: "Fee Management System",
    tag: "Fintech · Education",
    year: "2023",
    problem:
      "Manual receipts, reconciliation errors, and no visibility for parents made fee cycles painful for schools.",
    solution:
      "Automated invoicing, digital receipts, UPI + card checkout, and a parent portal with a real-time ledger.",
    value:
      "The school's finance team eliminated manual reconciliation entirely, and parents stopped calling the office to ask about payment status.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Razorpay", "Docker", "AWS"],
    impact: [
      { k: "97%", v: "on-time collection" },
      { k: "0", v: "reconciliation errors" },
      { k: "24/7", v: "parent access" },
    ],
    image:
      "https://images.unsplash.com/photo-1771922748624-b205cf5d002d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwzfHxkYXNoYm9hcmQlMjBVSSUyMHByb2R1Y3QlMjBwaG90b2dyYXBoeSUyMHByZW1pdW0lMjBkYXJrJTIwbW9kZXxlbnwwfHx8fDE3ODU1ODYyOTh8MA&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "restaurant-management",
    name: "Restaurant Management",
    tag: "SaaS · Hospitality",
    year: "2023",
    problem:
      "Owners juggled 4 apps for KOT, billing, inventory and delivery — losing margin to leaks and stockouts.",
    solution:
      "A single POS + inventory + kitchen display + delivery integrator, with AI-powered demand forecasting.",
    value:
      "Consolidating four subscriptions into one system paid for itself in the first quarter through reduced waste and faster table turnover.",
    stack: ["React", "Node.js", "PostgreSQL", "Redis", "AWS", "OpenAI"],
    impact: [
      { k: "22%", v: "waste reduction" },
      { k: "1.6x", v: "table turnover" },
      { k: "18s", v: "avg order-to-KOT" },
    ],
    image:
      "https://images.unsplash.com/photo-1771922748624-b205cf5d002d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwzfHxkYXNoYm9hcmQlVUklMjBwcm9kdWN0JTIwcGhvdG9ncmFwaHklMjBwcmVtaXVtJTIwZGFyayUyMG1vZGV8ZW58MHx8fHwxNzg1NTg2Mjk4fDA&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "school-website",
    name: "School Website",
    tag: "Marketing · Education",
    year: "2022",
    problem:
      "A K-12 school's aging site converted poorly and had no admissions funnel to speak of.",
    solution:
      "A performance-obsessed marketing site with a headless CMS, admissions funnel, and A/B tested hero — LCP under 1.1s.",
    value:
      "Admissions leads more than tripled the following enrollment cycle, and staff can now update pages themselves without calling a developer.",
    stack: ["Next.js", "TypeScript", "Sanity", "Vercel", "Framer Motion"],
    impact: [
      { k: "3.4x", v: "admissions leads" },
      { k: "1.1s", v: "LCP on 4G" },
      { k: "100", v: "Lighthouse SEO" },
    ],
    image:
      "https://images.unsplash.com/photo-1763568258533-d0597f86ce62?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwzfHxhaSUyMGNvZGUlMjBhYnN0cmFjdCUyMHRlY2glMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTc4NTU4NjI5OHww&ixlib=rb-4.1.0&q=85",
  },
];

export const SERVICES = [
  { name: "Business & Corporate Websites", icon: "Building2", desc: "Landing pages, corporate, school, hospital and restaurant sites that build trust fast." },
  { name: "Ecommerce Development", icon: "ShoppingCart", desc: "Storefronts with payments, catalog, inventory and order management built in." },
  { name: "Web Applications", icon: "LayoutDashboard", desc: "CRM, ERP, HRMS, billing and booking systems tailored to your workflow." },
  { name: "Mobile App Development", icon: "Smartphone", desc: "Android, iOS and cross-platform apps with React Native and Expo." },
  { name: "AI Software Development", icon: "Brain", desc: "LLM apps, RAG systems, agents, evals — production-ready AI." },
  { name: "AI Chatbots & Automation", icon: "Bot", desc: "Domain-tuned assistants and workflow automations that replace manual ops." },
  { name: "Custom SaaS Development", icon: "Layers", desc: "Multi-tenant products with billing, auth, roles and analytics baked in." },
  { name: "Admin Dashboards", icon: "LayoutDashboard", desc: "Beautiful, blazing-fast internal tools your team will actually use." },
  { name: "Cloud Architecture & AWS", icon: "CloudCog", desc: "AWS-first architecture — VPC, RDS, ECS/EKS, IaC via Terraform." },
  { name: "DevOps & CI/CD", icon: "GitBranch", desc: "GitHub Actions, blue-green deploys, IaC and cost-aware infra." },
  { name: "API Development", icon: "Plug", desc: "REST + GraphQL APIs with typed contracts and OpenAPI-first design." },
  { name: "Maintenance & Support", icon: "LifeBuoy", desc: "On-call retainers, SLOs and quarterly upgrade cycles." },
];

export const SERVICE_CATEGORIES = [
  {
    category: "Website Development",
    icon: "Globe",
    blurb: "Marketing and brochure sites for every kind of organization — fast, SEO-ready and built to convert.",
    items: [
      { name: "Landing Pages", desc: "Single-purpose, high-conversion pages for launches and campaigns." },
      { name: "Corporate Websites", desc: "Multi-page company sites that establish credibility and generate leads." },
      { name: "School Websites", desc: "Admissions funnels, faculty pages, notices and event calendars." },
      { name: "Hospital Websites", desc: "Department pages, doctor profiles and appointment request flows." },
      { name: "Restaurant Websites", desc: "Menus, gallery, reservations and online ordering integration." },
      { name: "Portfolio Websites", desc: "Personal or studio sites that showcase work with editorial polish." },
      { name: "Real Estate Websites", desc: "Property listings, search/filter and lead-capture forms." },
      { name: "NGO Websites", desc: "Mission storytelling, donation flows and volunteer sign-up." },
      { name: "Manufacturing Websites", desc: "Product catalogs, certifications and B2B inquiry pipelines." },
    ],
  },
  {
    category: "Web Applications",
    icon: "LayoutDashboard",
    blurb: "Custom business software that replaces spreadsheets and disconnected tools with one system of record.",
    items: [
      { name: "CRM", desc: "Pipeline, contacts, deals and activity tracking built around your sales process." },
      { name: "ERP", desc: "Unified operations across finance, procurement, HR and inventory." },
      { name: "Inventory Systems", desc: "Real-time stock, warehouses, reorder alerts and reporting." },
      { name: "Billing Systems", desc: "Invoicing, recurring billing, payments and reconciliation." },
      { name: "HRMS", desc: "Attendance, payroll, leave and employee records in one place." },
      { name: "Booking Systems", desc: "Appointments, reservations and resource scheduling with reminders." },
      { name: "Management Systems", desc: "Purpose-built internal tools for the workflows off-the-shelf software can't fit." },
    ],
  },
  {
    category: "Mobile Apps",
    icon: "Smartphone",
    blurb: "Native-feel apps for Android and iOS, built once and shipped everywhere.",
    items: [
      { name: "Android Apps", desc: "Kotlin/React Native apps published and maintained on Google Play." },
      { name: "iOS Apps", desc: "Swift/React Native apps built and shipped to the App Store." },
      { name: "React Native", desc: "One codebase, native performance, across both platforms." },
      { name: "Expo", desc: "Rapid builds, OTA updates and managed native workflows." },
    ],
  },
  {
    category: "AI Solutions",
    icon: "Brain",
    blurb: "Practical AI that ships as a product feature — evaluated, observable and safe.",
    items: [
      { name: "AI Chatbots", desc: "Support and sales assistants trained on your knowledge base." },
      { name: "Workflow Automation", desc: "AI-assisted automations that remove manual, repetitive ops work." },
      { name: "AI Assistants", desc: "Internal copilots that answer questions and take action with guardrails." },
      { name: "AI Integrations", desc: "Wiring LLMs into your existing product, CRM or support stack." },
    ],
  },
  {
    category: "Cloud & DevOps",
    icon: "CloudCog",
    blurb: "Production-grade infrastructure so releases, uptime and security aren't an afterthought.",
    items: [
      { name: "AWS", desc: "VPC, RDS, ECS/EKS architecture designed for your scale, not over-built." },
      { name: "Docker", desc: "Containerized services for consistent local, staging and prod environments." },
      { name: "CI/CD", desc: "Automated pipelines with preview deploys and safe rollbacks." },
      { name: "Monitoring", desc: "Logs, metrics and alerts so issues are caught before customers notice." },
      { name: "Security", desc: "RBAC, secrets management and OWASP-aligned hardening." },
    ],
  },
  {
    category: "SaaS Development",
    icon: "Layers",
    blurb: "Multi-tenant products built to onboard your first customer and your ten-thousandth.",
    items: [
      { name: "Multi-Tenant Architecture", desc: "Isolated, scalable tenancy from day one." },
      { name: "Subscription Platforms", desc: "Plans, billing, metering and upgrade/downgrade flows." },
      { name: "LMS", desc: "Cohort-based learning platforms with video, quizzes and payments." },
      { name: "Admin Dashboards", desc: "Internal consoles for support, billing and operations teams." },
      { name: "Analytics", desc: "Usage dashboards and reporting your customers will actually open." },
    ],
  },
];

export const INDUSTRIES = [
  { name: "Education", icon: "GraduationCap", desc: "LMS platforms, admissions funnels and school/college websites." },
  { name: "Healthcare", icon: "HeartPulse", desc: "Hospital sites, appointment systems and patient-facing portals." },
  { name: "Manufacturing", icon: "Factory", desc: "Product catalogs, inventory and B2B inquiry pipelines." },
  { name: "Retail", icon: "ShoppingBag", desc: "Ecommerce storefronts, inventory and demand forecasting." },
  { name: "Restaurants", icon: "UtensilsCrossed", desc: "Ordering, KOT, billing and delivery integrations." },
  { name: "Hospitality", icon: "BedDouble", desc: "Booking systems, guest management and reservations." },
  { name: "Construction", icon: "HardHat", desc: "Project tracking, vendor management and site reporting." },
  { name: "Real Estate", icon: "Home", desc: "Property listings, lead capture and CRM pipelines." },
  { name: "Startups", icon: "Rocket", desc: "0→1 MVPs, SaaS platforms and investor-ready product builds." },
  { name: "Enterprise", icon: "Building2", desc: "Internal tools, cloud migrations and system integrations at scale." },
];

export const WHY_ME = [
  { title: "Fast Delivery", icon: "Zap", desc: "Weeks, not quarters — shipped with a real deploy pipeline." },
  { title: "Modern UI", icon: "Sparkles", desc: "Motion-first interfaces inspired by Linear and Vercel." },
  { title: "Secure Architecture", icon: "Lock", desc: "OWASP, RBAC, secrets rotation and audit trails by default." },
  { title: "SEO Friendly", icon: "Search", desc: "Semantic HTML, LCP under 2s, schema.org markup." },
  { title: "Responsive Design", icon: "Smartphone", desc: "Pixel-perfect on desktop, tablet and mobile." },
  { title: "Cloud Ready", icon: "Cloud", desc: "12-factor apps on AWS with IaC and autoscaling." },
  { title: "Scalable Systems", icon: "TrendingUp", desc: "Load-tested designs that grow from first customer to first million." },
  { title: "Long-Term Support", icon: "Handshake", desc: "Quarterly maintenance and roadmap partnerships." },
  { title: "Production-Ready Code", icon: "ShieldCheck", desc: "Typed, tested, observable — no throwaway prototypes." },
  { title: "Clean Code", icon: "Code2", desc: "Readable, documented, and reviewed against a written standard." },
  { title: "Enterprise Quality", icon: "Award", desc: "SOC2-ready patterns, changelogs and formal releases." },
];

export const PROCESS = [
  { n: "01", title: "Discovery", desc: "We map goals, users, constraints and success metrics — writing a one-pager we both sign." },
  { n: "02", title: "Planning", desc: "Scope, milestones and a fixed proposal so you know exactly what ships and when." },
  { n: "03", title: "UI/UX Design", desc: "Wireframes → high-fidelity in Figma, with motion prototypes for the moments that matter." },
  { n: "04", title: "Development", desc: "Typed contracts, feature flags and preview deploys on every PR." },
  { n: "05", title: "Testing", desc: "Unit + integration + E2E with Playwright, plus manual polish passes." },
  { n: "06", title: "Deployment", desc: "IaC on AWS, blue-green cutover, observability from minute one." },
  { n: "07", title: "Support", desc: "Retainer with SLOs, weekly reports and a quarterly roadmap review." },
];

export const TECH_STACK: Record<string, string[]> = {
  Frontend: ["Next.js", "React", "TypeScript", "Tailwind", "Framer Motion", "Vite"],
  Backend: ["NestJS", "Node.js", "FastAPI", "Python", "GraphQL", "tRPC"],
  Database: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Elasticsearch"],
  Cloud: ["AWS", "Vercel", "Cloudflare", "Docker", "Kubernetes", "Terraform"],
  DevOps: ["GitHub Actions", "Grafana", "Datadog", "Sentry", "Kafka"],
  AI: ["OpenAI", "Anthropic", "LangChain", "LlamaIndex", "Pinecone", "pgvector"],
};

export const STATS = [
  { k: 42, suffix: "+", label: "Projects Delivered" },
  { k: 7, suffix: "+", label: "Years Experience" },
  { k: 60, suffix: "+", label: "Technologies" },
  { k: 4200, suffix: "+", label: "GitHub Contributions" },
  { k: 120, suffix: "+", label: "Cloud Deployments" },
  { k: 99, suffix: "%", label: "Client Satisfaction" },
];

export const TESTIMONIALS = [
  {
    quote:
      "Udhay built our multi-tenant SaaS from the ground up, architecting tenant isolation, billing and onboarding right from day one. He took the time to genuinely understand our product vision and deliverables, then worked tirelessly to bring them to life. A rare engineer who pairs technical depth with real ownership.",
    name: "Umasankar TT",
    title: "Founder, Karpi App",
  },
  {
    quote:
      "We used to run everything on paper registers and scattered spreadsheets. He came in and built us a tailor-made management app alongside our own website, handling attendance, fees and scheduling in one place. He listened patiently to every request and iterated with us one by one until it truly fit how we work. That system gave us the confidence to open a second branch. Genuinely one of the most helpful people we've worked with.",
    name: "Meenakumari",
    title: "Founder, PB Art Academy",
  },
  {
    quote:
      "I honestly knew nothing about websites and wasn't even interested in having one. But after seeing his other work, I decided to collaborate with him, and now I have a complete portfolio that showcases everything I do. It feels like a virtual office for me and my clients. They love being able to explore my work on their own, and I no longer have to explain everything in person. It gives them a proper virtual tour of my work, builds trust before we even speak, and has genuinely brought in more leads. He even put together a simple billing app for me, so I can bill my clients without any hassle.",
    name: "Vijayalakshmi U",
    title: "Owner, Artistry by Mridhula",
  },
  {
    quote:
      "Mitróo was built for academies that don't always have a signal, so it had to work like a real database, not a form that syncs when it feels like it. He put a genuine SQLite database on the device itself, wrote the backend API by hand, and layered in encrypted backups, Play billing and a one-tap WhatsApp fee follow-up — all as a solo build, end to end. It shows in how the app behaves offline: nothing waits for the network.",
    name: "U2verse Pvt Ltd",
    title: "Director",
  },
];

export const FAQ = [
  {
    q: "What kind of projects do you take on?",
    a: "Everything from a ₹15,000 business or landing page to enterprise SaaS platforms — websites, web apps, mobile apps, business software (CRM/ERP/HRMS), AI products and cloud migrations. If it needs to work reliably for real users, we should talk.",
  },
  {
    q: "How do you price engagements?",
    a: "Fixed-fee for scoped websites and MVPs, and monthly retainers for ongoing product development. Every proposal includes a written scope, milestones and exit criteria — sized to the project, whether that's a landing page or a full platform.",
  },
  {
    q: "Do you work with small businesses, not just startups?",
    a: "Yes — from single-location businesses, schools and clinics to venture-backed startups. I scope every engagement to fit the budget and goals in front of me.",
  },
  {
    q: "Which time zones do you cover?",
    a: "I overlap 4+ hours daily with US Eastern, GMT, and IST. Async-first, with two live syncs per week.",
  },
  {
    q: "Can you take over an existing codebase or website?",
    a: "Absolutely. I'll start with a technical audit — architecture, tests, security — and give you a written report before we touch code.",
  },
  {
    q: "What's your NDA / IP policy?",
    a: "Mutual NDA on request. All IP transfers to the client on final invoice — no hostage code, ever.",
  },
];

export const BLOG = [
  { title: "The multi-tenant Postgres pattern I ship in every SaaS", cat: "Architecture", read: "8 min" },
  { title: "Evaluating LLM apps: metrics that actually move product", cat: "AI", read: "11 min" },
  { title: "Blue-green on ECS without breaking your wallet", cat: "Cloud", read: "6 min" },
  { title: "Why your admin dashboard is your most important UI", cat: "Craft", read: "5 min" },
];
