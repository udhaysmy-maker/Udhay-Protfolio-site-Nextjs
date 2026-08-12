/**
 * Content for the PB Art Academy case study (/work/pb-art-academy-case-study).
 * Every fact here is sourced from the client's Technical Brief or a real screenshot.
 * Screenshot files live in /public/case-studies/pb-art-academy/.
 */

const IMG_DIR = "/case-studies/pb-art-academy";

export const PB_BRAND = {
  name: "PB Art Academy",
  tagline: "Management Platform",
  domain: "pbartacademy.com",
  // No logo file provided yet — drop one at /public/case-studies/pb-art-academy/logo.png
  logo: { src: undefined as string | undefined, file: `${IMG_DIR}/logo.png` },
};

export const PB_HERO = {
  kicker: "Case Study",
  title: "PB Art Academy Management Platform",
  subtitle:
    "A bespoke management platform built to digitise every part of running an art academy — enrolment, attendance, performance, fees and staff — into one role-protected system.",
  shot: {
    src: `${IMG_DIR}/dashboard-kpi-overview.png`,
    alt: "PB Art Academy owner dashboard with KPI tiles",
    caption: "Owner dashboard — enrolments, attendance and fees at a glance",
  },
};

export const PB_SUMMARY = [
  { label: "Industry", value: "Art Education" },
  { label: "Technology", value: "React 19 · PHP REST API · MySQL" },
  { label: "User Roles", value: "4 — Owner, Admin, Manager, Instructor" },
  { label: "Core Modules", value: "11" },
  { label: "Hosting", value: "Hostinger · pbartacademy.com" },
  { label: "Timezone", value: "Asia/Kolkata (IST +05:30)" },
];

export const PB_ABOUT = {
  kicker: "About the Client",
  heading: "A growing art academy, outgrowing spreadsheets.",
  paragraphs: [
    "PB Art Academy runs structured art education across multiple disciplines — sketching, watercolour, oil painting, acrylic painting, figure drawing and digital art — organised into levels and weekly batches, with a roster of instructors each responsible for their own students.",
    "As the academy scaled to nearly 200 active students across multiple weekly batches and six instructors, the operational load — admissions, attendance, fee collection, instructor coordination and progress tracking — outgrew what paper registers and spreadsheets could reliably hold.",
    "The brief was to replace every one of those manual workflows with a single, role-protected platform: one system every staff member logs into, sees only what their role permits, and where the owner can see the whole business — students, money and performance — in one place.",
  ],
};

export const PB_CHALLENGES = [
  { icon: "ClipboardList", title: "Paper attendance", desc: "Daily attendance recorded on paper per batch, with no easy way to see patterns or absentee trends across the academy." },
  { icon: "Receipt", title: "Manual fee tracking", desc: "Fee collection, dues and discounts tracked by hand — reconciling who had paid, and who hadn't, was slow and error-prone." },
  { icon: "Database", title: "No centralized records", desc: "Student details, guardian contacts and enrolment history scattered across registers and spreadsheets instead of one source of truth." },
  { icon: "TrendingUp", title: "No performance tracking", desc: "No structured way to track each student's progress through the syllabus, art by art, level by level." },
  { icon: "Users", title: "Staff coordination", desc: "No shared system for assigning students to instructors, or seeing who reviewed what, and when." },
  { icon: "MessageCircle", title: "Manual communication", desc: "Birthday wishes and fee reminders sent one by one, with no templates and no record of what was sent." },
  { icon: "BarChart3", title: "No analytics", desc: "No visibility into growth, retention or attendance trends without manually tallying registers by hand." },
  { icon: "FileBarChart", title: "No financial reporting", desc: "Income, expenses and cash position lived in disconnected notebooks with no single ledger view." },
];

export const PB_SOLUTION_MODULES = [
  { icon: "LayoutDashboard", title: "Dashboard & Analytics", desc: "KPI tiles, trend charts and drill-down reports for the Owner and Manager roles, updated in real time." },
  { icon: "Users", title: "Student Management", desc: "Full CRUD student records with batch and category assignment, photo capture and active/inactive status." },
  { icon: "Wallet", title: "Finance", desc: "Fee collection, discounts, expense recording and a live ledger — replacing every manual cash register." },
  { icon: "CalendarCheck", title: "Attendance", desc: "Daily digital attendance per batch, with date-range reports and summary stats." },
  { icon: "Sparkles", title: "Performance", desc: "Art-by-art progress tracking, scoring, leaderboards and the syllabus reference, grouped in one tab set." },
  { icon: "Briefcase", title: "Employees", desc: "Staff records, attendance, salary calculation and staff-to-student assignment in one view." },
  { icon: "MessageCircle", title: "WhatsApp", desc: "Template-driven birthday wishes and fee reminders, triggered directly from student and staff records." },
  { icon: "ShieldCheck", title: "Audit Log", desc: "A complete, queryable trail of every write operation — user, role, action, entity, IP and timestamp." },
];

