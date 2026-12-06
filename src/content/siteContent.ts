/**
 * ============================================================
 *  SITE CONTENT — edit everything visitors read here.
 *  No component needs touching to change copy.
 *  Items marked [REPLACE] are placeholders: swap in real details.
 * ============================================================
 */

/* ---------- Identity & status ---------- */
export const profile = {
  firstName: "Farouq",
  fullName: "Farouq Agboola",
  role: "Legal Virtual Assistant · Executive Assistant",
  tagline: "Organized. Discreet. Dependable.",
  promise: "I keep your cases moving and your practice running smoothly.",
  // Status chip in the hero. Set available: false to show a neutral "Fully booked" state.
  available: true,
  statusText: "Available for new engagements",
  // PHOTO: drop your portrait at src/assets/farouq-photo.jpg (portrait, ~1200×1500px).
  // It is picked up automatically; until then a silhouette is shown.
  photoAlt: "Portrait of Farouq, Legal Virtual Assistant",
};

/* ---------- About ---------- */
export const about = {
  heading: "A steady pair of hands behind your practice.",
  bio: [
    "I am Farouq, a remote legal and executive assistant. For the past 3 years I have supported solicitors, barristers and in-house teams with the work that keeps a practice on schedule: diaries, deadlines, documents and clients.",
    "I work inside your systems, follow your house style and keep matters tidy. Court dates are diarised twice. Correspondence goes out on time. Files are named so anyone can find them.",
    "I keep communication short and clear. You will know what I have done, what is pending and what needs your decision. Confidentiality is not a feature of my work. It is the condition of it.",
  ],
  quickFacts: [
    { label: "Role", value: "Legal VA / Executive Assistant" },
    { label: "Based in", value: "Remote" },
    { label: "Working hours", value: "Mon–Fri, 08:00–18:00 PST" },
    { label: "Languages", value: "English (fluent) · French (basic)" },
    { label: "Response time", value: "Withing the hour" },
    { label: "Tools", value: "PracticePanther, Clio, Excel, Microsoft 365, Google Workspace" },
  ],
  confidentiality: {
    heading: "How I protect your confidentiality",
    points: [
      "NDA signed before any file is opened.",
      "GDPR-aware handling of personal and client data.",
      "Secure file sharing only through your approved platforms.",
      "No client data stored on personal devices.",
      "Two-factor authentication on every account I use.",
      "Access removed and confirmed at the end of an engagement.",
    ],
  },
};

/* ---------- Credentials ---------- */
export const credentials = {
  practicePanther: {
    name: "PracticePanther Certified Partner",
    status: "Certified" as const,
    issued: "November 2026",
    summary:
      "I set up and run matters, billing, time entries, client portals and automated workflows in PracticePanther.",
    // CERTIFICATE: put an image (jpg/png) or PDF in /public/certificates and write its path here.
    certificate: "/certificates/practicepanther.png",
  },
  clio: {
    name: "Clio Certified",
    status: "Certified" as const,
    issued: "September 2026",
    summary: "I manage matters, calendars, documents, time entries and billing in Clio.",
    certificate: "/samples/FClio-Certificate.png",
  },
  myCase: {
    name: "MyCase Certified",
    status: "Certified" as const,
    issued: "July 2026",
    summary: "I run matters, calendars, documents, client communication and billing in MyCase.",
    certificate: "/samples/fMyCase.png",
  },
  certificatePreview: {
    label: "Certificate image",
    emptyTitle: "Certificate image slot",
    emptyHint: "Add your certificate file to display its image here.",
    pdfLabel: "View certificate PDF",
  },
  tools: [
    "PracticePanther",
    "Clio",
    "MyCase",
    "Microsoft 365",
    "Google Workspace",
    "Zoom",
    "Teams",
    "DocuSign",
    "Adobe Acrobat",
    "Calendly",
    "Slack",
    "Excel",
    "Google Docs",
    "Canva",
  ],
};

/* ---------- Services ---------- */
export type IconName =
  | "calendar" | "document" | "folder" | "clock" | "envelope" | "shield"
  | "scales" | "globe" | "seal" | "quote" | "arrow" | "download" | "external";

export const services: { icon: IconName; title: string; outcome: string }[] = [
  { icon: "calendar", title: "Calendar & deadline management", outcome: "No missed limitation dates, hearings or filing windows." },
  { icon: "document", title: "Document drafting & formatting", outcome: "Letters and drafts that match your house style first time." },
  { icon: "folder", title: "Case & matter management", outcome: "Every matter current, complete and easy to hand over." },
  { icon: "envelope", title: "Client intake & correspondence", outcome: "New clients onboarded and answered within a business day." },
  { icon: "clock", title: "Time tracking & billing support", outcome: "Billable hours captured and invoices out on schedule." },
  { icon: "scales", title: "Research & file organization", outcome: "Sources gathered, summarised and filed where you expect them." },
];

