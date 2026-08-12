/**
 * Content for the PB Art Academy Website case study (/work/pb-art-academy-website-case-study).
 *
 * This is a standalone marketing-website project. It is intentionally isolated from
 * every other case study in this portfolio (PB Art Academy's separate management
 * platform, Karpi LMS, etc.) — do not import from or reference those elsewhere.
 *
 * Technology facts are sourced only from the client's Website Technical Brief.
 * Screenshot `src` fields are left unset — drop files into
 * /public/case-studies/pb-art-academy-website/<file>, then set `src` to make them live.
 */

const IMG_DIR = "/case-studies/pb-art-academy-website";

export const PBW_BRAND = {
  name: "PB Art Academy Website",
  domain: "pbartacademy.com",
};

export const PBW_HERO = {
  kicker: "Case Study",
  title: "PB Art Academy Website",
  subtitle:
    "A premium educational website designed to strengthen PB Art Academy's digital presence and increase student enquiries.",
  shot: {
    src: `${IMG_DIR}/hero-home.png` as string | undefined,
    alt: "PB Art Academy homepage hero section— Where Creativity Comes to Life",
    caption: "Homepage — hero section",
  },
};

export const PBW_FACTS = [
  { label: "Category", value: "Marketing Website" },
  { label: "Industry", value: "Education" },
  { label: "Pages", value: "7 — Home, About, Courses, Gallery, Team, Testimonials, Contact" },
  { label: "Framework", value: "Next.js 14 (App Router)" },
];

export const PBW_OVERVIEW = {
  kicker: "Client Overview",
  heading: "A trusted local art academy, ready for a digital front door.",
  paragraphs: [
    "PB Art Academy runs structured drawing, painting, handwriting and specialised art programs for students of every age — from kindergarten first-strokes to adult and portfolio-level courses.",
    "Word-of-mouth and a loyal parent community had carried the academy a long way, but there was no public website that reflected the quality of the teaching itself: no place to browse courses, see real student work, read reviews, or simply enquire without a phone call.",
    "The brief was to design and build a proper public-facing website — a first impression that matches the academy's reputation, gives prospective parents everything they need to decide and enquire, and works as well on a phone as it does on a desktop.",
  ],
};

export const PBW_GOALS = [
  { icon: "Palette", title: "Brand Identity", desc: "A consistent visual identity — logo, color system and typography — carried across every page." },
  { icon: "Smartphone", title: "Responsive Design", desc: "A layout that holds up perfectly from a parent's phone to a desktop browser." },
  { icon: "BookOpen", title: "Course Showcase", desc: "Clear, browsable course tracks with levels, duration and fees for every program." },
  { icon: "Images", title: "Gallery", desc: "A filterable gallery celebrating real student artwork across mediums." },
  { icon: "GraduationCap", title: "Student Admissions", desc: "A frictionless enquiry flow that turns interest into a booked trial class." },
  { icon: "ShieldCheck", title: "Trust Building", desc: "Real reviews, founder story and stats that reassure a parent before they call." },
  { icon: "Search", title: "SEO", desc: "Structured, semantic pages built to be found by parents searching locally." },
  { icon: "Gauge", title: "Performance", desc: "A fast, modern Next.js build so the site feels instant on any connection." },
];

/**
 * Grouped by page/section of the live site. Each group gets one synthesized
 * paragraph covering purpose, UX decisions, visual hierarchy, branding, user
 * flow and mobile responsiveness — rather than repeating six rigid labels per
 * screenshot, which reads poorly at this many images.
 */