export const PB_DASHBOARD_SHOTS = [
  {
    src: `${IMG_DIR}/dashboard-kpi-overview.png`,
    alt: "Owner dashboard with 10 KPI tiles covering enrolment, attendance and fees",
    caption: "Dashboard — 1,248 total enrolments since 2017, 186 active students, 172 present today",
    aspect: "16/10",
  },
  {
    src: `${IMG_DIR}/finance-income-vs-account.png`,
    alt: "Income cash vs account chart, profit/loss month-on-month, and staff workload analytics",
    caption: "Income split, profit/loss MOM, activity trend and staff workload — 12 active staff",
    aspect: "16/10",
  },
  {
    src: `${IMG_DIR}/finance-analysis.png`,
    alt: "Financial analysis charts: fees vs expense trend, opening vs closing balance",
    caption: "Financial analysis — fees vs expense trend, opening vs closing balance movement",
    aspect: "16/10",
  },
  {
    src: `${IMG_DIR}/attendance-fee-trends.png`,
    alt: "Attendance day trend and daily fees paid vs expense count charts",
    caption: "Attendance day trend, daily fees paid and level upgrade tracking",
    aspect: "16/10",
  },
  {
    src: `${IMG_DIR}/student-growth-retention.png`,
    alt: "Student growth and retention charts: new joins vs total, active vs inactive",
    caption: "Student growth & retention — 117 new joins this year, active vs inactive trend",
    aspect: "16/10",
  },
];

export const PB_DASHBOARD_EXPLAIN = [
  { icon: "Gauge", title: "KPI tiles", desc: "Enrolments, active students, admissions, attendance and fee status surfaced the moment the Owner logs in." },
  { icon: "LineChart", title: "Trend charts", desc: "Month-on-month fees, expenses and profit/loss, plus weekly activity trend lines for engagement." },
  { icon: "Users2", title: "Student growth", desc: "New joins vs total students, and active-vs-inactive movement, tracked month by month for 2026." },
  { icon: "Wallet2", title: "Financial trends", desc: "Cash vs account income split, opening/closing balance movement and fees-vs-expense daily view." },
  { icon: "CalendarClock", title: "Attendance trends", desc: "Day-wise present/absent lines alongside fees-paid and expense-entry counts for the same period." },
  { icon: "Search", title: "Drill-down reports", desc: "Every chart links back to the underlying student, staff or transaction record for verification." },
];

export const PB_STUDENT_SHOTS = [
  { src: `${IMG_DIR}/students-list.png`, alt: "Students list with 186 active and 14 inactive students", caption: "Students — 186 active, 14 inactive, filterable by batch, category and status", aspect: "16/10" },
  { src: `${IMG_DIR}/student-registration.png`, alt: "Student registration form", caption: "Registration — guardian details, batch/category assignment and photo capture", aspect: "16/10" },
  { src: `${IMG_DIR}/attendance.png`, alt: "Daily student attendance marking screen", caption: "Attendance — mark present/absent per batch, per day", aspect: "16/10" },
  { src: `${IMG_DIR}/student-attendance-report.png`, alt: "Monthly student attendance report", caption: "Attendance report — 92 students, 23 working days, 1,482 present-days in August", aspect: "16/10" },
];

export const PB_STUDENT_EXPLAIN = [
  { icon: "UserPlus", title: "Registration workflow", desc: "One structured form captures the student, both guardians, school, batch, category and expected joining date." },
  { icon: "Camera", title: "Photo capture", desc: "Camera-based photo upload attached directly to the student record during registration." },
  { icon: "LayoutGrid", title: "Batch & category management", desc: "Students are assigned to a weekly batch and a skill category/level, both filterable across every list and report." },
  { icon: "SlidersHorizontal", title: "Filtering", desc: "Joining-date range, category, batch, status and name filters on every student-facing table." },
  { icon: "CalendarCheck2", title: "Attendance & reports", desc: "Daily marking plus a monthly report with per-day present/absent grids and summary tiles." },
];

