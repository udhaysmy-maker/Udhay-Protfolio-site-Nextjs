const IMG_DIR = "/case-studies/mitroo";

export const MIT_BRAND = {
  name: "Mitróo",
  domain: "troo.u2verse.com",
  tagline: "Offline-first academy management, in your pocket.",
};

export const MIT_HERO = {
  kicker: "Product Case Study · Android App",
  title: "An academy management app that works with zero signal.",
  subtitle:
    "Mitróo is an offline-first Android app for running a coaching academy — students, attendance and fees — built on a real SQLite database that lives on the phone, with encrypted backups to the owner's own Google Drive. A solo build: product, React client, framework-free PHP API, MySQL schema and Play Store billing, end to end.",
  badges: ["React 18.3 + Capacitor", "SQLite (WebAssembly)", "PHP 8 REST API", "MySQL", "Google Play Billing"],
  meta: [
    { label: "Platform", value: "Android · Capacitor 8" },
    { label: "Role", value: "Solo builder — product, app & backend" },
    { label: "Data model", value: "Offline-first, on-device SQLite" },
    { label: "Pricing", value: "₹250 one-time · Google Play Billing" },
  ],
  shot: { src: `${IMG_DIR}/dashboard.jpeg`, alt: "Mitróo dashboard screen", caption: "Dashboard — active students, attendance and fees at a glance" },
};

export const MIT_OVERVIEW = {
  kicker: "Project Overview",
  heading: "A real database on the phone, not a wrapper around a spreadsheet.",
  paragraphs: [
    "Mitróo is a single-tenant Android app — one Google Play install maps to one business account, one owner, no staff roles and no admin console. It exists to replace the notebook and the spreadsheet that most small coaching academies still run on.",
    "The client is a React 18.3.1 + TypeScript app built with Vite and packaged as a native Android app through Capacitor. The core decision that shapes everything else: SQLite itself, compiled to WebAssembly, runs inside the app — so attendance, students and fees are stored in a real relational database on the device, not just cached JSON.",
    "A framework-free PHP 8 REST API and a 9-table MySQL database sit behind it, handling authentication, subscription billing and encrypted cloud backups — but the day-to-day workflow of registering a student, marking attendance or logging a fee never has to touch the network at all.",
  ],
};

export const MIT_ROLE = [
  { n: "01", title: "Application Architecture", desc: "Designed the offline-first split — an on-device SQLite database for daily workflows, a framework-free PHP API for everything that has to live on a server." },
  { n: "02", title: "UI & Interaction Design", desc: "Designed all 14 screens and the 5-tab bottom navigation, including low-end-device performance gates for animation and list rendering." },
  { n: "03", title: "Backend API", desc: "Built the PHP 8 REST API by hand — 19 routes across 8 controllers, PDO against a 9-table MySQL schema, no ORM or migration tool." },
  { n: "04", title: "Authentication", desc: "Implemented the email-OTP → bcrypt-hashed PIN → hand-rolled JWT session flow, plus optional fingerprint biometric unlock." },
  { n: "05", title: "Cloud Backup Pipeline", desc: "Built the AES-256-CBC encrypted backup flow to a per-user Google Drive folder, with a 12-hour client-driven, server-enforced cadence." },
  { n: "06", title: "Billing Integration", desc: "Integrated Google Play Billing for a non-consumable lifetime purchase, verified server-side against the Android Publisher API." },
  { n: "07", title: "Native Build & Deployment", desc: "Packaged the React client as a native Android app with Capacitor and shipped it to Google Play." },
  { n: "08", title: "Testing", desc: "Validated the offline data layer, sync behavior and billing edge cases by hand across low- and high-end Android devices." },
];

