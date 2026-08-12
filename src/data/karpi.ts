/**
 * Content for the Karpi LMS case study (/work/karpi-case-study).
 * Every fact here is sourced from the platform's own Portfolio Case Study and
 * 43-section Technical Brief. Screenshot files live in /public/case-studies/karpi/.
 */

const IMG_DIR = "/case-studies/karpi";

export const KARPI_BRAND = {
  name: "Karpi LMS",
  tagline: "Multi-Tenant Learning Management Platform",
  domain: "karpiapp.com",
  logo: { src: undefined as string | undefined, file: `${IMG_DIR}/logo.png` },
};

export const KARPI_HERO = {
  kicker: "Case Study",
  title: "Karpi LMS — a multi-tenant learning platform, built end-to-end",
  subtitle:
    "Four applications and a shared NestJS backend — a Super Admin portal, a Client Admin portal, a student web app and a student mobile app — designed, built and operated solo, so any coaching institute can run a fully branded online academy without ever touching a server.",
  shot: {
    src: `${IMG_DIR}/Dashboard-super-admin.png`,
    alt: "Karpi Super Admin platform dashboard with client and subscription KPIs",
    caption: "Super Admin dashboard — every academy on the platform, at a glance",
  },
};

export const KARPI_SUMMARY = [
  { label: "Industry", value: "EdTech · Multi-Tenant SaaS" },
  { label: "Applications", value: "4 — Super Admin, Client Admin, Web, Mobile" },
  { label: "Backend", value: "NestJS · 18 feature modules" },
  { label: "Database", value: "PostgreSQL · 50 tables · Row-Level Security" },
  { label: "Payments", value: "Razorpay — orders + subscriptions" },
  { label: "Role", value: "Solo Full-Stack Developer" },
];

export const KARPI_ABOUT = {
  kicker: "About the Platform",
  heading: "Every academy gets its own LMS. I run the platform underneath all of them.",
  paragraphs: [
    "Karpi is a multi-tenant SaaS Learning Management System for coaching institutes and academies — tuition centers, skill-training academies, exam-prep businesses. Each one signs up, gets its own subdomain or custom domain, its own branding and its own admin dashboard, and from that point on everything a student sees — courses, video lessons, chat, payments, certificates — runs on infrastructure I built and operate, shared efficiently across every academy without any of them being aware of each other.",
    "I designed and built the whole thing myself: four applications and the NestJS backend that powers all of them, plus the Docker, CI/CD and AWS infrastructure that deploys them. Every technical claim behind this case study is backed by a 43-section technical brief produced from a direct, line-by-line audit of the platform's own source code — this describes software that is built, deployed and running, not a pitch for an idea.",
  ],
};

export const KARPI_CHALLENGES = [
  { icon: "Code2", title: "Not a software company", desc: "Coaching institutes need video, payments, mobile and a multi-tenant admin system to sell courses online — but building any of that from scratch is out of reach for a business whose job is teaching." },
  { icon: "Globe2", title: "Generic LMS platforms don't fit", desc: "Global platforms are priced and built for large enterprises and Western norms — not for Razorpay-based UPI payments and WhatsApp-based student communication as first-class citizens." },
  { icon: "Server", title: "Running a server was never the plan", desc: "The moment an academy has to think about hosting, uptime or infrastructure, its job has quietly changed from 'run a great course' to 'run a server.'" },
  { icon: "Layers", title: "One platform, every academy, no cross-talk", desc: "The only way to serve many academies economically is to share infrastructure — safely, with zero risk of one tenant ever seeing another's data." },
];

export const KARPI_SOLUTION_MODULES = [
  { icon: "LayoutDashboard", title: "Super Admin Portal", desc: "Where I onboard academies, assign plans and monitor the whole platform — client health, billing, support and audit logs — from one back office." },
  { icon: "Users", title: "Client Admin Portal", desc: "Each academy's own operating system: build a course catalog, admit and manage students, run a white-labeled storefront, chat with students in real time." },
  { icon: "GraduationCap", title: "Student Web & Mobile", desc: "Where the learning happens — video with resume and anti-piracy protection, documents, real-time chat, payments and progress, with genuine web/mobile parity." },
  { icon: "Database", title: "One Shared Backend + Database", desc: "A single NestJS backend and one PostgreSQL database, with every academy's data walled off from every other's by database-enforced Row-Level Security." },
];

