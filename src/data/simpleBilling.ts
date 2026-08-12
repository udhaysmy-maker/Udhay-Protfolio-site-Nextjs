const IMG_DIR = "/case-studies/simple-billing";

export const SB_BRAND = {
  name: "Simple Billing",
  tagline: "An offline-first customer ledger and booking manager for solo service providers.",
  status: "Pre-Release · In Active Development",
};

export const SB_HERO = {
  kicker: "Product Case Study · Pre-Release Android App",
  title: "A customer ledger that works with zero server, zero account, zero subscription.",
  subtitle:
    "Simple Billing is an offline-first Android app for solo beauty and event-service providers — customers, bookings, bills and payments, tracked entirely on the device. No backend, no network API, no cloud database. Built solo, end to end, and still in active development ahead of its first release.",
  badges: ["Flutter 3 / Dart", "Hive (on-device NoSQL)", "No Backend · Offline-First", "Pre-Release"],
  meta: [
    { label: "Platform", value: "Android · Flutter 3" },
    { label: "Role", value: "Solo builder — product, app & data model" },
    { label: "Data model", value: "100% on-device, Hive embedded NoSQL" },
    { label: "Status", value: "Pre-release · not yet published" },
  ],
  shot: { src: `${IMG_DIR}/home-dashboard.jpeg`, alt: "Simple Billing customer dashboard", caption: "Home Screen — pending & advance balances, grouped customer list" },
};

export const SB_OVERVIEW = {
  kicker: "Project Overview",
  heading: "A ledger, a booking book and a PDF printer, replacing a notebook.",
  paragraphs: [
    "Simple Billing is a single-user Android application built for a solo service provider — the kind of business that has one operator, no accounting staff, and no fixed shopfront — to track customers, bookings, bills and payments entirely on the device, with no server, no account and no subscription.",
    "Every customer gets a running ledger of bills and payments. The app computes a live balance for each customer — pending, settled or advance — generates PDF bills and receipts using the business's own letterhead details, and hands them to the customer over WhatsApp, the channel this class of business already uses for everything else. A PIN-and-biometric lock screen protects the data, and a local backup system lets the owner move data between devices without ever touching a cloud service.",
    "The domain language points at a specific user: an India-based solo beauty or event-services provider — bridal makeup, mehndi, styling, small-scale event decor — who takes bookings tied to a date, bills per event or per visit, and talks to customers almost exclusively through WhatsApp rather than email or a customer portal.",
    "Sole developer, end to end — product definition, data model, UI, PDF/document generation, local security, backup/restore and the booking-reminder pipeline. There is no design team, backend team or QA function on this project; it is a solo engineering effort, still in progress, not a finished commercial product.",
  ],
};

export const SB_PROBLEM = {
  kicker: "The Problem",
  heading: "A notebook, a chat history, or a spreadsheet — and none of them answer one question.",
  paragraphs: [
    "A solo service provider's alternative to this app is a paper notebook, a WhatsApp chat history, or a spreadsheet. All three have the same failure mode: there is no single place that answers \"does this customer owe me money, and how much\" without manually re-adding a column of numbers.",
    "None of them produce a document a customer can be handed or forwarded. And none of them is private by construction — a spreadsheet synced to a personal cloud account, or a notebook photographed and sent over chat, spreads financial data further than the business owner may realize.",
  ],
  before: [
    { icon: "NotebookPen", label: "No single source of truth", desc: "Balances live across a notebook, a chat thread and a spreadsheet — never in one place." },
    { icon: "Calculator", label: "Manual reconciliation", desc: "\"Does this customer owe me money\" means manually re-adding a column of numbers." },
    { icon: "FileX", label: "No document to hand over", desc: "None of the three alternatives produce a document a customer can be handed or forwarded." },
    { icon: "ShieldOff", label: "Not private by construction", desc: "A notebook photo sent over chat, or a spreadsheet on a personal cloud account, spreads financial data further than intended." },
  ],
};

export const SB_SOLUTION = {
  kicker: "The Solution",
  heading: "One computed number per customer, never manually maintained.",
  paragraphs: [
    "Simple Billing collapses \"who owes what\" into a single computed number per customer, derived from a running ledger rather than manually maintained — the balance can never drift out of sync with the entries that produced it, because it is never stored, only calculated on read.",
    "On top of that ledger sits a lightweight pre-sales funnel — Enquiry → Booking → billable customer — so the same list that tracks money owed also tracks leads that haven't converted yet. Every bill and receipt can be turned into a PDF and pushed to the customer's phone over WhatsApp in the same flow the business already uses to talk to them, and the entire dataset is protected behind a PIN/biometric lock and backed up to a local file the owner controls.",
  ],
  pillars: [
    { icon: "Calculator", title: "Computed Ledger Balance", desc: "A customer's balance is the fold-sum of their ledger entries, calculated on every read — never a stored field that can drift." },
    { icon: "GitBranch", title: "Enquiry → Booking Funnel", desc: "A lightweight pre-sales funnel, computed live from booking and ledger data, not a status field kept in sync by hand." },
    { icon: "FileText", title: "PDF + WhatsApp Delivery", desc: "Every bill and receipt becomes a PDF and reaches the customer over the channel the business already uses." },
    { icon: "Lock", title: "PIN, Biometric Lock & Local Backup", desc: "The dataset is protected on-device and backed up to a file the owner controls — no cloud account required." },
  ],
};