export const MIT_CHALLENGE = [
  {
    problem: "Attendance and fee records live in a notebook or a spreadsheet, with no backup if the phone or the book is lost.",
    solution: "A client-side SQLite database, compiled to WebAssembly, gives every academy a real, structured, offline-first database on the phone itself — no dependency on a signal to keep working.",
    impact: "Faster daily operations — attendance and fees get logged the moment they happen, offline.",
  },
  {
    problem: "Spreadsheet tools require a live connection and manual discipline to keep records safe and current.",
    solution: "An automatic, AES-256-CBC encrypted backup to the owner's own Google Drive runs every 12 hours, client-driven with a server-enforced minimum interval.",
    impact: "Lower data-loss risk — the owner's records survive a lost, damaged or replaced phone.",
  },
  {
    problem: "Following up on an unpaid fee means digging through a register for a phone number, then dialing manually.",
    solution: "A one-tap WhatsApp deep link sits directly on a student's fee record.",
    impact: "Frictionless follow-up — collecting a pending fee is a single tap, not a lookup-and-dial.",
  },
  {
    problem: "Moving to a new phone, or onboarding an academy that already has a spreadsheet, means retyping every student by hand.",
    solution: "Built-in CSV bulk import and export, plus a downloadable template, moves a full roster in or out in one action.",
    impact: "Lower switching cost — a full student roster moves in minutes, not hours.",
  },
];

export const MIT_JOURNEY = [
  { n: "01", title: "Register the business", desc: "The owner signs up with a business email — one account, one device, one role." },
  { n: "02", title: "Verify with a one-time code", desc: "A 6-digit OTP, valid for 5 minutes, is sent by email to confirm the account." },
  { n: "03", title: "Set a 4-digit PIN", desc: "The PIN is bcrypt-hashed before storage and becomes the everyday unlock, with optional fingerprint biometric on top." },
  { n: "04", title: "Configure the academy", desc: "Categories, Batches and Timings are defined once, up front, then reused across every student record." },
  { n: "05", title: "Register students", desc: "Personal and academy info is captured per student and written straight to the on-device SQLite database." },
  { n: "06", title: "Run daily attendance", desc: "Present/Absent is marked against the live roster, entirely offline, with a running tally on screen." },
  { n: "07", title: "Collect and log fees", desc: "A payment is recorded with an amount and mode, and the daily total updates instantly." },
  { n: "08", title: "Check the Dashboard", desc: "Active students, today's attendance and this month's fees are visible at a glance." },
  { n: "09", title: "Export or import in bulk", desc: "A full roster or a day's fee sheet moves out as CSV — or a new one moves in — via the native Android share sheet." },
  { n: "10", title: "Back up automatically", desc: "Every 12 hours, an encrypted snapshot of the whole database is pushed to the owner's own Google Drive." },
  { n: "11", title: "Move to a new phone, or return after a break", desc: "The latest backup restores in one action, and the owner picks up exactly where they left off." },
];

export const MIT_FEATURES = [
  { icon: "ShieldCheck", title: "Authentication & Device Security", desc: "Email OTP, a bcrypt-hashed 4-digit PIN, and optional fingerprint unlock, wrapped in a hand-rolled JWT session.", builtWith: "capacitor-native-biometric · bcrypt · HMAC-SHA256 JWT" },
  { icon: "Users", title: "Offline Student Registry", desc: "A full student roster that reads and writes to an on-device SQLite database — works with zero signal.", builtWith: "sql.js (SQLite via WebAssembly) · localStorage persistence" },
  { icon: "CalendarCheck", title: "Daily Attendance", desc: "Present/Absent marked against the live roster with a running tally, no connectivity required.", builtWith: "SQLite attendance_records table · hand-rolled list virtualization" },
  { icon: "IndianRupee", title: "Fee Collection & Reporting", desc: "Log a payment, pick a mode, and watch the daily and monthly totals update instantly.", builtWith: "SQLite fee_transactions table · CSV export" },
  { icon: "CloudUpload", title: "Cloud Backup & Restore", desc: "An AES-256-CBC encrypted snapshot of the whole database, pushed to the owner's own Google Drive every 12 hours.", builtWith: "google/apiclient (PHP) · Google Drive API · per-user folder" },
  { icon: "FileSpreadsheet", title: "CSV Bulk Import / Export", desc: "Move a full student roster or a fee sheet in or out in one action, with a downloadable template.", builtWith: "Client-side CSV parsing · native Android share sheet" },
  { icon: "LayoutGrid", title: "Academy Taxonomy", desc: "Categories, Batches and Timings are defined once, then reused across every student record.", builtWith: "SQLite lookup tables · Manage Academy Setup screen" },
  { icon: "CreditCard", title: "Subscription & In-App Purchase", desc: "A ₹250 one-time, lifetime unlock through Google Play Billing, verified server-side.", builtWith: "cordova-plugin-purchase · Android Publisher API verification" },
  { icon: "MessageCircle", title: "WhatsApp Quick Contact", desc: "A one-tap deep link from a student record straight into WhatsApp, for fee follow-ups.", builtWith: "Native WhatsApp deep linking" },
  { icon: "LifeBuoy", title: "Customer Support Channel", desc: "An in-app support form that emails the owner's message straight to the team.", builtWith: "PHPMailer over SMTP" },
];