export const PB_FINANCE_SHOTS = [
  { src: `${IMG_DIR}/ledger-summary.png`, alt: "Ledger summary with opening balance, income, expenses and closing balance", caption: "Ledger — opening ₹2,30,680 → income ₹5,30,800 → expenses ₹3,41,070 → closing ₹4,20,410", aspect: "16/10" },
  { src: `${IMG_DIR}/income-list.png`, alt: "Income list for August 2026 with 8 paid entries", caption: "Income — ₹2,72,400 collected, ₹43,600 due across 8 filtered records", aspect: "16/10" },
  { src: `${IMG_DIR}/add-income.png`, alt: "Add fee form for a student", caption: "Add Fee — student, fee type, payment method and fees month in one form", aspect: "16/10" },
  { src: `${IMG_DIR}/add-discount.png`, alt: "Add discount form", caption: "Add Discount — per-student discount amount with a remarks field", aspect: "16/10" },
  { src: `${IMG_DIR}/expense-list.png`, alt: "Expense list for August 2026", caption: "Expenses — ₹27,850 across 6 entries, categorised by type and payment method", aspect: "16/10" },
  { src: `${IMG_DIR}/add-expense.png`, alt: "Add expense form", caption: "Add Expense — date, amount, payment method, category and remarks", aspect: "16/10" },
];

export const PB_FINANCE_STATS = [
  { label: "Total Fees Collected", value: "₹6,45,800", sub: "in August 2026" },
  { label: "Total Fees Yet to Collect", value: "₹1,85,000", sub: "in August 2026" },
  { label: "Total Expense", value: "₹3,41,070", sub: "in August 2026" },
  { label: "Total Amount in Hand", value: "₹4,20,410", sub: "closing balance" },
];

export const PB_FINANCE_EXPLAIN = [
  { icon: "CreditCard", title: "Fee collection", desc: "Cash, GPay and card payments logged against a student and a fees month, with automatic due calculation." },
  { icon: "PercentCircle", title: "Discounts", desc: "Per-student discounts recorded with a remark, feeding directly into the same ledger as regular fees." },
  { icon: "BookOpenCheck", title: "Ledger", desc: "One summary view of opening balance, income, expenses and closing balance — split by cash and account." },
  { icon: "ReceiptText", title: "Expense tracking", desc: "Every expense categorised (rent, utilities, salaries, materials, maintenance, marketing) with payment method." },
  { icon: "ArrowLeftRight", title: "Cash flow", desc: "Cash vs account income tracked separately so the Owner always knows exactly what's in hand." },
  { icon: "FileText", title: "Reports", desc: "Date-range filtering across income and expenses, with running totals and per-transaction edit access." },
];

export const PB_EMPLOYEE_SHOTS = [
  { src: `${IMG_DIR}/employees-list.png`, alt: "Employee list with 6 active instructors", caption: "Employees — 6 active instructors with qualification, Aadhaar and join date on record", aspect: "16/10" },
  { src: `${IMG_DIR}/employee-attendance.png`, alt: "Staff attendance marking with time in/out", caption: "Attendance — time in/out per instructor with a one-click Present/Absent toggle", aspect: "16/10" },
  { src: `${IMG_DIR}/employee-attendance-report.png`, alt: "Monthly staff attendance report", caption: "Attendance report — colour-coded on-time, late and missing punches by day", aspect: "16/10" },
  { src: `${IMG_DIR}/salary-calculator.png`, alt: "Salary calculator with gross salary and working-day adjustment", caption: "Salary Calc — gross salary with an optional working-days adjustment for leave", aspect: "16/10" },
];

export const PB_EMPLOYEE_EXPLAIN = [
  { icon: "IdCard", title: "Staff management", desc: "Instructor records with qualification, ID, join/end date and active status — six instructors on record." },
  { icon: "CalendarCheck", title: "Attendance", desc: "Daily time-in/time-out per instructor, feeding directly into the monthly attendance report." },
  { icon: "Banknote", title: "Payroll", desc: "A salary calculator that can pro-rate gross salary against actual working days after excluding leave." },
  { icon: "UserCog", title: "Assignments", desc: "Instructors are linked to their students throughout the Performance module for accountability." },
  { icon: "FileBarChart", title: "Reporting", desc: "Monthly attendance reports with on-time/late/missing colour coding for quick review." },
];

export const PB_WHATSAPP_SHOT = {
  src: `${IMG_DIR}/whatsapp-automation.png`,
  alt: "WhatsApp automation screen with filters and a fee reminder message template",
  caption: "WhatsApp — filtered contact + \"Fee Reminder – Monthly\" template, ready to send",
  aspect: "16/10",
};