export const PBW_SHOWCASE = [
  {
    id: "home",
    title: "Home",
    paragraph:
      "The homepage carries the full pitch in one scroll: a hero that opens on a real classroom photo and a warm, human headline, straight into a proof strip (rating, reviews), a founder-story preview, the numbers that build credibility, a course-category overview, a gallery teaser, a testimonial, and a closing call-to-action before the footer. Every section hands off cleanly to the next — awareness → credibility → offering → proof → action — which is the actual decision path a parent takes before enquiring. Each block is mobile-first: the two-column hero and image collages stack into single columns, and the stat bands wrap into a 2×2 grid on small screens without losing legibility.",
    shots: [
      { file: `${IMG_DIR}/about-preview.png`, src: `${IMG_DIR}/about-preview.png`, alt: "Homepage About preview with image collage", caption: "About preview — image collage + credibility copy", size: "half" },
      { file: `${IMG_DIR}/stats-band.png`, src: `${IMG_DIR}/stats-band.png`, alt: "Homepage stats band", caption: "Trust stats — students trained, years, programs, teachers", size: "half" },
      { file: `${IMG_DIR}/courses-preview.png`, src: `${IMG_DIR}/courses-preview.png`, alt: "Homepage course categories preview", caption: "Course categories preview", size: "full" },
      { file: `${IMG_DIR}/gallery-preview.png`, src: `${IMG_DIR}/gallery-preview.png`, alt: "Homepage gallery preview grid", caption: "Gallery teaser — student artwork grid", size: "half" },
      { file: `${IMG_DIR}/testimonials-preview.png`, src: `${IMG_DIR}/testimonials-preview.png`, alt: "Homepage testimonial carousel preview", caption: "Testimonial preview carousel", size: "half" },
      { file: `${IMG_DIR}/cta-footer.png`, src: `${IMG_DIR}/cta-footer.png`, alt: "Homepage closing CTA and footer", caption: "Closing CTA + footer", size: "full" },
    ],
  },
  {
    id: "about",
    title: "About",
    paragraph:
      "The About page slows the pace down deliberately — this is where trust is actually built. It opens on the founding story, moves into a vision/mission pairing and the academy's stated values, then closes with a timeline of real milestones. Structuring it as a chronological journey rather than a wall of text gives a skimmable shape to what is otherwise a lot of biography, and the timeline's alternating left/right cards make even a long history easy to scan on both desktop and mobile.",
    shots: [
      { file: `${IMG_DIR}/about-hero.png`, src: `${IMG_DIR}/about-hero.png`, alt: "About page hero — A Story Built With Art, Family, and Vision", caption: "About — hero", size: "full" },
      { file: `${IMG_DIR}/about-vision-mission.png`, src: `${IMG_DIR}/about-vision-mission.png`, alt: "About page vision, mission and values", caption: "Vision, mission and values", size: "full" },
      { file: `${IMG_DIR}/about-journey.png`, src: `${IMG_DIR}/about-journey.png`, alt: "About page milestone timeline", caption: "Our Journey — milestone timeline", size: "full" },
    ],
  },
  {
    id: "courses",
    title: "Courses",
    paragraph:
      "Courses are organised as a tabbed showcase — Drawing, Painting, Handwriting, Adult Courses, Special Courses — so a parent narrows to their child's interest in one click instead of scrolling a long catalogue. Inside each tab, a snapshot card states the structure at a glance (levels, pathway) before the individual course cards go into age range, duration, fee and who each level actually suits, which is exactly the information a parent needs before enquiring.",
    shots: [
      { file: `${IMG_DIR}/courses-hero.png`, src: `${IMG_DIR}/courses-hero.png`, alt: "Courses page hero with category tabs", caption: "Courses — hero + category tabs", size: "full" },
      { file: `${IMG_DIR}/courses-drawing-tab.png`, src: `${IMG_DIR}/courses-drawing-tab.png`, alt: "Drawing course track detail cards", caption: "Drawing track — level-by-level detail", size: "full" },
    ],
  },
  {
    id: "gallery",
    title: "Gallery",
    paragraph:
      "The gallery is the credibility payoff of the whole site — real student work, filterable by medium (Painting, Drawing, Sculpture, Digital, Mixed Media, Watercolor) so a parent can jump straight to the discipline their child is interested in. Square, evenly-cropped cards keep the grid visually calm even though the source artwork varies wildly in subject and color, which matters for a page whose entire job is to look inviting to browse.",
    shots: [
      { file: `${IMG_DIR}/gallery-page.png`, src: `${IMG_DIR}/gallery-page.png`, alt: "Gallery page with filter pills and image grid", caption: "Gallery — filterable student artwork grid", size: "full" },
    ],
  },
  {
    id: "team",
    title: "Team",
    paragraph:
      "The Team page puts two real faces and a personal story behind the brand — the Art Director and the Founder, each with their own path into art education. For a business that is fundamentally about trusting someone with your child, this page does more trust-building work than any stat band could, and it's placed deliberately in the main navigation rather than buried at the bottom of About.",
    shots: [
      { file: `${IMG_DIR}/team-hero.png`, src: `${IMG_DIR}/team-hero.png`, alt: "Team page hero — Meet the Founders and Creative Force", caption: "Team — hero", size: "full" },
      { file: `${IMG_DIR}/team-leadership.png`, src: `${IMG_DIR}/team-leadership.png`, alt: "Team page leadership story cards", caption: "Leadership Story — founder profiles", size: "full" },
    ],
  },
  {
    id: "testimonials",
    title: "Testimonials",
    paragraph:
      "Testimonials get a full dedicated page rather than a homepage afterthought, opening on the headline numbers (rating, recommend rate, awards) before a full grid of real Google reviews with star ratings and reviewer names. Surfacing genuine, dated reviews — not curated pull-quotes — is what makes this page function as proof rather than marketing copy.",
    shots: [
      { file: `${IMG_DIR}/testimonials-hero.png`, src: `${IMG_DIR}/testimonials-hero.png`, alt: "Testimonials page hero with trust stats", caption: "Testimonials — hero + trust stats", size: "full" },
      { file: `${IMG_DIR}/testimonials-reviews.png`, src: `${IMG_DIR}/testimonials-reviews.png`, alt: "Grid of Google review testimonial cards", caption: "Real Google reviews grid", size: "full" },
    ],
  },
  {
    id: "contact",
    title: "Contact",
    paragraph:
      "Contact closes the loop with every channel a parent could want — visit, call, email or message — plus an embedded map and working hours, so there's no dead end for someone ready to act. A structured enquiry form (enquiry type, contact details, location, message) sits alongside a short \"why join\" reassurance panel, keeping the conversion moment and the final trust-building copy on the same screen instead of separating them.",
    shots: [
      { file: `${IMG_DIR}/contact-page.png`, src: `${IMG_DIR}/contact-page.png`, alt: "Contact page with info cards, map and message form", caption: "Contact — info cards, map and message form", size: "full" },
      { file: `${IMG_DIR}/enquiry-form.png`, src: `${IMG_DIR}/enquiry-form.png`, alt: "Enquiry form with why-join reassurance panel", caption: "Enquiry form + reassurance panel", size: "full" },
    ],
  },
];