// Screens Showcase — every one of the 22 real screenshots, grouped by category, each used exactly once.
export const MIT_SCREENS = {
  authentication: [
    { file: "pin-entry.jpeg", src: `${IMG_DIR}/pin-entry.jpeg`, alt: "Mitróo PIN lock screen", title: "PIN Lock", desc: "The everyday unlock screen — a 4-digit PIN keypad with an optional fingerprint shortcut." },
    { file: "reset-pin.jpeg", src: `${IMG_DIR}/reset-pin.jpeg`, alt: "Mitróo forgot PIN screen", title: "Forgot / Reset PIN", desc: "Recovery flow — the owner enters their registered email to receive a reset code." },
  ],
  dashboard: [
    { file: "dashboard.jpeg", src: `${IMG_DIR}/dashboard.jpeg`, alt: "Mitróo dashboard screen", title: "Dashboard", desc: "Active students, today's attendance and this month's fees, plus quick-access tiles into every core workflow." },
  ],
  students: [
    { file: "register-personal-info.jpeg", src: `${IMG_DIR}/register-personal-info.jpeg`, alt: "Register student — personal info", title: "Register Student — Personal Info", desc: "First name, last name, mobile, email and date of birth for a new student." },
    { file: "register-academy-info.jpeg", src: `${IMG_DIR}/register-academy-info.jpeg`, alt: "Register student — academy info", title: "Register Student — Academy Info", desc: "Gender, Category, Batch and Timing selection, with a note field and Save & Add Another." },
    { file: "students-menu.jpeg", src: `${IMG_DIR}/students-menu.jpeg`, alt: "Students list with context menu", title: "Students List — Actions", desc: "Per-student context menu — Edit, Mark Inactive or Delete, without leaving the list." },
    { file: "student-detail.jpeg", src: `${IMG_DIR}/student-detail.jpeg`, alt: "Student detail modal", title: "Student Detail", desc: "Full record view — mobile, email, date of birth, gender, category, batch and timing." },
    { file: "edit-student.jpeg", src: `${IMG_DIR}/edit-student.jpeg`, alt: "Edit student form", title: "Edit Student", desc: "The registration form, pre-filled, for updating an existing student's details." },
    { file: "delete-student.jpeg", src: `${IMG_DIR}/delete-student.jpeg`, alt: "Delete student confirmation", title: "Delete Student", desc: "A confirmation step that guards against accidentally losing a student's record." },
    { file: "students-export.jpeg", src: `${IMG_DIR}/students-export.jpeg`, alt: "Students list export share sheet", title: "Students — Export", desc: "The native Android share sheet, triggered to export the full roster as a CSV file." },
  ],
  attendance: [
    { file: "attendance.jpeg", src: `${IMG_DIR}/attendance.jpeg`, alt: "Attendance marking screen", title: "Attendance", desc: "Mark Present or Absent against the live roster, with a running Present / Absent / Unmarked tally." },
  ],
  fees: [
    { file: "fees.jpeg", src: `${IMG_DIR}/fees.jpeg`, alt: "Fees daily view", title: "Fees — Daily View", desc: "The day's total collected, every transaction logged, and a floating action button to add another." },
    { file: "add-fee.jpeg", src: `${IMG_DIR}/add-fee.jpeg`, alt: "Add fee modal", title: "Add Fee", desc: "Pick a student, enter the amount, choose a payment mode — logged in seconds." },
    { file: "fees-export.jpeg", src: `${IMG_DIR}/fees-export.jpeg`, alt: "Fees export share sheet", title: "Fees — Export", desc: "The native share sheet, triggered to export a dated CSV of the day's fee transactions." },
  ],
  settings: [
    { file: "settings.jpeg", src: `${IMG_DIR}/settings.jpeg`, alt: "Settings screen", title: "Settings", desc: "Profile details plus links into Import Data, Backup & Restore, Academy Setup, Subscription and Support." },
    { file: "academy-setup.jpeg", src: `${IMG_DIR}/academy-setup.jpeg`, alt: "Manage academy setup screen", title: "Manage Academy Setup", desc: "Where Categories, Batches and Timings are created and edited for the whole academy." },
    { file: "import-data.jpeg", src: `${IMG_DIR}/import-data.jpeg`, alt: "Import data screen", title: "Import Data", desc: "Import a CSV file, export the full student list, or download a ready-made CSV template." },
  ],
  backup: [
    { file: "backup-restore.jpeg", src: `${IMG_DIR}/backup-restore.jpeg`, alt: "Backup and restore screen", title: "Backup & Restore", desc: "Cloud backup status and a one-tap Restore Latest action." },
  ],
  support: [
    { file: "support.jpeg", src: `${IMG_DIR}/support.jpeg`, alt: "Customer support screen", title: "Customer Support", desc: "A support-ticket composer that emails the owner's message straight to the team." },
  ],
  legalHelp: [
    { file: "help-guide.jpeg", src: `${IMG_DIR}/help-guide.jpeg`, alt: "Mitróo help guide website", title: "Mitróo Help Guide", desc: "The mobile help site at troo.u2verse.com — Getting Started, Login, Free vs Pro, and a walkthrough of every core screen." },
    { file: "privacy-policy.jpeg", src: `${IMG_DIR}/privacy-policy.jpeg`, alt: "Privacy policy page", title: "Privacy Policy", desc: "The published privacy policy, effective 28 Feb 2026." },
    { file: "terms-conditions.jpeg", src: `${IMG_DIR}/terms-conditions.jpeg`, alt: "Terms and conditions page", title: "Terms & Conditions", desc: "The published terms of service governing use of the app." },
  ],
};