export const PB_WHATSAPP_EXPLAIN = [
  { icon: "Cake", title: "Birthday wishes", desc: "A birthday bell in the sidebar detects today's birthdays on load and links straight into the WhatsApp flow." },
  { icon: "BellRing", title: "Fee reminders", desc: "A pre-built \"Fee Reminder – Monthly\" template pulls in the student's name and amount due automatically." },
  { icon: "FileText", title: "Custom templates", desc: "Staff filter by category, batch, status or specific student, then pick a message template to send." },
  { icon: "Send", title: "Direct communication", desc: "One click opens WhatsApp with the composed message pre-filled — no copy-pasting phone numbers." },
];

export const PB_PERFORMANCE_SHOT = {
  src: `${IMG_DIR}/performance-tracker.png`,
  alt: "Performance tracker table with syllabus progress per student",
  caption: "Tracker — 12 students in progress, syllabus completion shown per student (e.g. 4/10, 5/12)",
  aspect: "16/10",
};

export const PB_PERFORMANCE_EXPLAIN = [
  { icon: "ListChecks", title: "Student progress", desc: "A multi-select art picker records each art a student is working on, with a Not Started / In Progress / Completed status." },
  { icon: "Palette", title: "Art tracking", desc: "In-progress arts show inline as chips (e.g. \"Portrait Sketching · Shading\") against each student's row." },
  { icon: "Award", title: "Scoring", desc: "Completed arts are marked with a score, which rolls up into an average per student and per instructor." },
  { icon: "Trophy", title: "Leaderboards", desc: "Student and staff rankings with sortable columns, category/batch/staff filters and a custom date range." },
  { icon: "BookMarked", title: "Syllabus reference", desc: "The full art curriculum by category and level, used as the reference set for both tracker and scoring." },
  { icon: "GaugeCircle", title: "Progress visualisation", desc: "A dual-handle range slider on the In-Progress Tracker filters arts by min/max days outstanding." },
];

export const PB_TECH_STACK = {
  frontend: [
    { name: "React", meta: "v19.1.1", desc: "Core UI library — functional components with hooks throughout, no class components." },
    { name: "React Router DOM", meta: "v7.8.2", desc: "Client-side routing with protected route wrappers per role." },
    { name: "Recharts", meta: "v3.2.1", desc: "Bar, line and composed charts across the Analytics module." },
    { name: "React Icons", meta: "v5.5.0", desc: "FA and MD icon sets used across all modules for nav, actions and badges." },
    { name: "React Select", meta: "v5.10.2", desc: "The multi-select art picker in the Tracker tab, with custom option rendering." },
    { name: "React Datepicker", meta: "v8.7.0", desc: "Used in finance flows for date and date-range inputs." },
    { name: "date-fns", meta: "v4.1.0", desc: "Date manipulation utilities for formatting and calculation across modules." },
    { name: "CalendarRangePicker", meta: "Custom · in-house", desc: "A day-grid popup calendar built from scratch — two-click range selection with week/month presets." },
    { name: "apiFetch", meta: "Custom · in-house", desc: "A thin fetch wrapper that injects X-Username and X-Role headers automatically." },
    { name: "Create React App", meta: "react-scripts 5.0.1", desc: "Build toolchain, outputting hashed static bundles deployed to /App/." },
  ],
  backend: [
    { name: "PHP", meta: "Hostinger shared", desc: "Procedural PHP — each endpoint file routes its own requests via switch($_GET['action'])." },
    { name: "PDO / MySQL", meta: "utf8mb4 · IST", desc: "Persistent PDO connection with ERRMODE_EXCEPTION; timezone forced to +05:30 on connect." },
    { name: "PHP Sessions", meta: "+ user_logs table", desc: "Auth tracked in both the PHP session and the database via a 30-second heartbeat." },
    { name: "Audit Logging", meta: "audit_logs table", desc: "A logAudit() helper called after every write — user, role, action, entity, IP and timestamp." },
    { name: "Environment Config", meta: ".env.main file", desc: "DB credentials loaded via a custom loadEnv() parser, with no external libraries." },
    { name: "CORS", meta: "Permissive", desc: "Custom X-Username and X-Role headers whitelisted for role-aware, cross-origin API calls." },
  ],
};

export const PB_API_ENDPOINTS = [
  "auth.php", "students.php", "staff.php", "attendance.php",
  "fees.php", "expenses.php", "tracker.php", "scoring.php",
  "syllabus.php", "report.php", "audit.php", "dashboard.php",
  "staff-student.php", "daily-report.php", "drill-snippet.php", "reports.php",
];