export const KARPI_JOURNEY = [
  { icon: "Building2", title: "I onboard a new academy", desc: "Assign a subscription plan; branding, settings, usage counters and a public landing page are provisioned automatically the moment it's created." },
  { icon: "LayoutTemplate", title: "The academy builds its course catalog", desc: "Categories, modules and lessons, plus a white-labeled public storefront — logo, colors, testimonials — with no code required." },
  { icon: "UserPlus", title: "A student discovers, signs up, pays", desc: "A genuine Razorpay checkout, not a stub — tenant-scoped self-service enrollment from an admission link." },
  { icon: "PlayCircle", title: "The student learns", desc: "Video lessons with resume position and anti-piracy protection, documents, real-time chat with instructors, progress tracking." },
  { icon: "BarChart3", title: "Usage & revenue roll up automatically", desc: "Every payment, enrollment and completion event feeds the aggregate dashboards both the academy and I actually use." },
  { icon: "Eye", title: "I monitor the whole platform", desc: "One back office view across every tenant on the platform — health, billing status, support tickets and audit logs." },
];

/* ---------- Super Admin Portal ---------- */

export const KARPI_SUPERADMIN_SHOTS: Record<string, { src: string; alt: string; caption: string }[]> = {
  fleet: [
    { src: `${IMG_DIR}/Super-Admin-Login.png`, alt: "Super admin login screen", caption: "Super admin login" },
    { src: `${IMG_DIR}/Dashboard-super-admin.png`, alt: "Super admin platform KPI dashboard", caption: "Platform dashboard — clients, plans, active subscriptions" },
    { src: `${IMG_DIR}/All-Clients-super-admin.png`, alt: "Directory of every academy on the platform", caption: "Client directory — every academy, plan and status" },
    { src: `${IMG_DIR}/Add-Client-super-admin.png`, alt: "Onboarding a new academy as super admin", caption: "Onboarding a new academy" },
  ],
  billing: [
    { src: `${IMG_DIR}/Plans-super-admin.png`, alt: "Subscription plan catalog", caption: "Subscription plan catalog" },
    { src: `${IMG_DIR}/Add-New-Plan-super-admin.png`, alt: "Creating a new subscription plan with pricing and limits", caption: "Creating a plan — pricing and limits" },
    { src: `${IMG_DIR}/Billing-Subscriptions-super-admin.png`, alt: "Billing and subscriptions overview", caption: "Billing & subscriptions overview" },
    { src: `${IMG_DIR}/Overdue-Payments-super-admin.png`, alt: "Overdue payments and grace-period tracking", caption: "Overdue payments & grace-period tracking" },
    { src: `${IMG_DIR}/Send-Enrollment-Form-super-admin.png`, alt: "Sending an academy enrollment invite", caption: "Sending an academy enrollment invite" },
  ],
  analytics: [
    { src: `${IMG_DIR}/Analytics-super-admin-1.png`, alt: "Platform analytics panel — revenue and growth", caption: "Platform analytics — revenue & growth" },
    { src: `${IMG_DIR}/Analytics-super-admin-2.png`, alt: "Platform analytics panel — usage trends", caption: "Platform analytics — usage trends" },
    { src: `${IMG_DIR}/Analytics-super-admin-3.png`, alt: "Platform analytics panel — infrastructure metrics", caption: "Platform analytics — infrastructure view" },
    { src: `${IMG_DIR}/Audit-Logs-super-admin.png`, alt: "Platform-wide audit log of every admin action", caption: "Platform-wide audit log" },
  ],
  ops: [
    { src: `${IMG_DIR}/Operational-support-super-admin.png`, alt: "Operations control surface for suspend, reactivate and plan-change actions", caption: "Operations — suspend, reactivate, plan-change" },
    { src: `${IMG_DIR}/Support-Tickets-super-admin.png`, alt: "Support ticket triage queue", caption: "Support ticket triage" },
    { src: `${IMG_DIR}/Admin-Access-super-admin.png`, alt: "Fine-grained admin permissions and page access", caption: "Fine-grained admin RBAC & page access" },
    { src: `${IMG_DIR}/Add-Admin-User-super-admin.png`, alt: "Adding a back-office admin user", caption: "Adding a back-office admin user" },
  ],
};