export const MIT_ARCHITECTURE = [
  { icon: "Smartphone", title: "Mobile App", desc: "A React 18 + TypeScript client, packaged as a native Android app via Capacitor 8." },
  { icon: "Database", title: "On-Device SQLite", desc: "SQLite compiled to WebAssembly (sql.js), serialized into a single localStorage key — the offline system of record." },
  { icon: "Server", title: "PHP REST API", desc: "A framework-free PHP 8 API — 19 hand-routed endpoints across 8 controllers, no ORM." },
  { icon: "HardDrive", title: "MySQL", desc: "9 tables on the server side — users, devices, plans, subscriptions, backups and more." },
  { icon: "CloudCog", title: "Google Drive & Play Billing", desc: "Encrypted backups via the Google Drive API, and purchase verification via the Android Publisher API." },
];

export const MIT_ENGINEERING_HIGHLIGHTS = [
  { icon: "WifiOff", title: "Offline-first by construction", desc: "Not \"offline-tolerant\" — the entire core workflow works before any network call succeeds." },
  { icon: "Server", title: "Framework-free PHP backend", desc: "No Laravel or Symfony — a deliberately small, auditable footprint of 19 routes across 8 controllers." },
  { icon: "Database", title: "Client-side SQLite via WebAssembly", desc: "A real relational database compiled to run inside the WebView, serialized into a single localStorage key." },
  { icon: "RefreshCw", title: "Self-healing local database", desc: "A foreign-key violation triggers an automatic wipe-and-reinitialize instead of a crash." },
  { icon: "ArrowRightLeft", title: "Legacy-data migration", desc: "First launch after an update silently migrates any pre-SQLite localStorage JSON into the new schema." },
  { icon: "ShieldCheck", title: "Server-verified billing", desc: "Every purchase is re-checked against the Android Publisher API and auto-acknowledged — the client's own success event is never trusted alone." },
  { icon: "Network", title: "Multi-host API failover", desc: "Requests race across multiple hosts with a 20-second timeout, so a single DNS or server hiccup can't strand the app." },
  { icon: "KeyRound", title: "Hand-rolled JWT sessions", desc: "No external JWT library — HMAC-SHA256 signing and verification implemented directly against a 24-hour session model." },
];