export const SB_VALUE = [
  { icon: "TrendingUp", title: "One Always-Correct Number", desc: "Replaces a paper notebook or spreadsheet with a single balance per customer that is correct by construction, removing manual reconciliation as a source of error." },
  { icon: "Zap", title: "Bill-to-Delivery in One Interaction", desc: "Cuts the time between finishing a job and getting a professional-looking bill in front of the customer to the length of a WhatsApp share-sheet interaction." },
  { icon: "ShieldCheck", title: "No SaaS Costs, No Vendor Risk", desc: "Removes recurring billing-software costs and the data-handling risk of a third-party vendor holding customer financial records — at the honest cost of no multi-device sync." },
];

export const SB_ARCHITECTURE = [
  { icon: "LayoutTemplate", title: "Presentation", desc: "Flutter widgets, StatefulWidget-held local state — main.dart plus 6 standalone screen files. No routing package beyond Flutter's built-in Navigator." },
  { icon: "FunctionSquare", title: "Business Rules", desc: "Pure functions in lib/utils — booking_rules, payment_split, profile_migration. The only layer with automated unit tests." },
  { icon: "Database", title: "Persistence", desc: "Hive, an embedded NoSQL database — customers, bookings, app_settings, meta, and one ledger_<id> box per customer. No ORM, no SQL." },
  { icon: "Cable", title: "Platform Bridge", desc: "Plugin packages with zero network calls — local_auth, flutter_local_notifications, pdf/printing, share_plus, url_launcher, file_picker, path_provider, archive." },
];

export const SB_TECH_STACK = {
  frontend: [
    { name: "Flutter / Dart", meta: "SDK ^3.10.8", desc: "Cross-platform UI toolkit — Material widgets throughout, no custom design-system package." },
    { name: "cupertino_icons", meta: "^1.0.8", desc: "iOS-style icon set, bundled by the default template." },
    { name: "font_awesome_flutter", meta: "^10.7.0", desc: "WhatsApp glyph used on customer list rows and share actions." },
    { name: "intl", meta: "^0.19.0", desc: "Date formatting (dd MMM yyyy, bill-number timestamps) across every screen." },
    { name: "NotoSans (bundled TTF)", meta: "Regular/Bold/Italic", desc: "Custom asset font, embedded specifically for offline ₹ glyph rendering in generated PDFs." },
  ],
  backend: [
    { name: "hive / hive_flutter", meta: "^2.2.3 / ^1.1.0", desc: "Embedded key-value database — all application data." },
    { name: "hive_generator + build_runner", meta: "^2.0.1 / ^2.4.6", desc: "Dev-time code generation for Hive type adapters." },
    { name: "path_provider", meta: "^2.1.5", desc: "Resolves the app's document directory for Hive storage and temp PDF files." },
    { name: "archive", meta: "^3.6.1", desc: "Zip creation/extraction for local backup and restore." },
    { name: "local_auth", meta: "^2.2.0", desc: "Biometric authentication (fingerprint/face) for app unlock." },
    { name: "crypto", meta: "^3.0.3", desc: "SHA-256 hashing, used for PIN storage." },
    { name: "pdf / printing", meta: "^3.10.8 / ^5.12.0", desc: "PDF document construction; the printing dialog API is declared but not yet wired up." },
    { name: "share_plus", meta: "^10.0.2", desc: "OS share sheet for handing generated PDFs to WhatsApp or any other installed app." },
    { name: "url_launcher", meta: "^6.2.5", desc: "tel: phone calls, wa.me / whatsapp:// deep links, UPI link construction." },
    { name: "file_picker", meta: "^8.0.0", desc: "Zip file selection for manual restore." },
    { name: "flutter_local_notifications", meta: "^18.0.1", desc: "Local, device-scheduled booking reminders — no push infrastructure." },
    { name: "timezone / flutter_timezone", meta: "^0.9.4 / ^5.0.2", desc: "Resolves the device's real IANA timezone so reminders fire at the correct local time." },
  ],
  notPresent: "No ORM, no state-management library (plain StatefulWidget/setState throughout), no HTTP client actually wired to a remote host, no schema/form-validation library, no analytics SDK, no crash-reporting SDK, no push-notification provider.",
};