export const KARPI_SUPERADMIN_EXPLAIN = [
  { icon: "Building2", title: "Client fleet management", desc: "Onboard academies, and track plan, status and billing health across the whole fleet from one directory." },
  { icon: "CreditCard", title: "Billing & plans", desc: "A tiered plan catalog with per-plan limits, overdue-payment tracking and a scheduled deactivation job for lapsed subscriptions." },
  { icon: "History", title: "Audit-logged everything", desc: "Every plan change, permission change and status transition is independently logged, not just implied." },
  { icon: "ShieldCheck", title: "Fine-grained admin RBAC", desc: "Sub-roles — billing, support, operations, read-only — each seeing only the back-office pages relevant to them." },
];

/* ---------- Client Admin Portal ---------- */

export const KARPI_CLIENTADMIN_SHOTS: Record<string, { src: string; alt: string; caption: string }[]> = {
  courses: [
    { src: `${IMG_DIR}/Login-Client-Admin.png`, alt: "Client admin login screen", caption: "Client admin login" },
    { src: `${IMG_DIR}/Dashboard-client-admin.png`, alt: "Academy dashboard showing usage against plan limits", caption: "Academy dashboard — usage vs. plan limits" },
    { src: `${IMG_DIR}/Course-Management-Client-Admin.png`, alt: "Course catalog management screen", caption: "Course catalog management" },
    { src: `${IMG_DIR}/Create-Course-Step-1-Client-Admin.png`, alt: "Course builder wizard step one", caption: "Course builder — step 1" },
    { src: `${IMG_DIR}/Create-Course-Step-2-Client-Admin.png`, alt: "Course builder wizard step two", caption: "Course builder — step 2" },
    { src: `${IMG_DIR}/Manage-Category-Client-Admin.png`, alt: "Managing course categories", caption: "Managing course categories" },
  ],
  students: [
    { src: `${IMG_DIR}/Admission-Management-Single-Upload-Client-Admin.png`, alt: "Generating a single-student admission link", caption: "Single-student admission link" },
    { src: `${IMG_DIR}/Admission-Management-Bulk-Upload-Client-Admin.png`, alt: "Bulk admission upload for many students at once", caption: "Bulk admission upload" },
    { src: `${IMG_DIR}/users-client-admin.png`, alt: "User directory for the academy", caption: "User directory" },
    { src: `${IMG_DIR}/users-client-admin-1.png`, alt: "User directory detail view", caption: "User directory — detail" },
  ],
  operate: [
    { src: `${IMG_DIR}/Documents-Client-Admin.png`, alt: "Study materials and assignment submission review", caption: "Study materials & assignment review" },
    { src: `${IMG_DIR}/Payment-Management-Client-Admin.png`, alt: "Course pricing and payment management", caption: "Payments & pricing management" },
    { src: `${IMG_DIR}/Chat-Client-Admin.png`, alt: "Real-time cohort chat inbox for the academy", caption: "Real-time cohort chat" },
    { src: `${IMG_DIR}/Analytics-Client-Admin.png`, alt: "Academy-level revenue and enrollment analytics", caption: "Academy analytics" },
    { src: `${IMG_DIR}/Settings-Client-Admin.png`, alt: "White-label branding and CMS settings", caption: "White-label branding & settings" },
    { src: `${IMG_DIR}/Support-Client-Admin.png`, alt: "Submitting a support ticket to the platform team", caption: "Support ticket submission" },
  ],
};

export const KARPI_CLIENTADMIN_EXPLAIN = [
  { icon: "BookOpen", title: "Drag-and-drop course builder", desc: "Categories → modules → lessons, with resumable video upload direct to the CDN." },
  { icon: "Users", title: "Admissions & student roster", desc: "Single and bulk admission links, plus enrollment and payment history per student." },
  { icon: "Palette", title: "White-label storefront", desc: "Logo, colors, testimonials and landing-page copy — genuinely editable without touching code." },
  { icon: "MessageCircle", title: "Real-time chat inbox", desc: "Cohort and direct messaging with students, socket-backed, not polling." },
];

/* ---------- Student Web App ---------- */