export const PBW_UIUX = [
  { icon: "Type", title: "Modern typography", desc: "A bold, editorial type scale carries the headlines while body copy stays restrained and easy to read at a glance." },
  { icon: "Palette", title: "Color system", desc: "A warm amber/orange accent on a soft cream base — distinctive, on-brand for a creative academy, and never fighting the artwork it's displaying." },
  { icon: "Menu", title: "Navigation", desc: "A pill-style top nav with a clear active-state highlight, so a parent always knows exactly which page they're on." },
  { icon: "Layout", title: "Hero sections", desc: "Every page opens on its own purpose-built hero — not a repeated banner — so each section immediately signals what it's for." },
  { icon: "MousePointerClick", title: "Call-to-action", desc: "\"Enroll Now\" stays visible in the header on every page, with secondary CTAs (\"Schedule a Visit\", \"View Full Gallery\") placed exactly where interest peaks." },
  { icon: "Smartphone", title: "Responsive layout", desc: "Multi-column heroes, collages and stat bands all collapse gracefully to single-column, thumb-friendly layouts on mobile." },
  { icon: "Sparkles", title: "Animations", desc: "Subtle motion on section entry and hover keeps the site feeling alive without ever slowing a parent down." },
  { icon: "Hand", title: "Micro-interactions", desc: "Hover states on cards and buttons, active-tab highlighting, and a smooth back-to-top control add polish at the small scale." },
  { icon: "ImageIcon", title: "Image presentation", desc: "Consistent rounded corners, soft shadows and generous framing make photos and student artwork feel curated, not just uploaded." },
  { icon: "BookOpen", title: "Visual storytelling", desc: "The page order itself tells a story — creativity, proof, offering, people, reviews, contact — so browsing the site mirrors the trust-building conversation a parent would want to have." },
];