export const SB_FEATURES = [
  { icon: "Calculator", title: "Ledger & Balance Engine", purpose: "Give every customer a single, always-correct balance figure without a stored \"balance\" column that can drift out of sync.", value: "The owner never has to reconcile a number — the displayed balance is mathematically guaranteed to match the transaction history, because it is the transaction history, summed.", implementation: "Each customer's transactions live in a dedicated Hive box (ledger_<customerId>). Every entry carries a signedAmount getter — bills positive, payments negative — and the balance is the fold-sum of that field, computed on every read rather than persisted." },
  { icon: "SplitSquareVertical", title: "Bill & Payment Entry, with Overflow Splitting", purpose: "Record an itemized bill or a payment in a single dialog, and correctly handle a payment larger than what's currently owed.", value: "Customers commonly pay a lump sum that covers an old due and leaves an advance for the next booking — captured in one entry instead of two manual transactions.", implementation: "payment_split.dart compares the incoming payment to the pending balance; an overflow splits into two ledger entries — one that zeroes the pending balance, one that carries the remainder as an advance. One of only three modules with automated unit tests." },
  { icon: "CalendarLock", title: "Month-Locked Ledger Editing", purpose: "Allow correcting a mistake in this month's entries while protecting the historical record from being silently rewritten later.", value: "A statement already shared over WhatsApp stays true — the owner can't retroactively change a number the customer has already seen.", implementation: "Edit and delete actions on a ledger entry are only enabled when the entry's month/year matches the current calendar month; a single boolean guard on the long-press handler once the period rolls over." },
  { icon: "FileOutput", title: "PDF Bills, Receipts & Statements", purpose: "Turn a ledger entry into a document the customer can keep, forward, or print, without a printer, an email account, or an internet connection.", value: "A bill or receipt generated and sent instantly from the same WhatsApp conversation reads as more professional than a spoken total or a handwritten slip.", implementation: "Three generators build A4 PDFs with the pdf package, pulling business letterhead details from local settings. Bill and receipt PDFs bundle the NotoSans font specifically so the ₹ glyph renders without a network font fetch." },
  { icon: "MessageCircle", title: "WhatsApp Delivery", purpose: "Get a generated PDF and/or a status message in front of the customer through the channel this business already lives in.", value: "No customer has to be taught a new app or check email — the bill lands in the same thread as the booking conversation.", implementation: "A three-way choice — PDF only, message only, or both — deliberately shares the PDF before opening WhatsApp, avoiding an Android backgrounding race condition. Tries the native whatsapp:// scheme first, falls back to a wa.me web link." },
  { icon: "BellRing", title: "Booking & Reminder Scheduling", purpose: "Track a customer's scheduled event and remind the owner ahead of time, without depending on the app being open when the reminder is due.", value: "Missing a booking is the worst possible outcome for a business built on a handful of appointments per week.", implementation: "Bookings are scheduled through flutter_local_notifications with the device's real timezone. Every booking maps to a stable, idempotent notification ID; rehydrateAllReminders() re-syncs every reminder on every cold start, surviving a phone reboot." },
  { icon: "Fingerprint", title: "PIN & Biometric App Lock", purpose: "Prevent anyone who picks up the phone from reading customer names, phone numbers, or financial balances.", value: "A locked front door on the app is the minimum viable protection for exactly the kind of data a business owner wouldn't want visible on a lost or unattended phone.", implementation: "First run walks through PIN setup and business-profile capture; subsequent launches attempt biometric authentication automatically and fall back to a 4-digit PIN keypad. Two independent 5-minute timers re-lock the app on idle and on backgrounding." },
  { icon: "CloudUpload", title: "Local Backup & Restore", purpose: "Let the owner move their entire dataset to a new phone, or recover from one that's been reset, without a cloud account.", value: "A backup mechanism that doesn't depend on a subscription or an internet connection is core to the app's privacy-first premise, not an add-on.", implementation: "A manual action, plus an automatic daily check on launch and resume, zips every .hive file into a timestamped archive in Downloads. Restoring validates the archive, overwrites the on-disk files, then force-quits the app so the next launch starts clean." },
  { icon: "Building2", title: "Business Profile & Letterhead", purpose: "Give every generated PDF and WhatsApp message the business's own name, address, phone and email instead of a generic template.", value: "One place to update contact details feeds every future bill, receipt and statement.", implementation: "A single settings screen stores four fields directly as keys in local settings. A one-time, idempotent migration renames an older generation of keys (client_* → business_*) the first time a legacy install opens the updated app." },
];

export const SB_WORKFLOW = [
  { icon: "UserPlus", title: "Capture a lead as an Enquiry", desc: "A prospective customer calls or messages. The owner adds them as an Enquiry with just a name and, optionally, a phone and a note — no booking date, no billing possible yet." },
  { icon: "CalendarCheck", title: "Confirm a booking", desc: "Once a date is agreed, a Booking record is created, the customer leaves the Enquiry group automatically, and an optional reminder is scheduled ahead of the event." },
  { icon: "Receipt", title: "Bill the job", desc: "After the service is delivered, the owner adds a bill with one line per service performed. The app generates a bill number and a shareable PDF, and the customer moves into Pending." },
  { icon: "CreditCard", title: "Record payment", desc: "The owner records a single payment — the app works out whether it settles the balance, leaves it partially pending, or overflows into an advance automatically." },
  { icon: "Send", title: "Send the document", desc: "Immediately after saving a bill or payment, the app offers to send a PDF, a WhatsApp message, or both, straight to the customer's number on file." },
  { icon: "Gauge", title: "Review standing at a glance", desc: "The Home Screen dashboard always shows total pending and total advance across every customer, with filter chips to jump straight to who currently owes money." },
  { icon: "ShieldCheck", title: "Back up before anything risky", desc: "A daily automatic backup runs quietly in the background; a manual backup is one tap away before, for example, switching phones." },
];