export const PB_KEY_FEATURES = [
  { icon: "ShieldCheck", title: "Role-Based Access", desc: "Four roles — Owner, Admin, Manager, Instructor — with route guards and server-side validation on every request." },
  { icon: "BarChart3", title: "Analytics", desc: "KPI tiles, trend charts and drill-down analytics, click-through from any summary chart to the source record." },
  { icon: "CalendarCheck", title: "Attendance", desc: "Daily marking with date-range reports and summary stats for both students and staff." },
  { icon: "Wallet", title: "Finance", desc: "Fee collection, discounts, expenses and a live ledger with payment-date filtering." },
  { icon: "MessageCircle", title: "WhatsApp", desc: "Birthday and fee-reminder templates triggered directly from student and staff records." },
  { icon: "Trophy", title: "Leaderboard", desc: "Live client-side filtering by category, batch and staff, with sortable columns and a custom date range." },
  { icon: "Sparkles", title: "Performance", desc: "Art-by-art tracking with a dual-handle slider to filter the In-Progress Tracker by days outstanding." },
  { icon: "History", title: "Audit Logs", desc: "A complete trail of every insert, update and delete — who, what, when and from where." },
  { icon: "FileBarChart", title: "Reports", desc: "Attendance and financial reports with date-range filters and running totals." },
  { icon: "CalendarDays", title: "Calendar", desc: "A custom-built CalendarRangePicker — day-grid popup with range highlighting and week/month presets." },
  { icon: "ListChecks", title: "Tracker", desc: "A multi-select art picker recording per-student progress against the full syllabus." },
  { icon: "Camera", title: "Photo Capture", desc: "Camera-based student photo upload attached directly to the registration record." },
  { icon: "Smartphone", title: "Responsive Design", desc: "Every table degrades to a mobile-friendly card layout at the 640px breakpoint." },
];

export const PB_RESULTS = [
  { icon: "CalendarCheck", title: "Digital attendance", desc: "Paper registers replaced with one-tap daily attendance and instant date-range reports." },
  { icon: "Wallet", title: "Automated finance", desc: "Fee collection, discounts and expenses now flow into a single live ledger instead of separate notebooks." },
  { icon: "Database", title: "Centralized records", desc: "Every student, guardian, batch and enrolment history lives in one searchable system of record." },
  { icon: "Eye", title: "Better visibility", desc: "The Owner sees enrolment, attendance, fees and staff performance on one dashboard, in real time." },
  { icon: "FileX2", title: "Reduced paperwork", desc: "Registration, attendance and fee receipts are now digital, end to end." },
  { icon: "Brain", title: "Better decision-making", desc: "Drill-down analytics turn raw activity into trends the Owner can act on, not just numbers to file away." },
  { icon: "Users", title: "Faster registration", desc: "A single structured form — with photo capture — replaces multi-step paper admission." },
  { icon: "ShieldCheck", title: "Accountability", desc: "Role-based access and a full audit trail mean every change is attributable and traceable." },
];

export const PB_GALLERY = [
  { src: `${IMG_DIR}/dashboard-kpi-overview.png`, alt: "Owner dashboard", caption: "Owner Dashboard", size: "lg" },
  { src: `${IMG_DIR}/finance-income-vs-account.png`, alt: "Analytics charts", caption: "Analytics", size: "sm" },
  { src: `${IMG_DIR}/performance-tracker.png`, alt: "Performance tracker", caption: "Performance Tracker", size: "sm" },
  { src: `${IMG_DIR}/student-registration.png`, alt: "Student registration form", caption: "Student Registration", size: "lg" },
  { src: `${IMG_DIR}/ledger-summary.png`, alt: "Ledger summary", caption: "Ledger Summary", size: "sm" },
  { src: `${IMG_DIR}/whatsapp-automation.png`, alt: "WhatsApp automation", caption: "WhatsApp Automation", size: "sm" },
];

export const PB_CLOSING = {
  heading: "From paper registers to a real-time system of record.",
  paragraphs: [
    "PB Art Academy now runs on a single platform instead of five disconnected habits — attendance is digital, fees reconcile themselves into a live ledger, and every instructor sees exactly the students and syllabus items assigned to them.",
    "Because the platform was built module by module against the academy's real workflow — not adapted from a generic template — it fits the way the academy actually operates today, and has room to grow: new batches, categories and staff slot into the same structure without re-architecture.",
    "For the Owner, the biggest shift isn't any single feature — it's that the whole business (students, money and performance) is now visible from one dashboard, in real time, instead of reconstructed by hand at the end of every month.",
  ],
};