export const KARPI_STUDENTWEB_SHOTS = [
  { src: `${IMG_DIR}/Dashboard-Student-App.png`, alt: "Student web dashboard with learning streak and continue-learning list", caption: "Student dashboard — streak & continue learning", aspect: "16/10" },
  { src: `${IMG_DIR}/Course-Student-App.png`, alt: "Enrolled courses with progress on the student web app", caption: "Enrolled courses & progress", aspect: "16/10" },
  { src: `${IMG_DIR}/Documents-Student-App.png`, alt: "Study materials and assignments on the student web app", caption: "Study materials & assignments", aspect: "16/10" },
  { src: `${IMG_DIR}/Mentor-Chat-Student-App.png`, alt: "Real-time chat with instructors on the student web app", caption: "Chat with instructors", aspect: "16/10" },
  { src: `${IMG_DIR}/Payments-Student-App.png`, alt: "Payment history and invoices on the student web app", caption: "Payment history & invoices", aspect: "16/10" },
  { src: `${IMG_DIR}/Profile-Student-App.png`, alt: "Student profile with streak and certificates", caption: "Profile, streak & certificates", aspect: "16/10" },
];

export const KARPI_STUDENTWEB_EXPLAIN = [
  { icon: "PlayCircle", title: "Video with resume & anti-piracy", desc: "Adjustable playback speed, resume-from-last-position, an on-screen watermark and screenshot deterrence." },
  { icon: "CreditCard", title: "Self-serve enrollment & payments", desc: "Free and Razorpay-paid enrollment, with full invoice and payment history." },
  { icon: "FileText", title: "Documents & assignments", desc: "A study-materials library plus a real submit/resubmit workflow." },
  { icon: "Trophy", title: "Streaks, achievements, certificates", desc: "A personalized dashboard with a learning streak and weekly activity view." },
];

/* ---------- Student Mobile App ---------- */

export const KARPI_STUDENTMOBILE_SHOTS = [
  { src: `${IMG_DIR}/Sign-in-Student-app-Mobile.jpeg`, alt: "Student mobile app sign-in screen", caption: "Sign in — biometric-ready" },
  { src: `${IMG_DIR}/Dashboard-Student-App-Mobile.jpeg`, alt: "Student mobile app home dashboard", caption: "Home dashboard" },
  { src: `${IMG_DIR}/Dashboard-Student-App-Mobile-1.jpeg`, alt: "Student mobile app home dashboard, streak detail", caption: "Dashboard — streak detail" },
  { src: `${IMG_DIR}/Mycourse-Student-App-Mobile.jpeg`, alt: "My courses screen on the student mobile app", caption: "My courses" },
  { src: `${IMG_DIR}/Documents-Student-App-Mobile.jpeg`, alt: "Documents and assignments on the student mobile app", caption: "Documents & assignments" },
  { src: `${IMG_DIR}/Chat-Student-App-Mobile.jpeg`, alt: "Chat screen on the student mobile app", caption: "Chat" },
  { src: `${IMG_DIR}/Notification-Student-App-Mobile.jpeg`, alt: "Notification center on the student mobile app", caption: "Notification center" },
  { src: `${IMG_DIR}/Payments-Student-App-Mobile.jpeg`, alt: "Payments and on-device invoices on the student mobile app", caption: "Payments & on-device invoices" },
  { src: `${IMG_DIR}/Profile-Student-App-Mobile.jpeg`, alt: "Profile screen on the student mobile app", caption: "Profile" },
  { src: `${IMG_DIR}/Profile-Student-App-Mobile-1.jpeg`, alt: "Profile screen showing certificates on the student mobile app", caption: "Profile — certificates" },
  { src: `${IMG_DIR}/Profile-Student-App-Mobile-2.jpeg`, alt: "Profile screen showing theme picker on the student mobile app", caption: "Profile — theme picker" },
];

export const KARPI_STUDENTMOBILE_EXPLAIN = [
  { icon: "Fingerprint", title: "Biometric login", desc: "Face/fingerprint sign-in layered on top of a fully token-based session — no shared cookie jar." },
  { icon: "Download", title: "On-device PDFs", desc: "Certificates and invoices generated natively on-device with no server round-trip." },
  { icon: "Smartphone", title: "Genuine feature parity", desc: "Chat, payments, video and documents — built independently for native mobile, not a wrapped web view." },
  { icon: "Bell", title: "Push notifications", desc: "Expo push delivery plus an in-app polling notification center." },
];

/* ---------- Engineering highlights ---------- */