// Screen Showcase — every screenshot supplied, each mapped to a real, documented screen/interaction.
export const SB_SCREENS = [
  {
    file: "home-dashboard.jpeg", src: `${IMG_DIR}/home-dashboard.jpeg`, alt: "Simple Billing home screen with balances and customer list",
    title: "Home Screen",
    purpose: "The dashboard the owner opens every day — total Pending and Advance across every customer, a search box, filter chips (All/New/Enquiry/Pending/Advance/Settled), and a grouped, sorted customer list.",
    interactions: ["Tap a customer to open their ledger", "Long-press for edit / delete / move-to-enquiry actions", "Tap the WhatsApp icon on a row to send that customer's full statement", "Tap the lock icon to force-lock the app immediately"],
    value: "One screen answers \"who owes me money\" without opening a single customer record — the entire business's cash position at a glance.",
    technical: "Filter groups and the Pending/Advance totals are computed live from each customer's ledger fold-sum on every render, not stored or cached.",
  },
  {
    file: "add-customer.jpeg", src: `${IMG_DIR}/add-customer.jpeg`, alt: "Add customer dialog",
    title: "Add Customer",
    purpose: "Captures a new lead or booking in one short form — name, phone (used for WhatsApp), and an optional booking date.",
    interactions: ["Leaving the booking date empty creates an Enquiry", "Setting a booking date creates a Booking directly"],
    value: "The same three fields serve both a cold lead and a confirmed booking — the owner doesn't have to decide which flow to use up front.",
    technical: "Customer.id is generated as the millisecond epoch at creation time rather than a UUID; phone is capped at 10 characters via maxLength.",
  },
  {
    file: "add-bill.jpeg", src: `${IMG_DIR}/add-bill.jpeg`, alt: "Add bill dialog with itemized services",
    title: "Add Bill",
    purpose: "Bill mode of the Add Entry dialog — repeatable service-name/amount rows, building up an itemized total.",
    interactions: ["Add Service appends a line item", "Total Amount updates live as services are added", "Create Bill saves the entry and auto-generates a bill number"],
    value: "An itemized bill (not just a lump total) is what makes the generated PDF read as a real invoice rather than a note.",
    technical: "Hidden entirely for Enquiry-status customers at the UI level — a lead can't be invoiced before a booking is confirmed.",
  },
  {
    file: "add-payment.jpeg", src: `${IMG_DIR}/add-payment.jpeg`, alt: "Add payment dialog with pending amount context",
    title: "Add Payment",
    purpose: "Payment mode of the same dialog — an amount field shown directly against the current pending total, plus a free-text method/remarks field.",
    interactions: ["Payment Amount is validated against the pending balance shown above it", "Payment Method / Remarks captures how the payment was made (Cash, UPI, Card, etc.)"],
    value: "Showing the pending amount inline means the owner never has to leave the dialog to check what's owed before recording a payment.",
    technical: "A payment entered larger than the pending balance triggers payment_split.dart's overflow logic automatically on save.",
  },
  {
    file: "send-whatsapp-prompt.jpeg", src: `${IMG_DIR}/send-whatsapp-prompt.jpeg`, alt: "Send payment receipt on WhatsApp confirmation",
    title: "Send Receipt Prompt",
    purpose: "Fires immediately after a bill or payment is saved — asks whether to send the corresponding document to the customer right away.",
    interactions: ["Yes opens the three-way PDF / message / both send flow", "No simply dismisses, leaving the entry saved without sending anything"],
    value: "Keeps document delivery inline with the moment of the transaction, instead of a separate step the owner has to remember later.",
    technical: "The confirming toast (\"Payment of ₹200.00 added\") is a snackbar sourced from the same write path — no separate confirmation round-trip.",
  },
  {
    file: "attach-pdf-prompt.jpeg", src: `${IMG_DIR}/attach-pdf-prompt.jpeg`, alt: "Attach PDF confirmation after opening WhatsApp",
    title: "Attach PDF? Prompt",
    purpose: "Shown after the WhatsApp chat opens with the pre-filled message — asks whether to also attach the generated PDF.",
    interactions: ["Yes hands the PDF to the OS share sheet", "No leaves just the text message sent"],
    value: "Separating the message from the PDF attachment gives the owner a fast text-only option for quick reminders.",
    technical: "The PDF share is deliberately sequenced before the WhatsApp launch, working around an Android backgrounding race condition that can otherwise suppress the native share sheet.",
  },
  {
    file: "share-sheet.jpeg", src: `${IMG_DIR}/share-sheet.jpeg`, alt: "Native Android share sheet for a receipt PDF",
    title: "Native Share Sheet",
    purpose: "The OS-level share sheet, handing the generated receipt PDF off to WhatsApp, Gmail, Quick Share, or any other installed app.",
    interactions: ["Any installed app capable of receiving a file can be selected as the destination"],
    value: "The customer isn't locked into WhatsApp — the same generated document can reach them by any channel the owner prefers.",
    technical: "Powered by share_plus; the PDF is written just-in-time to the OS temp directory immediately before the hand-off.",
  },
  {
    file: "payment-receipt-pdf.jpeg", src: `${IMG_DIR}/payment-receipt-pdf.jpeg`, alt: "Generated payment receipt PDF",
    title: "Payment Receipt PDF",
    purpose: "The actual generated document — business letterhead, receipt number, amount received, payment method, and the resulting balance.",
    interactions: ["Read-only — shared directly from here into WhatsApp's outgoing message composer"],
    value: "A professional, letterhead-branded receipt the customer can keep, forward, or print — not a screenshot of an app screen.",
    technical: "Built with the pdf package and the bundled NotoSans font specifically so the ₹ glyph renders correctly with zero network connectivity.",
  },
  {
    file: "customer-ledger.jpeg", src: `${IMG_DIR}/customer-ledger.jpeg`, alt: "Customer ledger detail screen with multiple entries",
    title: "Customer Ledger",
    purpose: "A per-customer view: the month's Bills and Payments totals, an opening balance carried in from prior months, and every ledger entry for the selected month.",
    interactions: ["Change jumps to a different month", "Long-press an entry for Edit / Delete (current month only)"],
    value: "The full financial history of one customer, in one running view — exactly what a business owner needs before a follow-up call.",
    technical: "Entries outside the current calendar month are month-locked — the long-press handler becomes a no-op once the period rolls over.",
  },
  {
    file: "entry-actions-menu.jpeg", src: `${IMG_DIR}/entry-actions-menu.jpeg`, alt: "Edit or delete entry action sheet",
    title: "Edit / Delete Entry",
    purpose: "The action sheet that appears on a long-press of a current-month ledger entry.",
    interactions: ["Edit Entry opens the entry pre-filled for correction", "Delete Entry removes it, with an UNDO snackbar available immediately after"],
    value: "Mistakes made today are one tap to fix — without exposing an edit path for entries from a month that's already closed.",
    technical: "Undoing a deleted bill recreates a bare entry with the same type, amount and date, but not its original itemized services or bill number — a documented, honest limitation.",
  },
  {
    file: "edit-entry.jpeg", src: `${IMG_DIR}/edit-entry.jpeg`, alt: "Edit entry dialog",
    title: "Edit Entry",
    purpose: "Lets the owner correct the type or amount of a same-month ledger entry.",
    interactions: ["Save writes the correction back to the ledger box immediately"],
    value: "Fixes a mistyped amount without deleting and re-creating the whole entry.",
    technical: "Editing an entry resets its date to the moment of the edit rather than preserving the original transaction date — an honest, documented trade-off.",
  },
  {
    file: "edit-customer.jpeg", src: `${IMG_DIR}/edit-customer.jpeg`, alt: "Edit customer dialog",
    title: "Edit Customer",
    purpose: "Updates a customer's name, phone number or booking date after they've already been added.",
    interactions: ["A slider-style control adjusts the phone number field", "Save writes the change to the customers box"],
    value: "Contact details change — a customer's number gets corrected without losing their entire ledger history.",
    technical: "Customer.id never changes on edit, so every ledger_<id> box and booking reference stays valid across the update.",
  },
  {
    file: "delete-customer.jpeg", src: `${IMG_DIR}/delete-customer.jpeg`, alt: "Delete customer confirmation dialog",
    title: "Delete Customer",
    purpose: "A confirmation step before permanently removing a customer and their entire ledger.",
    interactions: ["Delete permanently removes the customer and their ledger box", "Cancel backs out with nothing changed"],
    value: "A deliberate, named confirmation guards against losing a customer's full financial history to an accidental tap.",
    technical: "Deleting a customer also deletes their dedicated ledger_<customerId> Hive box from disk, not just the customer record.",
  },
  {
    file: "set-pin.jpeg", src: `${IMG_DIR}/set-pin.jpeg`, alt: "Set PIN screen, first run",
    title: "Set Your PIN (First Run)",
    purpose: "Step one of the first-run wizard — choosing the 4-digit PIN that protects the app going forward.",
    interactions: ["A 4-digit keypad; the four dots above fill in as digits are entered"],
    value: "Sets up device-level protection for financially sensitive data before a single customer is ever added.",
    technical: "The PIN is hashed with SHA-256 before storage — see the Security section for the honest status of this control.",
  },
  {
    file: "confirm-pin.jpeg", src: `${IMG_DIR}/confirm-pin.jpeg`, alt: "Confirm PIN screen, first run",
    title: "Confirm Your PIN",
    purpose: "Step two of the first-run wizard — re-entering the same PIN to confirm it before it's saved.",
    interactions: ["A mismatch returns the user to Set Your PIN rather than silently accepting a typo"],
    value: "Prevents the owner from locking themselves out on day one with a mistyped PIN.",
    technical: "Only on a successful match does the app proceed to Business Profile capture and hash-store the PIN.",
  },
  {
    file: "business-profile-setup.jpeg", src: `${IMG_DIR}/business-profile-setup.jpeg`, alt: "Business profile setup wizard",
    title: "Business Profile (First Run)",
    purpose: "Step three of the first-run wizard — capturing the business name, phone, address and optional email that will appear on every future bill.",
    interactions: ["Save & Continue writes the profile and proceeds into the Home Screen"],
    value: "Every PDF the app ever generates is branded correctly from the very first bill — no default placeholder ever ships to a customer.",
    technical: "Business Name and Phone are marked required in the UI; Business Name is not actually enforced on save, an honestly-documented gap.",
  },
  {
    file: "business-profile-edit.jpeg", src: `${IMG_DIR}/business-profile-edit.jpeg`, alt: "Business profile settings screen, editable",
    title: "Business Profile (Settings)",
    purpose: "The same four fields, revisited later from Settings — lets the owner update their letterhead details at any time.",
    interactions: ["Save icon in the top bar writes the update immediately"],
    value: "A business's phone number or address changes — one edit here updates every bill, receipt and statement generated afterward.",
    technical: "A one-time, idempotent migration renames an older generation of settings keys (client_* → business_*) the first time a legacy install opens the updated app.",
  },
  {
    file: "menu-backup.jpeg", src: `${IMG_DIR}/menu-backup.jpeg`, alt: "Overflow menu with backup, restore and profile options",
    title: "Settings Menu",
    purpose: "The overflow menu — last backup timestamp, Business Profile, Lock App, and manual Backup / Restore actions.",
    interactions: ["Backup (Local) zips the dataset immediately", "Restore (Local) walks through selecting and applying a backup archive", "Lock App force-locks without waiting for the idle timer"],
    value: "Every data-safety action the owner might need — backup, restore, lock, profile — lives in one predictable place.",
    technical: "The displayed \"Last backup\" timestamp is read from the app_settings box; a second, largely dead-code copy exists in the meta box (see Technical Challenges).",
  },
];