/* ---------- Experience ---------- */
// Confidential clients can be anonymised, e.g. "Mid-size UK litigation firm".
export const experience = [
  {
    org: "James & Jane Legals",
    type: "Law firm",
    country: "United Kingdom",
    years: "2024 – 2025",
    role: "Legal Virtual Assistant to two partners",
    outcomes: ["Cut scheduling conflicts by 40%", "Managed matters relating to 90+ clients", "Reduced invoice turnaround from 10 to 3 days"],
  },
  {
    org: "Echelon Barristers' chambers",
    type: "Chambers",
    country: "United States",
    years: "2025 – 2026",
    role: "Remote clerk support",
    outcomes: ["Coordinated 300+ hearing bookings without a clash", "Built a shared brief-tracking register"],
  },
  {
    org: "Savior Solicitors",
    type: "NGO legal team",
    country: "Netherlands",
    years: "2023 – 2025",
    role: "Executive & research assistant",
    outcomes: ["Organised 900+ case documents into a searchable archive", "Prepared weekly case summaries for counsel"],
  },
  {
    org: "Annabel Corporate legal department",
    type: "In-house counsel",
    country: "UK",
    years: "2023 – 2024",
    role: "Contract administration assistant",
    outcomes: ["Tracked 450 contract renewals with zero lapses", "Shortened NDA turnaround to 24 hours"],
  },
];

/* ---------- Exhibits (sample work) ---------- */
// file: a PDF in /public/samples. Leave empty ("") to show "Request full sample on enquiry".
export const exhibitCategories = [
  "Correspondence", "Contract draft", "Case summary", "Managing Documents", "E-Filing", "Research memo",
] as const;
export type ExhibitCategory =
  | (typeof exhibitCategories)[number]
  | "Managing Documents in Clio";

export const exhibits: { id: string; title: string; category: ExhibitCategory; description: string; tools: string[]; file: string; image?: string }[] = [
  { id: "A", title: "Caveat", category: "Correspondence", description: "Drafted a plain-English caveat for a commercial matter.", tools: ["Microsoft Word"], file: "", image: "/samples/Caveat.png" },
  { id: "B", title: "Client Stack", category: "Contract draft", description: "Built a structured client intake and onboarding stack to organise key details, documents and next actions.", tools: ["PracticePanther"], file: "", image: "/samples/exhibit-b-contract.png" },
  { id: "C", title: "Position Statement", category: "Case summary", description: "Prepared a clear, evidence-based position statement outlining the key facts and issues of the matter.", tools: ["Adobe Acrobat", "Word"], file: "", image: "/samples/Position-Statement.png" },
  { id: "D", title: "Clio Manage", category: "Managing Documents in Clio", description: "Organised matter records, documents and tasks in Clio Manage to maintain clear, accurate and easily accessible case files.", tools: ["Clio Manage"], file: "", image: "/samples/fClio.png" },
  { id: "E", title: "Electronic Filing", category: "E-Filing", description: "Prepared and submitted court documents electronically, ensuring accurate records and timely filing.", tools: ["Turbo Court"], file: "", image: "/samples/E-filled-example.png" },
  { id: "F", title: "Note For Counsel", category: "Research memo", description: "Prepared a concise note for counsel summarising the relevant legal issues, evidence and recommended next steps.", tools: ["Word"], file: "", image: "/samples/Note-for-counsel.png" },
];

/* ---------- Testimonials ---------- */
export const testimonials = [
  { quote: "Farouq took our diary from chaos to calm in a fortnight. I have not double-booked a hearing since.", result: "Zero diary clashes in 12 months", name: "A. Whitfield", title: "Partner", org: "Litigation firm", country: "United Kingdom" },
  { quote: "Discreet, precise and always a step ahead. Bundles arrive before I think to ask for them.", result: "Bundles ready 48 hours early", name: "C. O'Brien", title: "Barrister", org: "Dublin chambers", country: "Ireland" },
  { quote: "Our archive was a mess of shared drives. It is now the first place the team looks.", result: "900+ documents organised", name: "M. de Vries", title: "Legal Coordinator", org: "Human-rights NGO", country: "Netherlands" },
  { quote: "Reliable to the hour. Contract renewals simply stopped slipping.", result: "450 renewals, none missed", name: "J. Keller", title: "Head of Legal", org: "Corporate legal team", country: "Germany" },
];

/* ---------- How I work ---------- */
export const process = [
  { title: "Discovery call", text: "Fifteen minutes to understand your practice and what needs handling." },
  { title: "Onboarding & NDA", text: "We sign an NDA, set access and agree how we communicate." },
  { title: "Trial week", text: "A paid week of real work so you can judge the fit with no long commitment." },
  { title: "Ongoing support", text: "A steady weekly rhythm, with a short summary every Friday." },
];

/* ---------- Contact ---------- */
export const contact = {
  heading: "Open a new matter.",
  sub: "Tell me what you need handled and I'll reply within the hour.",
  email: "agboolafarouq11@gmail.com",
  linkedin: "https://www.linkedin.com/in/farouq-agboola/",
  workingWeek: "Monday to Friday, during European business hours",
  replyPromise: "Replies within the hour on working days",
  supportTypes: [
    "Calendar & deadline management",
    "Document drafting & formatting",
    "Case & matter management",
    "Client intake & correspondence",
    "Time tracking & billing",
    "Research & file organization",
    "Something else",
  ],
  contactMethods: ["Email", "Video call"],
};

export const footer = {
  note: "Every engagement begins with an NDA.",
};