export const MIT_TECH_CHALLENGES = [
  { title: "Offline Data Layer", challenge: "Give a mobile web app a real, relational, offline database without a native SDK.", approach: "Compile SQLite itself to WebAssembly (sql.js) and run it inside the Capacitor WebView.", result: "Three real tables — students, attendance_records, fee_transactions — persisted as a serialized blob in localStorage, with self-healing on corruption." },
  { title: "Performance on Low-End Hardware", challenge: "Android devices in this market span multiple hardware generations, and a laggy list kills trust in the product.", approach: "Detect device capability at runtime (navigator.hardwareConcurrency / deviceMemory) and gate animations accordingly, plus hand-roll list virtualization for Students, Attendance and Fees.", result: "Long rosters stay smooth even on entry-level devices." },
  { title: "Billing Edge Cases", challenge: "A client-reported \"purchase successful\" event can't be trusted on its own — Play purchases can fail to acknowledge or be replayed.", approach: "Verify every purchase server-side against the Android Publisher API before unlocking anything, with auto-acknowledgement built in.", result: "The lifetime unlock can't be spoofed from the client." },
  { title: "Authentication State", challenge: "Balance a lightweight, hand-rolled auth stack against real security, without the overhead of a full auth provider.", approach: "OTP → bcrypt-hashed PIN → hand-rolled HMAC-SHA256 JWT, with a fixed 24-hour expiry and optional biometric unlock layered on top.", result: "A session model with no external dependency — at the cost of no refresh-token rotation, a documented trade-off rather than an oversight." },
  { title: "Native Integration", challenge: "Ship a genuinely native-feeling Android experience from a web codebase.", approach: "Capacitor wraps the React client, with native plugins for biometrics (capacitor-native-biometric) and in-app purchases (cordova-plugin-purchase).", result: "Fingerprint unlock and Play Billing behave like native features, not web shims." },
  { title: "Backend Design Constraints", challenge: "Keep the server side simple enough for one person to operate, without an ORM, migration tool or framework.", approach: "Framework-free PHP 8 with PDO, 19 hand-routed endpoints across 8 controllers, and 9 explicitly-designed MySQL tables.", result: "A backend with a small, auditable surface area — every route and query is traceable by hand." },
];

export const MIT_PERFORMANCE = [
  { icon: "Rows3", title: "Hand-rolled list virtualization", desc: "Only the rows actually on screen are rendered.", where: "Students, Attendance and Fees lists" },
  { icon: "Gauge", title: "Low-end device detection", desc: "Animation is disabled or simplified on weaker hardware.", where: "Gated by navigator.hardwareConcurrency / deviceMemory" },
  { icon: "Search", title: "Debounced search", desc: "Cuts redundant re-renders while typing.", where: "220ms debounce across search inputs" },
  { icon: "Cpu", title: "Memoization", desc: "Avoids recomputing expensive derived values on every render.", where: "Component-level React memoization" },
  { icon: "Zap", title: "Optimistic UI", desc: "The interface updates before the server confirms.", where: "Attendance and fee actions" },
  { icon: "Network", title: "Multi-host API failover", desc: "A single bad host doesn't stall the app.", where: "Requests race across hosts with a 20s timeout" },
  { icon: "Save", title: "Serialized single-key persistence", desc: "One read/write instead of many.", where: "The entire SQLite database, persisted as one localStorage key" },
];

// Deliberately scoped to what's verified solid — see case-study note on responsible disclosure.
export const MIT_SECURITY = [
  { icon: "Mail", title: "OTP-gated registration", desc: "Every new account is verified with a 6-digit, time-boxed (5-minute) one-time code before it can do anything." },
  { icon: "KeyRound", title: "PIN, not a password", desc: "Day-to-day unlock uses a 4-digit PIN, hashed with bcrypt before it ever touches storage." },
  { icon: "Fingerprint", title: "Optional biometric unlock", desc: "Fingerprint unlock layers on top of the PIN via capacitor-native-biometric, on devices that support it." },
  { icon: "Lock", title: "Encrypted cloud backups", desc: "Every backup pushed to Google Drive is AES-256-CBC encrypted before it leaves the device." },
  { icon: "ShieldCheck", title: "Server-verified purchases", desc: "Every Google Play purchase is independently re-checked against the Android Publisher API — the client's own success event is never trusted alone." },
  { icon: "Signature", title: "Signed sessions", desc: "Every session is a JWT, signed and verified with HMAC-SHA256, with a fixed 24-hour expiry." },
  { icon: "Gauge", title: "Rate-limited verification", desc: "OTP verification attempts are capped, so a code can't be brute-forced." },
];