export const SB_ENGINEERING = [
  { icon: "WifiOff", title: "Offline-First Design", desc: "Every feature works in airplane mode, because none were built with a network path in the first place — no sync, no cached-vs-fresh distinction to reason about." },
  { icon: "Database", title: "Hive Local Database", desc: "An embedded NoSQL store, not a relational engine — typed Dart objects persisted directly, with no SQL and no ORM layer in between." },
  { icon: "Notebook", title: "Customer Ledger Engine", desc: "One dedicated Hive box per customer (ledger_<id>), opened lazily, keeping every balance and history lookup proportional to one customer's data." },
  { icon: "Calculator", title: "Live Balance Calculation", desc: "Balance is a fold-sum over ledger entries, computed on every read — never a stored field, so it can never drift out of sync." },
  { icon: "Receipt", title: "Billing Engine", desc: "Itemized, multi-line bills with auto-generated bill numbers, captured through the same dialog that handles payments." },
  { icon: "SplitSquareVertical", title: "Payment Split Logic", desc: "A pure, unit-tested function that turns a single real-world overpayment into a settle-then-advance pair of ledger entries." },
  { icon: "BellRing", title: "Booking Reminder Engine", desc: "Deterministic, idempotent notification IDs plus a full re-sync on every cold start — reminders survive both an app restart and a device reboot." },
  { icon: "FileOutput", title: "PDF Generator", desc: "Three dedicated generators build A4 bills, receipts and statements, bundling a font specifically to render the ₹ glyph without network access." },
  { icon: "MessageCircle", title: "WhatsApp Integration", desc: "A native whatsapp:// deep link tried first, falling back to a wa.me web link — sequenced around a real Android backgrounding race condition." },
  { icon: "CloudUpload", title: "Backup & Restore", desc: "A zip of every .hive file, timestamped into Downloads, with automatic seven-day retention pruning and a clean-restart restore flow." },
  { icon: "FunctionSquare", title: "Business Logic Separation", desc: "booking_rules, payment_split and profile_migration are pure functions in lib/utils — the only layer in the app with automated unit tests." },
  { icon: "Cable", title: "Platform Integrations", desc: "Eight plugin packages bridge to biometrics, notifications, PDF generation, sharing and file access — none of them make a network call." },
];

