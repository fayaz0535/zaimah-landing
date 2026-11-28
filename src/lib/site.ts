/**
 * Single source of truth for every fact the site states about the company.
 * Edit here, and the page, metadata, JSON-LD, chatbot prompt and legal pages
 * all update together.
 */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://zaimahtech.ae";

export const COMPANY = {
  name: "ZAIMAH Technologies",
  legalName: "ZAIMAH Technologies FZE",
  tagline: "Think Forward. Build Different.",
  /** Where the team works from. */
  location: "Dubai, UAE",
  /** Where the company is licensed. SHAMS is in Sharjah, not Dubai. */
  licence: "SHAMS Free Zone, Sharjah, UAE",
  licenceShort: "SHAMS FZE licensed",
  email: "fayaz@zaimahtech.ae",
  /** UAE moved to a Monday–Friday working week in 2022. */
  hours: "Mon–Fri, 9am–6pm GST",
  responseTime: "within one business day",
  founder: { name: "Sheik Fayazuddin", role: "Founder" },
  linkedin: "https://www.linkedin.com/company/zaimahtech",
  foundedYear: 2025,
} as const;

export const PRODUCTS = {
  funnl: {
    name: "funnl",
    url: "https://funnl.zaimahtech.ae",
    status: "Live" as const,
    category: "AI customer acquisition",
    agentName: "Fatimah",
    headline: "The AI agent that turns WhatsApp conversations into booked appointments.",
    description:
      "AI-powered WhatsApp booking and lead qualification for UAE SMEs. Qualifies leads, books against live availability, and handles reminders and reschedules without a human in the loop.",
    features: [
      "Qualifies leads and books appointments 24/7 on WhatsApp",
      "Handles reschedules, follow-ups and reminders automatically",
      "Availability-aware booking with staff assignment",
      "Campaigns and a real-time analytics dashboard",
    ],
    audience: "Salons · clinics · real estate · gyms · home services",
    cta: "Visit funnl",
  },
  sprintx: {
    name: "SprintX",
    url: "https://sprintx.zaimahtech.ae",
    status: "Early access" as const,
    category: "AI software delivery",
    headline: "Your engineering team's AI co-pilot, from feature request to reviewed pull request.",
    description:
      "Autonomous software delivery. Nine specialised AI agents take a natural-language feature request through stories, architecture, code, tests, security review and a GitHub pull request.",
    features: [
      "9 AI agents: PO, Architect, Developer, QA, Security, DevOps and more",
      "Natural language to full SDLC: stories, code, tests, PRs",
      "GitHub integration that opens PRs on your repository",
      "LangGraph orchestration for auditable multi-agent reasoning",
    ],
    audience: "Engineering teams · CTOs · product leaders · scale-ups",
    cta: "Request early access",
  },
} as const;

export type ServiceId =
  | "ai-development"
  | "it-consulting"
  | "saas-products"
  | "web-hosting"
  | "online-training"
  | "digital-marketing";

export const SERVICES: ReadonlyArray<{
  id: ServiceId;
  title: string;
  short: string;
  description: string;
  icon: "brain" | "chart" | "laptop" | "server" | "graduation" | "megaphone";
  accent: "indigo" | "teal";
}> = [
  {
    id: "ai-development",
    title: "AI-Driven Development",
    short: "Custom AI systems",
    description:
      "Custom AI applications built around your business logic: intelligent automation, conversational agents, and decision-support systems.",
    icon: "brain",
    accent: "indigo",
  },
  {
    id: "it-consulting",
    title: "IT Consulting",
    short: "Strategy to roadmap",
    description:
      "Technology advisory that modernises infrastructure, streamlines processes, and gives you a realistic roadmap for scale.",
    icon: "chart",
    accent: "teal",
  },
  {
    id: "saas-products",
    title: "SaaS Products",
    short: "funnl and SprintX",
    description:
      "Purpose-built software for UAE businesses. funnl handles WhatsApp booking; SprintX automates software delivery.",
    icon: "laptop",
    accent: "indigo",
  },
  {
    id: "web-hosting",
    title: "Web & Hosting",
    short: "Fast, managed, secure",
    description:
      "High-performance websites and managed hosting, secured and tuned for audiences in the UAE and GCC.",
    icon: "server",
    accent: "teal",
  },
  {
    id: "online-training",
    title: "Online Training",
    short: "Practical AI upskilling",
    description:
      "Industry-focused technology and AI training for professionals and teams, delivered online at your own pace.",
    icon: "graduation",
    accent: "indigo",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    short: "SEO, content, growth",
    description:
      "Data-driven SEO, content and AI growth tooling that turns visibility into qualified leads.",
    icon: "megaphone",
    accent: "teal",
  },
];

