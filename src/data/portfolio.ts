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
  calendly: "https://calendly.com/udhayakumarsk-in/30min",
  resume: "#",
  location: "Available Worldwide · Remote-First",
};

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Blog", href: "/blog" },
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
    title: "Build solutions, not just software.",
    body: "I focus on solving real business problems with reliable, practical software that delivers lasting value.",
  },
  {
    n: "02",
    kicker: "Craft",
    title: "Design that builds trust.",
    body: "Every detail matters. I create intuitive, responsive experiences that make businesses look professional and help customers feel confident.",
  },
  {
    n: "03",
    kicker: "Scale",
    title: "Built for today. Ready for tomorrow.",
    body: "From a simple business website to a growing digital platform, every solution is designed with future growth in mind.",
  },
  {
    n: "04",
    kicker: "Intelligence",
    title: "Technology with a purpose.",
    body: "I use AI and automation where they genuinely improve workflows, save time and make everyday business operations easier.",
  },
];

export const PRODUCT_SHOWCASE = [
  {
    id: "showcase-karpi-lms",
    name: "LMS APP",
    category: "Enterprise SaaS",
    description:
      "Built end-to-end for a coaching business — 4 linked apps, multi-tenant isolation, Razorpay payments and a student mobile app, all live from day one.",
    tech: ["Next.js", "NestJS", "PostgreSQL", "AWS", "Docker"],
    status: "Completed",
    icon: "Layers",
    accent: ["#6366f1", "#22d3ee"],
    event: "New student registered",
    image: "",
    caseStudyUrl: "#contact",
  },
  {
    id: "showcase-pb-art-academy",
    name: "PB Art Academy",
    category: "Business Management Software",
    description:
      "Replaced paper registers for 186 students — digital attendance, fee ledger, WhatsApp automation and an owner dashboard, all in one system.",
    tech: ["React 19", "PHP", "MySQL", "Recharts"],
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
    description:
      "Gave a local art school its first proper online presence — courses, filterable gallery, real reviews and a mobile-first enquiry flow.",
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
    description:
      "Bridal artist's first real website — 21 SEO mechanisms, self-serve admin, 106 gallery images and a lead flow that removes the need to explain her work in person.",
    tech: ["Next.js", "TypeScript", "Supabase"],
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
    category: "Offline-First Android App",
    description:
      "Offline-first Android app for small academies — real SQLite on-device, encrypted Drive backups every 12 hours and a Play-verified ₹250 lifetime purchase.",
    tech: ["React", "Capacitor", "SQLite", "PHP"],
    status: "Completed",
    icon: "Smartphone",
    accent: ["#10b981", "#22d3ee"],
    event: "Backup completed",
    image: "/case-studies/mitroo/dashboard.jpeg",
    caseStudyUrl: "/work/mitroo-case-study",
  },
  {
    id: "showcase-simple-billing",
    name: "Simple Billing",
    category: "Offline-First Android App",
    description:
      "Replaces notebook and WhatsApp chaos — a computed ledger per customer, PDF bills sent in one tap via WhatsApp, zero backend, zero network needed.",
    tech: ["Flutter", "Dart", "Hive"],
    status: "Pre-Release",
    icon: "Receipt",
    accent: ["#22c55e", "#0ea5e9"],
    event: "Bill shared via WhatsApp",
    image: "/case-studies/simple-billing/home-dashboard.jpeg",
    caseStudyUrl: "/work/simple-billing-case-study",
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
  {
    category: "Business Websites",
    title: "Websites That Bring Customers to You.",
    desc: "Professional websites that showcase your business, build trust and turn visitors into enquiries.",
    icon: "Globe",
    accent: "#6366f1",
    examples: ["Business websites", "Landing pages", "Ecommerce websites", "Portfolio websites"],
  },
  {
    category: "Education Platforms",
    title: "Digital Platforms for Better Learning.",
    desc: "Digital platforms that help educational businesses manage courses, students and learning experiences.",
    icon: "GraduationCap",
    accent: "#8b5cf6",
    examples: ["Student portals", "Learning management systems", "Course management", "Admission systems"],
  },
  {
    category: "Business Operations",
    title: "Software That Simplifies Your Work.",
    desc: "Custom software that brings your everyday business operations into one organised system.",
    icon: "LayoutDashboard",
    accent: "#06b6d4",
    examples: ["CRM", "Billing systems", "Inventory management", "Admin dashboards"],
  },
  {
    category: "AI & Automation",
    title: "Smarter Workflows. Less Manual Work.",
    desc: "Intelligent tools and automated workflows that help businesses save time and work efficiently.",
    icon: "Brain",
    accent: "#10b981",
    examples: ["AI assistants", "Business automation", "API integrations", "AI applications"],
  },
];

export const PROJECTS = [
  {
    id: "karpi-lms",
    name: "Learning Management System",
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
];

export const SERVICES = [
  { name: "Business Websites", icon: "Globe", desc: "Professional, responsive websites that build credibility and turn visitors into customer enquiries.", featured: true },
  { name: "Landing Pages", icon: "Rocket", desc: "High-converting landing pages for campaigns, admissions, product launches and lead generation.", featured: false },
  { name: "Business Software", icon: "LayoutDashboard", desc: "Custom dashboards, CRM, billing, inventory and management tools that simplify daily operations.", featured: false },
  { name: "AI & Automation", icon: "Brain", desc: "AI-powered assistants and automated workflows that reduce repetitive work and improve efficiency.", featured: false },
  { name: "Education Platforms", icon: "GraduationCap", desc: "Learning portals, LMS platforms, course management and student engagement solutions for educational businesses.", featured: false },
];

export const SERVICE_CATEGORIES = [
  {
    category: "Website Development",
    icon: "Globe",
    blurb: "Professional websites that establish credibility, showcase your business and generate enquiries.",
    items: [
      { name: "Corporate Websites", desc: "Multi-page company sites that build credibility and generate leads." },
      { name: "Small Business Websites", desc: "Professional websites that showcase your products and services and turn visitors into enquiries." },
      { name: "School & Coaching Centre Websites", desc: "Admissions funnels, faculty pages, course listings and event calendars." },
      { name: "Hospital & Clinic Websites", desc: "Department pages, doctor profiles and appointment request flows." },
      { name: "Restaurant Websites", desc: "Menus, gallery, reservations and online ordering integration." },
      { name: "Portfolio Websites", desc: "Personal or studio sites that showcase work and attract new clients." },
      { name: "Real Estate Websites", desc: "Property listings, search filters and lead-capture forms." },
      { name: "Ecommerce Websites", desc: "Secure online stores with product catalogues, payments and order management." },
    ],
  },
  {
    category: "Landing Page Development",
    icon: "Rocket",
    blurb: "Focused landing pages designed to turn campaign visitors into enquiries and customers.",
    items: [
      { name: "Lead Generation Pages", desc: "High-conversion pages built to capture enquiries from Google and social media campaigns." },
      { name: "Admission Landing Pages", desc: "Purpose-built pages for school and coaching centre admission campaigns." },
      { name: "Product Launch Pages", desc: "Announcement and pre-launch pages that build excitement and capture early interest." },
      { name: "Campaign Landing Pages", desc: "Standalone pages aligned with specific marketing campaigns and ad sets." },
      { name: "Event Registration Pages", desc: "Event detail and sign-up pages with form capture and confirmation flows." },
    ],
  },
  {
    category: "Custom Business Applications",
    icon: "LayoutDashboard",
    blurb: "Software that simplifies business operations and replaces disconnected spreadsheets and manual processes.",
    items: [
      { name: "CRM Systems", desc: "Contact, pipeline and deal tracking built around your sales and follow-up process." },
      { name: "Billing & Invoicing", desc: "Create invoices, track payments and manage accounts — without chasing spreadsheets." },
      { name: "Inventory Management", desc: "Real-time stock tracking, low-stock alerts and supplier management." },
      { name: "Booking & Appointment Systems", desc: "Online scheduling, reminders and calendar management for service businesses." },
      { name: "Admin Dashboards", desc: "Internal control panels that give you a clear view of your business operations." },
      { name: "Business Management Systems", desc: "End-to-end platforms that bring your teams, workflows and data into one system." },
      { name: "Reporting & Analytics", desc: "Visual reports and dashboards that help you make faster, clearer decisions." },
    ],
  },
  {
    category: "AI-Powered Solutions",
    icon: "Brain",
    blurb: "Practical AI applications and automated workflows that reduce repetitive tasks.",
    items: [
      { name: "AI Chatbots", desc: "Intelligent chatbots that answer customer questions and capture leads automatically." },
      { name: "WhatsApp Automation", desc: "Automated WhatsApp messaging for enquiries, reminders and customer follow-ups." },
      { name: "AI Assistants", desc: "Custom AI assistants that handle routine queries and support your team's daily work." },
      { name: "Workflow Automation", desc: "Automated workflows that connect your tools and eliminate repetitive manual tasks." },
      { name: "API Integrations", desc: "Connect your existing tools and platforms so they work together seamlessly." },
      { name: "AI-Powered Business Tools", desc: "Purpose-built AI tools that improve how your business operates day to day." },
    ],
  },
  {
    category: "Education & Learning Systems",
    icon: "GraduationCap",
    blurb: "Digital platforms that help coaching centres and educational institutions manage students, courses and learning.",
    items: [
      { name: "Coaching Centre Websites", desc: "Professional websites for coaching centres with course listings, faculty profiles and enquiry forms." },
      { name: "Student Management Systems", desc: "Track attendance, fees, performance and student records in one organised system." },
      { name: "Learning Management Systems", desc: "Online learning platforms with course content, assessments and progress tracking." },
      { name: "Online Course Platforms", desc: "Platforms where educators can publish, sell and manage online courses." },
      { name: "Student Portals", desc: "Dedicated student-facing portals for accessing materials, results and timetables." },
      { name: "Admission Management", desc: "Digital admission workflows that simplify the enquiry-to-enrolment process." },
      { name: "Online Tests & Assessments", desc: "Digital test and quiz systems for formative and summative assessments." },
    ],
  },
];

export const INDUSTRIES = [
  { name: "Education", icon: "GraduationCap", desc: "Coaching centre websites, admission enquiries, student portals and learning platforms." },
  { name: "Healthcare", icon: "HeartPulse", desc: "Clinic websites, doctor profiles, appointment booking and patient portals." },
  { name: "Manufacturing", icon: "Factory", desc: "Product catalogues, inventory systems and B2B enquiry platforms." },
  { name: "Retail", icon: "ShoppingBag", desc: "Business websites, ecommerce stores, inventory and order management." },
  { name: "Restaurants", icon: "UtensilsCrossed", desc: "Restaurant websites, digital menus, ordering and reservation systems." },
  { name: "Real Estate", icon: "Home", desc: "Property websites, listing platforms, lead capture and CRM solutions." },
];

export const WHY_ME = [
  { title: "Direct Communication", icon: "MessageCircle", desc: "Work directly with me, discuss your ideas and get clear updates throughout the project." },
  { title: "Built Around Your Needs", icon: "Target", desc: "Every project starts with understanding your business, customers and goals." },
  { title: "Modern, Professional Design", icon: "Palette", desc: "Responsive, intuitive experiences that build credibility and make your business stand out." },
  { title: "Reliable & Secure Development", icon: "ShieldCheck", desc: "Thoughtful development, testing and security practices built into every project." },
  { title: "From Idea to Launch", icon: "Rocket", desc: "One development partner handling planning, design, development and deployment." },
  { title: "Support Beyond Launch", icon: "Handshake", desc: "Continued assistance, maintenance and improvements as your business evolves." },
];

export const PROCESS = [
  { n: "01", title: "Discovery", desc: "We understand your business, goals, audience and requirements before starting." },
  { n: "02", title: "Planning & Proposal", desc: "We define the project scope, features, timeline and pricing so everything is clear upfront." },
  { n: "03", title: "Design", desc: "We create the visual layout and user experience, giving you an opportunity to review the design before development." },
  { n: "04", title: "Development", desc: "We turn the approved design into a functional, responsive and reliable solution." },
  { n: "05", title: "Testing & Refinement", desc: "We test functionality, responsiveness and performance, then address agreed revisions." },
  { n: "06", title: "Launch", desc: "We deploy your project, configure the required services and make it ready for your customers." },
  { n: "07", title: "Ongoing Support", desc: "We provide agreed post-launch assistance, maintenance and improvements as your business grows." },
];

export const TECH_STACK: Record<string, string[]> = {
  Frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vite"],
  Backend: ["NestJS", "Node.js", "FastAPI", "Python"],
  Database: ["PostgreSQL", "MongoDB","Supabase", "Redis"],
  "Cloud & Hosting": ["AWS", "Vercel", "Cloudflare", "Docker"],
  "DevOps & Monitoring": ["GitHub Actions", "Sentry"],
  "AI & Automation": ["OpenAI", "Anthropic"],
};

export const STATS = [
  { k: 15, suffix: "+", label: "Solutions Built" },
  { k: 4, suffix: " yrs", label: "Experience" },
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
    q: "What types of businesses do you work with?",
    a: "I work with startups, small and medium businesses, educational institutions, coaching centres, healthcare providers and other organisations. Whether you're starting from scratch or improving an existing business, I can help you find the right digital solution.",
  },
  {
    q: "Do you build websites for small businesses and coaching centres?",
    a: "Absolutely. I build professional websites for coaching institutes, tuition centres, schools and other small businesses. These can include course details, faculty profiles, admission enquiries, WhatsApp integration and other features based on your requirements.",
  },
  {
    q: "How much does a website or software project cost?",
    a: "Pricing depends on the project's scope, features and complexity. I provide a clear quotation after understanding your requirements. You'll know the expected cost before development begins, with no surprise charges for agreed project scope.",
  },
  {
    q: "How long does it take to complete a project?",
    a: "Timelines depend on the size and complexity of the project. A standard business website generally takes a few weeks, while larger applications require more time. I'll provide an estimated timeline before we begin.",
  },
  {
    q: "What is included in a business website?",
    a: "Depending on your package, a website can include responsive design, business information, services or course pages, contact forms, WhatsApp integration, basic SEO setup and deployment. Every project is scoped according to your needs.",
  },
  {
    q: "Do I need technical knowledge to work with you?",
    a: "Not at all. I'll guide you through the entire process in simple terms, from planning and design to launch. You can focus on running your business while I handle the technical work.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. I can review your existing website, identify areas for improvement and help redesign or rebuild it with a better user experience, modern design and improved functionality.",
  },
  {
    q: "Will my website work on mobile phones?",
    a: "Yes. Websites are designed to work across mobile phones, tablets and desktops, with attention to usability, performance and responsive layouts.",
  },
  {
    q: "Do you provide support after the website is launched?",
    a: "Yes. I can provide post-launch assistance, maintenance and updates based on the support arrangement agreed for your project. I'll also help you understand how to manage your website.",
  },
  {
    q: "How do we get started?",
    a: "Simply contact me through the enquiry form or WhatsApp. We'll discuss your business, requirements, budget and expectations. I'll then share a proposed scope, estimated timeline and quotation for your approval.",
  },
  {
    q: "Who owns the website after completion?",
    a: "You do. Once the project is complete and payment is settled, all files and assets are yours. There are no ongoing ownership conditions or licensing fees.",
  },
  {
    q: "Do I need to purchase my own domain and hosting?",
    a: "I can guide you through choosing a domain name and hosting provider that suits your business. If you prefer, I can handle the setup on your behalf, with everything registered in your name.",
  },
  {
    q: "What payment structure do you follow?",
    a: "Payment is structured in agreed milestones, typically split between project start, design approval and final delivery. The exact structure is outlined clearly in your project proposal before work begins.",
  },
  {
    q: "How many revisions are included?",
    a: "The number of revisions is agreed as part of your project scope before development begins. This ensures expectations are clear for both sides from the start.",
  },
  {
    q: "Can you build a coaching institute website with admission enquiry functionality?",
    a: "Yes. I have experience building websites for coaching centres that include course listings, faculty profiles, admission enquiry forms, WhatsApp integration and other features relevant to educational institutions.",
  },
];

export const BLOG = [
  { title: "Why Is Your Business Website Not Getting Enquiries? 7 Common Reasons", cat: "Business", read: "8 min", slug: "why-is-my-business-website-not-getting-enquiries", coverImage: "/blog/why-is-my-business-website-not-getting-enquiries-cover.jpg" },
  { title: "How Much Does a Business Website Cost in India in 2026?", cat: "Business", read: "7 min", slug: "how-much-does-a-business-website-cost-in-india", coverImage: "/blog/how-much-does-a-business-website-cost-in-india-cover.jpg" },
  { title: "Does Your Coaching Centre Really Need a Website?", cat: "Education", read: "7 min", slug: "does-your-coaching-centre-need-a-website", coverImage: "/blog/does-your-coaching-centre-need-a-website-cover.jpg" },
  { title: "Your Website Should Bring You Business, Not Just Look Good.", cat: "Business", read: "6 min", slug: "your-website-should-bring-you-business", coverImage: "/blog/your-website-should-bring-you-business-cover.jpg" },
];