export const SB_OFFLINE = {
  kicker: "Offline-First Architecture",
  heading: "Offline isn't a fallback mode here — it's the only mode.",
  paragraphs: [
    "Every feature in the app functions with the device in airplane mode, because none of them were built with a network path in the first place. Data lives entirely in on-device Hive storage; there is no sync, no remote fetch, and no cached-vs-fresh distinction to reason about, because there is only one copy of the data.",
    "Document delivery — WhatsApp deep links, phone calls — depends on the destination app and, at send time, on connectivity, but the bill or receipt itself is already generated and saved locally before that hand-off is attempted, so a delivery failure never risks the underlying record.",
  ],
  points: [
    { icon: "HardDrive", title: "One Copy of the Data", desc: "No sync, no remote fetch — the on-device Hive store is the only copy that exists." },
    { icon: "Type", title: "Fonts Bundled, Not Fetched", desc: "PDF generation bundles its own font specifically so ₹ rendering never depends on a network fetch." },
    { icon: "ShieldCheck", title: "Records Saved Before Delivery", desc: "A bill or receipt is generated and saved locally before any WhatsApp hand-off is attempted." },
    { icon: "FolderOutput", title: "Backup Is Just a File", desc: "Backup and restore are pure local filesystem operations — no account, no upload, no remote dependency." },
  ],
  tradeoff:
    "The trade-off is real and stated plainly: no multi-device sync, no off-device disaster recovery beyond a manually-moved backup file, and no way to recover data if the device is lost or destroyed before a backup was taken. That is the deliberate cost of the privacy-first premise this app is built on.",
};