/** Interest options shown in the contact form select. */
export const CONTACT_INTERESTS = [
  ...SERVICES.map((s) => s.title),
  "funnl (WhatsApp booking AI)",
  "SprintX (AI software delivery)",
  "Something else",
] as const;

/**
 * Numbers shown in the hero and about section.
 * Keep these defensible; they appear in marketing copy and search snippets.
 */
export const STATS = [
  { value: "20+", label: "Years in enterprise technology" },
  { value: "2", label: "Live AI platforms" },
  { value: "24/7", label: "AI agents on duty" },
  { value: "< 1 day", label: "Typical response time" },
] as const;

/**
 * Trust badges. Each one is a claim; keep only those you can evidence.
 */
export const TRUST_BADGES = [
  { label: "UAE AI Vision 2031 aligned", flag: "🇦🇪" },
  { label: COMPANY.licenceShort, flag: "🏢" },
  { label: "Built on WhatsApp Business API", flag: "💬" },
  { label: "UAE PDPL-compliant data handling", flag: "🔒" },
] as const;

export const PROCESS = [
  {
    step: "01",
    title: "Discover",
    body: "We map your market, workflows and constraints before a line of code is written, so what we build fits how you operate.",
  },
  {
    step: "02",
    title: "Design",
    body: "Flows, data and interfaces are designed and reviewed with you up front. No surprises halfway through a build.",
  },
  {
    step: "03",
    title: "Build",
    body: "Short sprints with working software at the end of each one. You see real progress weekly, not a demo at the end.",
  },
  {
    step: "04",
    title: "Launch & grow",
    body: "We deploy, monitor and keep improving after go-live. Most of our work is long-term partnership, not one-off projects.",
  },
] as const;

export const WHY_US = [
  "Deep expertise in AI, SaaS and enterprise software",
  "UAE-first thinking: we build for how business works here",
  "Full-stack, from strategy through to production and support",
  "Long-term partnerships rather than one-off projects",
] as const;

/**
 * Testimonials. These must be real, attributable and used with permission.
 * They are deliberately NOT emitted as Review structured data.
 */
export const TESTIMONIALS = [
  {
    quote:
      "funnl transformed how we handle bookings. Our WhatsApp leads are now automatically qualified and booked, and confirmed appointments are up 40%.",
    name: "Mohammed Al Rashid",
    role: "CEO, Shave Crave Salon",
  },
  {
    quote:
      "The AI consulting from ZAIMAH helped us map a digital transformation roadmap that actually made sense for our size and budget.",
    name: "Aisha Binti Khalid",
    role: "Director, Dubai Wellness Clinic",
  },
  {
    quote:
      "Their team understood our market. The solution they built wasn't generic. It was built for how real estate works in Dubai.",
    name: "Carlos Rivera",
    role: "Manager, Sunset Real Estate",
  },
] as const;

export const FAQ = [
  {
    q: "What does ZAIMAH Technologies actually do?",
    a: `We build and run AI-powered software. That means two products of our own, ${PRODUCTS.funnl.name} and ${PRODUCTS.sprintx.name}, plus custom AI development, IT consulting, web and hosting, training and digital marketing for businesses in the UAE and the wider GCC.`,
  },
  {
    q: "Who do you work with?",
    a: "Mostly owner-led SMEs and growing mid-size companies in the UAE: salons, clinics, real estate agencies, gyms, home services and technology teams. We also take on consulting engagements with larger organisations.",
  },
  {
    q: `How does ${PRODUCTS.funnl.name} work?`,
    a: `${PRODUCTS.funnl.name} puts an AI agent on your WhatsApp Business number. It answers enquiries instantly, qualifies the lead, books against your live calendar, assigns staff and sends reminders. You see everything in a dashboard and step in whenever you want to.`,
  },
  {
    q: "How quickly do you respond to an enquiry?",
    a: `We reply to every message ${COMPANY.responseTime}, usually faster during working hours (${COMPANY.hours}).`,
  },
  {
    q: "Where are you based and licensed?",
    a: `We work from ${COMPANY.location} and the company is licensed in ${COMPANY.licence}. We serve clients across the UAE and remotely across the GCC.`,
  },
  {
    q: "How is pricing structured?",
    a: `${PRODUCTS.funnl.name} is subscription-based. Consulting and development work is scoped and quoted per engagement after a discovery call. Get in touch and we will give you a clear number.`,
  },
] as const;

export const NAV_LINKS = [
  { href: "/#services", label: "Services", section: "services" },
  { href: "/#products", label: "Products", section: "products" },
  { href: "/#about", label: "About", section: "about" },
  { href: "/blog", label: "Blog", section: null },
  { href: "/#contact", label: "Contact", section: "contact" },
] as const;