export const KARPI_ENGINEERING = [
  { icon: "ShieldCheck", title: "Multi-tenancy safe by construction", desc: "Tenant isolation is enforced by Postgres Row-Level Security itself, not application convention — a middleware resolves the caller's tenant from their JWT and pins it to the database session on every request." },
  { icon: "RefreshCw", title: "Live storage migration, zero downtime", desc: "Moved video and file storage from AWS S3 to Bunny CDN behind a provider-abstraction interface, migrating asset type by asset type with a per-row provider marker — never blocking feature work on the migration's completion." },
  { icon: "Layers", title: "One API client, two session models", desc: "A single shared Axios client with an adapter interface serves web's cookie-based sessions and mobile's token-based sessions — one auth-recovery algorithm, written once, with zero platform branching in the shared code." },
  { icon: "Eye", title: "Anti-piracy video, built twice", desc: "Screen-recording detection on iOS, FLAG_SECURE on Android, and a moving on-screen watermark rendered independently in a web canvas overlay and a native mobile view — kept in sync with playback on both." },
  { icon: "KeyRound", title: "Refresh-token rotation, done properly", desc: "Every refresh call invalidates the token that was used and issues a new one, stored server-side only as a bcrypt hash — a compromised database dump doesn't hand out usable refresh tokens." },
];

/* ---------- Tech stack ---------- */

export const KARPI_TECH_STACK = {
  frontend: [
    { name: "Next.js 16", meta: "App Router", desc: "Three independent apps — Super Admin, Client Admin and Student Web — on the same App Router conventions." },
    { name: "React 19", meta: "React Compiler", desc: "Functional components with hooks throughout, across all three web frontends." },
    { name: "TypeScript", meta: "strict", desc: "Typed end to end, including the shared API client both web and mobile consume." },
    { name: "Tailwind CSS + Radix UI", meta: "shadcn-style", desc: "A consistent, accessible component system across every admin and student surface." },
    { name: "@karpi/api", meta: "shared package", desc: "A hand-built typed Axios client shared by the web and mobile student apps — one HTTP layer, not two implementations." },
    { name: "Socket.IO client", meta: "real-time chat", desc: "Powers cohort and 1:1 chat on Student Web and Client Admin." },
  ],
  mobile: [
    { name: "Expo (React Native)", meta: "expo-router", desc: "File-based routing, no bare RN CLI or manually configured navigation." },
    { name: "expo-video", meta: "HLS playback", desc: "Native adaptive video playback with resume position and playback-speed control." },
    { name: "expo-secure-store", meta: "token storage", desc: "Access and refresh tokens persisted securely on-device for a fully token-based session." },
    { name: "expo-local-authentication", meta: "biometrics", desc: "Biometric sign-in layered over the standard login flow." },
    { name: "expo-print", meta: "on-device PDF", desc: "Certificates and invoices rendered natively on-device." },
  ],
  backend: [
    { name: "NestJS", meta: "18 modules", desc: "One well-modularized monolith — a single process, a single deploy — rather than a microservices fleet." },
    { name: "PostgreSQL + TypeORM", meta: "50 tables · 64 migrations", desc: "Migration-driven schema with Row-Level Security enforcing tenant isolation at the database layer itself." },
    { name: "Razorpay", meta: "orders + mandates", desc: "One-time orders and recurring subscription mandates, webhook-verified." },
    { name: "Bunny Stream + Storage", meta: "video / CDN", desc: "Migrated live from AWS S3 behind a provider-abstraction layer, with zero downtime." },
    { name: "WhatsApp Business API + AWS SES", meta: "messaging", desc: "WhatsApp for enrollment invites, SES for transactional email." },
  ],
  infra: [
    { name: "Docker", meta: "multi-stage builds", desc: "Every one of the four applications and the backend has its own multi-stage Dockerfile." },
    { name: "GitHub Actions", meta: "CI/CD", desc: "Build → dependency audit → container vulnerability scan → push → deploy, per repository." },
    { name: "AWS EC2 + Systems Manager", meta: "deployment", desc: "One instance per application, deployed via scripted SSM commands — lean by design, sized for the platform's actual scale." },
  ],
};

/* ---------- Key features ---------- */