export const SB_SECURITY = {
  implemented: [
    { icon: "Fingerprint", title: "PIN + Biometric App Lock", desc: "Automatic biometric attempt on launch via local_auth, falling back to a 4-digit PIN keypad." },
    { icon: "TimerOff", title: "Idle & Background Auto-Lock", desc: "Two independent 5-minute timers — one on foreground idle time, one on time spent backgrounded — force the lock screen back up." },
    { icon: "CalendarLock", title: "Month-Locked Ledger Integrity", desc: "Entries outside the current month can't be edited or deleted, protecting statements already shared with a customer." },
    { icon: "ShieldQuestion", title: "Narrow, Honest Threat Model", desc: "Designed to stop a casual person browsing an unlocked or lost phone — not, at this stage, someone extracting raw device storage." },
  ],
  roadmap: [
    { icon: "KeyRound", title: "Salted, Key-Stretched PIN Hashing", desc: "Moving PIN storage from unsalted SHA-256 to a salted, key-stretched hash (or biometric-only with a secure recovery path) before launch." },
    { icon: "Lock", title: "Encryption at Rest", desc: "Wiring up the AES key-derivation utilities already written in-source to every real Hive data box." },
    { icon: "FileLock2", title: "Encrypted Local Backups", desc: "Adding password/encryption protection to the backup archive itself, not just the live database." },
  ],
};

export const SB_PERFORMANCE = [
  { icon: "Box", title: "Per-Customer Ledger Boxes", desc: "Every customer's transactions live in their own Hive box, opened lazily.", where: "Keeps balance/history lookups proportional to one customer's data, not the whole business" },
  { icon: "DoorOpen", title: "Boxes Stay Open Per Session", desc: "A customer's ledger box is kept open rather than reopened on every screen visit.", where: "Avoids re-decoding data that was just read when returning to a summary screen" },
  { icon: "Calculator", title: "Status Computed, Not Written", desc: "Enquiry/New/Pending/Advance/Settled is derived at read time from existing fields.", where: "Adding a bill or payment never requires a second write to keep a status field in sync" },
  { icon: "WifiOff", title: "Zero Network Round-Trips", desc: "Every screen reads from and writes to local storage only.", where: "No loading spinner anywhere is waiting on anything but the device's own disk" },
];

export const SB_CHALLENGES = [
  { title: "WhatsApp Share-Sheet Ordering", status: "Solved", challenge: "Launching WhatsApp before sharing a PDF risks Android backgrounding the app mid-transition, which can prevent the native share sheet from appearing at all.", approach: "Fixed with ordering, not a workaround library.", result: "Always resolve the PDF share first, then open WhatsApp — a reliable sequence rather than an assumed one." },
  { title: "Payment Allocation Without a Bill-Level Ledger", status: "Solved", challenge: "The ledger tracks an aggregate balance, not which specific bill a payment applies to.", approach: "Rather than build a FIFO bill-matching engine, the payment splitter deliberately works at the aggregate level.", result: "Settle what's pending, carry the rest as advance — matching how this business actually thinks about a customer's account: one running balance, not a stack of open invoices." },
  { title: "Reminders That Outlive the App Process", status: "Solved", challenge: "A locally scheduled notification is only useful if it survives the app being closed and the phone being restarted.", approach: "Combined platform-level boot receivers with an explicit application-level re-sync on every cold start.", result: "A reminder set today still fires correctly after the phone has been rebooted in between — neither mechanism alone was reliable." },
  { title: "Statement PDF Opening Balance", status: "Scheduled Before Launch", challenge: "Monthly and full-history statement PDFs currently compute their running balance from zero, rather than carrying forward the customer's opening balance the way the in-app ledger view does.", approach: "Identified during this review as the single highest-priority fix — documented honestly rather than left unexamined.", result: "Fixing the statement generator to match the in-app ledger view is first on the roadmap before any customer-facing statement is trusted again." },
  { title: "Print Aliased to Share", status: "Scheduled Before Launch", challenge: "The Print icon on Bill and Receipt screens currently triggers the same PDF share action as Share, rather than a platform print dialog.", approach: "The printing package is already a declared dependency — it simply isn't wired to the print-dialog API yet in these screens.", result: "Wiring the actual print dialog is a scoped, already-scaffolded fix ahead of release." },
];