export const MIT_TECH_STACK = {
  frontend: [
    { name: "React", meta: "18.3.1", desc: "Core UI library driving all 14 screens." },
    { name: "TypeScript", meta: "5.8.3", desc: "Type safety across the entire client codebase." },
    { name: "Vite", meta: "5.4.19", desc: "Build tooling and dev server." },
    { name: "Capacitor", meta: "8.0.2", desc: "Wraps the React client as a native Android app." },
    { name: "react-router-dom", meta: "6.30.1", desc: "Client-side routing across every screen." },
    { name: "Tailwind CSS", meta: "3.4.17", desc: "Utility-first styling." },
    { name: "shadcn/ui + Radix", meta: "~46 primitives", desc: "Accessible component primitives underlying the UI." },
    { name: "Framer Motion", meta: "12.33.0", desc: "Screen and micro-interaction animation." },
    { name: "sql.js", meta: "1.13.0", desc: "SQLite compiled to WebAssembly — the on-device database engine." },
    { name: "capacitor-native-biometric", meta: "4.2.2", desc: "Native fingerprint unlock." },
    { name: "cordova-plugin-purchase", meta: "13.13.0", desc: "Google Play Billing integration." },
  ],
  backend: [
    { name: "PHP", meta: "^8.0 / ^8.1", desc: "Framework-free REST API — 19 routes across 8 controllers." },
    { name: "MySQL", meta: "9 tables", desc: "Server of record — users, devices, plans, subscriptions, backups and more." },
    { name: "google/apiclient", meta: "v2.19.0", desc: "Google Drive API integration for encrypted backups." },
    { name: "PHPMailer", meta: "v7.0.2", desc: "Transactional email — OTP codes and support tickets, over SMTP." },
  ],
};

export const MIT_RESULTS = [
  { before: "Attendance and fees tracked in a notebook or spreadsheet, with no backup.", after: "A structured, offline-first database with automatic 12-hourly encrypted backups." },
  { before: "No visibility into cash position without manually totalling a register.", after: "A live Dashboard showing today's attendance and this month's fees at a glance." },
  { before: "Losing a phone meant losing every student record.", after: "A one-tap restore from the owner's own encrypted Google Drive backup." },
  { before: "Chasing an unpaid fee meant finding a number and dialing manually.", after: "A one-tap WhatsApp deep link straight from the student's fee record." },
  { before: "Onboarding a new academy meant retyping every student by hand.", after: "A full roster moves in via CSV import in minutes." },
  { before: "No sustainable way to monetize the product.", after: "A server-verified, one-time Google Play purchase — ₹250 for a lifetime unlock." },
];

export const MIT_ACHIEVEMENTS = [
  { k: "14", v: "frontend screens" },
  { k: "19", v: "backend routes" },
  { k: "8", v: "controllers" },
  { k: "9", v: "MySQL tables" },
  { k: "3", v: "on-device SQLite tables" },
  { k: "12h", v: "auto-backup interval" },
  { k: "₹250", v: "one-time lifetime unlock" },
  { k: "1", v: "solo builder, end to end" },
];

export const MIT_CLOSING = {
  heading: "A real database in your pocket, not just an app.",
  paragraphs: [
    "Mitróo started from a simple observation: most small academies run on a notebook, a spreadsheet, or a memory that only the owner has. That's fragile the moment a phone is lost, a page is torn, or the owner is unreachable.",
    "Building it offline-first meant the hard problem wasn't the UI — it was giving a web-based mobile app a real, structured, relational database that works with zero signal, then keeping that data safe with encrypted, automatic backups the owner never has to think about.",
    "It shipped as a solo build — product design, the React client, the framework-free PHP API, the MySQL schema, native Android packaging and Play Store billing — end to end, and is live on Google Play today.",
  ],
};
