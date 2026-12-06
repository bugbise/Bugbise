export type Mode = "growth" | "innovation";

export const modeContent = {
  growth: {
    eyebrow: "GROWTH / 01",
    title: "BUILD YOUR BRAND.\nGROW YOUR BUSINESS.",
    description:
      "Strategy, creativity and technology designed to move businesses forward.",
    primary: "Start a Project",
    secondary: "View Our Work",
    nav: ["Services", "Solutions", "Work", "About", "Contact"],
    accent: "gold",
  },
  innovation: {
    eyebrow: "INNOVATION / 02",
    title: "TURN IDEAS\nINTO PRODUCTS.",
    description:
      "We design and build intelligent digital products, software and technology solutions for the future.",
    primary: "Explore Products",
    secondary: "Build With Us",
    nav: ["Technology", "AI", "Solutions", "Products", "Labs", "Contact"],
    accent: "white",
  },
} as const;

export const growthServices = [
  {
    number: "01",
    title: "Digital Marketing",
    description: "Demand systems that turn attention into measurable momentum.",
    items: [
      "SEO & SEM",
      "Performance Marketing",
      "Lead Generation",
      "Content Marketing",
    ],
  },
  {
    number: "02",
    title: "Branding",
    description:
      "Distinct identities built to be remembered, trusted and chosen.",
    items: [
      "Brand Strategy",
      "Visual Identity",
      "Packaging Design",
      "Brand Guidelines",
    ],
  },
  {
    number: "03",
    title: "Social & Creative",
    description:
      "Cultural ideas, content and campaigns that earn real attention.",
    items: [
      "Social Strategy",
      "Creative Campaigns",
      "Video & Motion",
      "AI Creative",
    ],
  },
  {
    number: "04",
    title: "Web & Digital",
    description:
      "Conversion-ready digital experiences for ambitious businesses.",
    items: ["Web Development", "Landing Pages", "E-commerce", "UI/UX Design"],
  },
];

export const innovationServices = [
  {
    number: "01",
    title: "Software Development",
    description:
      "Digital products engineered around your customers and operations.",
    items: [
      "Web Applications",
      "Mobile Apps",
      "SaaS Platforms",
      "API Development",
    ],
  },
  {
    number: "02",
    title: "Artificial Intelligence",
    description:
      "Practical AI systems that make teams sharper and businesses faster.",
    items: ["AI Agents", "AI Chatbots", "AI Automation", "Custom AI Solutions"],
  },
  {
    number: "03",
    title: "Automation",
    description:
      "Intelligent workflows that remove friction from everyday work.",
    items: [
      "Workflow Automation",
      "CRM Automation",
      "WhatsApp Automation",
      "AI-powered Workflows",
    ],
  },
  {
    number: "04",
    title: "Data & Infrastructure",
    description: "Reliable foundations for insight, security and scale.",
    items: [
      "Analytics & BI",
      "Cloud Solutions",
      "Security Audits",
      "Monitoring",
    ],
  },
];

export const projects = [
  {
    slug: "northstar-finance",
    name: "Northstar Finance",
    client: "Northstar",
    category: "Technology",
    description: "A new digital operating system for a modern wealth brand.",
    tags: ["Strategy", "Product", "Web"],
    result: "+42% qualified leads",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=85",
  },
  {
    slug: "aura-house",
    name: "Aura House",
    client: "Aura House",
    category: "Branding",
    description:
      "A sharper point of view for a design-first hospitality group.",
    tags: ["Branding", "Campaign", "Content"],
    result: "3.4× social reach",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",
  },
  {
    slug: "kinetic-commerce",
    name: "Kinetic Commerce",
    client: "Kinetic",
    category: "Web",
    description:
      "Commerce infrastructure built for a faster, smarter retail journey.",
    tags: ["E-commerce", "UX", "Automation"],
    result: "−28% checkout drop-off",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=85",
  },
  {
    slug: "atlas-ai",
    name: "Atlas AI",
    client: "Atlas Labs",
    category: "AI",
    description: "Making complex intelligence feel simple, useful and human.",
    tags: ["AI", "Product", "Motion"],
    result: "12 hrs saved / week",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=85",
  },
  {
    slug: "morrow-mobility",
    name: "Morrow Mobility",
    client: "Morrow",
    category: "Marketing",
    description:
      "A category launch that moved a new mobility idea into culture.",
    tags: ["Campaign", "Social", "Film"],
    result: "8.1M organic views",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=85",
  },
  {
    slug: "signal-ops",
    name: "Signal Ops",
    client: "Signal",
    category: "Automation",
    description: "One calm command centre for a high-growth operations team.",
    tags: ["Automation", "Dashboard", "Data"],
    result: "−64% manual tasks",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=85",
  },
];

export const products = [
  {
    slug: "bugbise-orbit",
    name: "Orbit",
    category: "AI OPERATIONS",
    status: "BETA",
    description:
      "An intelligent command layer for teams that want more signal and less noise.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
  },
  {
    slug: "bugbise-pulse",
    name: "Pulse",
    category: "GROWTH INTELLIGENCE",
    status: "COMING SOON",
    description:
      "A living view of the signals shaping your next growth decision.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
  },
  {
    slug: "bugbise-flow",
    name: "Flow",
    category: "AUTOMATION",
    status: "LIVE",
    description:
      "Beautifully simple workflow automation for ambitious businesses.",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=85",
  },
];

export const posts = [
  {
    slug: "the-new-growth-stack",
    category: "PERSPECTIVE",
    date: "08.09.26",
    title: "The new growth stack is creative, connected and intelligent.",
    excerpt:
      "Why the next generation of ambitious businesses will stop separating marketing from technology.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
  },
  {
    slug: "designing-for-momentum",
    category: "FIELD NOTES",
    date: "22.08.26",
    title: "Designing for momentum, not just attention.",
    excerpt:
      "A practical look at building brand systems that keep moving after launch day.",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=85",
  },
  {
    slug: "ai-with-intent",
    category: "LABS",
    date: "10.08.26",
    title: "AI with intent: from novelty to operating leverage.",
    excerpt:
      "The questions worth asking before introducing AI into a real business.",
    image:
      "https://images.unsplash.com/photo-1676299081847-824916de030a?auto=format&fit=crop&w=1200&q=85",
  },
];

export const testimonials = [
  {
    quote:
      "BUGBISE gave our ambition a sharper shape—and then built the system to take it further.",
    name: "Rhea Mehta",
    role: "Founder, Northstar",
  },
  {
    quote:
      "The rare partner that can move from a brand idea to a working product without losing the thread.",
    name: "Arjun Rao",
    role: "CEO, Kinetic",
  },
];

export const categories = [
  "All",
  "Branding",
  "Web",
  "Marketing",
  "Creative",
  "Technology",
  "AI",
  "Automation",
];

export const getModeServices = (mode: Mode) =>
  mode === "growth" ? growthServices : innovationServices;