export const SB_LESSONS = [
  { icon: "GitCompare", title: "Vocabulary Drift Is a Real Signal", desc: "The client_* → business_* settings migration is a fossil record of the product's own concept shifting mid-build — from a single \"client\" to a proper multi-customer \"business\" model. Writing an idempotent migration meant that shift didn't cost existing data." },
  { icon: "Copy", title: "A Feature Stubbed Twice Is Unfinished", desc: "Discovering that both the encryption layer and \"last backup time\" tracking each quietly exist in two separate, disconnected forms is a direct consequence of iterating solo without a second reviewer catching the duplication. Now a concrete, prioritized cleanup item." },
  { icon: "CalendarLock", title: "A Locked Period Is Worth Building, Even in Miniature", desc: "The month-lock on ledger edits came from thinking through what happens to a bill after it's already been shared with a customer — a one-line boolean guard, considered up front rather than patched in after a real complaint." },
  { icon: "AlertTriangle", title: "Placeholders Need a Louder Marker", desc: "The hardcoded UPI link was always known to be a demo value, but nothing in the running app currently tells the owner that. A build-time warning would have been cheap insurance against it shipping unmodified." },
];

export const SB_RESULTS = [
  { before: "A paper notebook or spreadsheet, manually reconciled for every balance check.", after: "A single, always-correct number per customer — correct by construction, not by careful bookkeeping." },
  { before: "No document to hand a customer without a printer, an email account, or a delivery method.", after: "A professional PDF bill or receipt, delivered over WhatsApp, in the time it takes to tap Share." },
  { before: "A cloud billing subscription holding financially sensitive customer records on a third-party server.", after: "A privacy-first, on-device alternative — no monthly cost, no vendor breach risk, no lapsed-subscription lockout." },
];

export const SB_ACHIEVEMENTS = [
  { k: "37", v: "Dart source files" },
  { k: "7", v: "Hive typed models" },
  { k: "4+N", v: "Hive boxes (4 global + 1/customer)" },
  { k: "6", v: "dedicated screen files" },
  { k: "20", v: "utility modules" },
  { k: "18", v: "runtime dependencies" },
  { k: "3", v: "unit-tested logic modules" },
  { k: "1", v: "solo builder, end to end" },
];

// Positive, forward-looking roadmap — sourced directly from the brief's own Future Improvements list.
export const SB_ROADMAP = [
  { icon: "KeyRound", title: "Stronger PIN Protection", desc: "Move PIN storage to a salted, key-stretched hash — or lean further into biometric-first unlock with a securely-stored recovery path." },
  { icon: "Lock", title: "Encryption at Rest", desc: "Connect the AES encryption utilities already written in the codebase to every real data box — the key-derivation work is done, it just needs wiring up." },
  { icon: "FileCheck2", title: "Accurate Statement Balances", desc: "Fix the statement PDF's opening-balance calculation so it matches the in-app ledger view before any customer-facing statement ships." },
  { icon: "QrCode", title: "Business-Configured UPI Link", desc: "Make the UPI payment ID a Business Profile field instead of a placeholder constant, so every payment link is real from day one." },
  { icon: "FolderCog", title: "Scoped-Storage-Safe Backups", desc: "Move backup writes to the Storage Access Framework, with a visible status if a backup attempt ever fails — never silent." },
  { icon: "TimerReset", title: "One Unified Auto-Lock Timer", desc: "Consolidate the two independent 5-minute auto-lock timers into a single, shared, tested mechanism." },
  { icon: "CalendarClock", title: "Booking Overlap Warnings", desc: "A gentle warning — not a hard block — when a new booking is scheduled against an existing one at the same time." },
  { icon: "TestTube2", title: "Real Automated Test Coverage", desc: "Replace the default placeholder test and add real widget/integration coverage for the ledger, add-entry, and lock-screen flows." },
  { icon: "Rocket", title: "Store-Ready Release Build", desc: "Rename the Android application ID and configure real release signing ahead of the first store submission." },
];

export const SB_CLOSING = {
  heading: "A deliberately small, honestly-built tool — getting ready to launch.",
  paragraphs: [
    "Simple Billing solves one narrow problem — a solo service provider's need to know who owes what, and to hand them a professional-looking document over WhatsApp — without reaching for a backend, a login system, or a subscription model it doesn't need.",
    "The parts that work today — the ledger engine, the payment splitter, the booking-reminder pipeline, the Enquiry funnel — are unit-tested where it matters and hold up under review. The parts still ahead are tracked on a real, prioritized roadmap rather than left as a vague sense that \"it needs more work.\"",
    "It's a solo build, still in active development, with a clear, honest punch list between here and its first release.",
  ],
};