export const PBW_FEATURES = [
  { icon: "Smartphone", title: "Responsive Design", desc: "A fully fluid layout tuned for phones, tablets and desktops alike." },
  { icon: "BookOpen", title: "Course Pages", desc: "Tabbed, level-by-level course tracks with fees and duration." },
  { icon: "Images", title: "Gallery", desc: "A filterable showcase of real student artwork by medium." },
  { icon: "Quote", title: "Testimonials", desc: "A dedicated page of real, dated Google reviews with ratings." },
  { icon: "MapPin", title: "Contact", desc: "Map, working hours, direct contact details and a structured enquiry form." },
  { icon: "Zap", title: "Fast Loading", desc: "Built on Next.js for a snappy, modern loading experience." },
  { icon: "Search", title: "SEO Ready", desc: "Semantic, well-structured pages designed to be found by local search." },
  { icon: "Menu", title: "Modern Navigation", desc: "A clear pill-style nav with active-state highlighting on every page." },
  { icon: "Eye", title: "Accessibility", desc: "Readable type scales, clear contrast and predictable navigation throughout." },
  { icon: "Award", title: "Premium Branding", desc: "A cohesive visual identity carried consistently across all seven pages." },
];

export const PBW_TECH_STACK = [
  { name: "Next.js", meta: "v14 · App Router", desc: "Routing, layouts and page composition, built on the App Router project structure." },
  { name: "React", meta: "v18", desc: "Powers the component-based frontend throughout the site." },
  { name: "TypeScript", meta: "Typed", desc: "Typed components, utilities and shared data structures across the codebase." },
  { name: "Tailwind CSS", meta: "Styling", desc: "Layout, spacing, typography, responsiveness and custom accent-color styling." },
  { name: "Framer Motion", meta: "Animation", desc: "Section-entry animations, transitions and interactive motion effects." },
  { name: "Lucide React", meta: "Icons", desc: "The icon set used across navigation and UI sections." },
  { name: "clsx", meta: "Utility", desc: "Conditional styling and reusable class handling across components." },
  { name: "PostCSS + Autoprefixer", meta: "Build pipeline", desc: "Tailwind processing and cross-browser compatibility in the styling pipeline." },
  { name: "ESLint", meta: "Code quality", desc: "Enforces code quality and consistency across the project." },
  { name: "Component Architecture", meta: "app/ · components/ · lib/", desc: "Reusable UI components, with utilities, data helpers and types kept in lib/." },
];

export const PBW_CHALLENGES = [
  { icon: "Sparkles", title: "A premium first impression", desc: "The site had to read as premium from the very first scroll — no generic template feel — while still feeling warm and approachable for parents." },
  { icon: "Scale", title: "Creativity vs. usability", desc: "Bold, expressive design had to stay out of the way of a parent trying to quickly find a course, a fee, or the enquiry form." },
  { icon: "Smartphone", title: "Responsive layouts", desc: "Image-heavy sections — collages, galleries, timelines — needed layouts that held their visual balance at every screen size, not just desktop." },
  { icon: "Gauge", title: "Performance", desc: "Rich imagery and motion had to be balanced against a fast, modern loading experience." },
  { icon: "BookOpen", title: "Visual storytelling", desc: "Seven separate pages needed to feel like one continuous narrative about the academy, not seven disconnected templates." },
];

export const PBW_RESULTS = [
  { icon: "Globe", title: "Professional online presence", desc: "PB Art Academy now has a public website that matches the quality of its actual teaching." },
  { icon: "Award", title: "Improved branding", desc: "A consistent visual identity now carries across every page, from hero to footer." },
  { icon: "ShieldCheck", title: "Higher trust", desc: "Real reviews, a founder story and clear stats give prospective parents reasons to believe before they ever call." },
  { icon: "Users", title: "Better admissions funnel", desc: "A structured enquiry flow gives interested parents a clear, low-friction next step." },
  { icon: "Smartphone", title: "Improved mobile experience", desc: "Every section was built mobile-first, where most parents are actually browsing from." },
  { icon: "Sparkles", title: "Modern user experience", desc: "Motion, hierarchy and pacing now guide a visitor through the site instead of leaving them to hunt for information." },
];

export const PBW_CLOSING = {
  heading: "A digital front door that finally matches the academy behind it.",
  paragraphs: [
    "The PB Art Academy website turns word-of-mouth reputation into something a prospective parent can browse, verify and act on — courses, real student work, real reviews, and a clear way to reach out, all in one coherent, premium experience.",
    "Built page by page around the site's own navigation — Home, About, Courses, Gallery, Team, Testimonials, Contact — every section has a clear job in the same story: this is a place that teaches art seriously, and it's easy to become part of it.",
  ],
};