export const KARPI_KEY_FEATURES = [
  { icon: "Database", title: "Real multi-tenant isolation", desc: "Not a convention — an enforced Postgres Row-Level Security policy, at the database layer." },
  { icon: "CreditCard", title: "Working payments & subscriptions", desc: "Razorpay one-time orders and recurring mandates, webhook-verified, with automatic lapse handling." },
  { icon: "Video", title: "Custom video learning platform", desc: "Resumable uploads, adaptive streaming, resume position and anti-piracy deterrence, built for web and mobile." },
  { icon: "CloudCog", title: "Zero-downtime infra migration", desc: "AWS S3 to Bunny CDN, behind a provider-abstraction layer designed for exactly this transition." },
  { icon: "MessageCircle", title: "Real-time chat", desc: "1:1 and cohort messaging over Socket.IO, with an HTTP-polling fallback on mobile." },
  { icon: "Palette", title: "White-label CMS", desc: "Every academy runs its own branded storefront, provisioned automatically the moment it's created." },
  { icon: "ShieldCheck", title: "Audit-logged admin permissions", desc: "Fine-grained, per-page permissions for my own back-office team, with a full audit trail." },
  { icon: "Share2", title: "Shared typed API client", desc: "Web and mobile share one HTTP layer and one set of endpoint definitions — no duplicated logic." },
];

/* ---------- Results ---------- */

export const KARPI_RESULTS = [
  { icon: "Rocket", title: "An academy live in a day", desc: "A branded LMS — web and mobile — without the academy ever having to think about a server." },
  { icon: "LayoutDashboard", title: "One back office, every tenant", desc: "I manage the entire academy fleet — health, billing, support — from a single platform dashboard." },
  { icon: "Lock", title: "Database-enforced isolation", desc: "Tenant data is walled off by Postgres itself, not by application code remembering to filter correctly." },
  { icon: "Smartphone", title: "True web/mobile parity", desc: "Resume position, chat, payments and certificates work the same way on both platforms." },
  { icon: "RefreshCw", title: "Storage migrated live", desc: "Moved from AWS S3 to Bunny CDN asset type by asset type, with no downtime and no feature freeze." },
  { icon: "ShieldCheck", title: "Security as an ongoing discipline", desc: "I run my own architecture and security reviews on the platform proactively, catching and prioritizing gaps before they reach a customer." },
  { icon: "Layers", title: "One deployable backend", desc: "18 cleanly separated modules in a single process — faster to build and operate than a distributed system I'd have had to run myself." },
  { icon: "GitBranch", title: "Shipped end-to-end, solo", desc: "Product architecture, backend, four production frontends and the infrastructure that deploys them — all one person." },
];

/* ---------- Gallery ---------- */

export const KARPI_GALLERY = [
  { src: `${IMG_DIR}/Dashboard-super-admin.png`, alt: "Super Admin dashboard", caption: "Super Admin Dashboard", size: "lg" },
  { src: `${IMG_DIR}/Analytics-super-admin-2.png`, alt: "Platform analytics", caption: "Platform Analytics", size: "sm" },
  { src: `${IMG_DIR}/Course-Management-Client-Admin.png`, alt: "Course management", caption: "Course Management", size: "sm" },
  { src: `${IMG_DIR}/Dashboard-client-admin.png`, alt: "Client Admin dashboard", caption: "Client Admin Dashboard", size: "lg" },
  { src: `${IMG_DIR}/Mentor-Chat-Student-App.png`, alt: "Real-time chat", caption: "Real-Time Chat", size: "sm" },
  { src: `${IMG_DIR}/Payments-Student-App.png`, alt: "Student payments", caption: "Student Payments", size: "sm" },
];

/* ---------- Closing ---------- */

export const KARPI_CLOSING = {
  heading: "One engineer, four applications, one platform.",
  paragraphs: [
    "Karpi replaced the alternative every small coaching institute actually faces — cobbling together five vendors, or not going online at all — with one branded, ready-to-use LMS the academy can run from day one, while I operate the shared infrastructure, billing and platform operations centrally.",
    "Every layer of this build — product architecture, the 50-table schema, the NestJS backend, four separate production frontends and the Docker/CI-CD/AWS infrastructure that deploys them — was designed and built by me, end to end, including the tenant-isolation model I'm proudest of: Postgres itself enforcing that one academy can never see another's data.",
    "The platform is live, processing real payments, and still growing — I run my own architecture and security reviews as it does, treating hardening as an ongoing discipline rather than a one-time checkbox.",
  ],
};
