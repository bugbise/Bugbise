import "./_core/bootstrapEnv";
import { count } from "drizzle-orm";
import { getDb } from "./db";
import {
  blogPosts,
  products,
  projects,
  services,
  testimonials,
} from "../drizzle/schema";

async function seed() {
  const db = await getDb();
  if (!db) throw new Error("DATABASE_URL is not configured");

  const [serviceCount] = await db.select({ count: count() }).from(services);
  if (Number(serviceCount?.count || 0) === 0) {
    await db.insert(services).values([
      {
        title: "Digital Marketing",
        slug: "digital-marketing",
        mode: "growth",
        description:
          "Demand systems that turn attention into measurable momentum.",
        items:
          "SEO & SEM|Performance Marketing|Lead Generation|Content Marketing",
        sortOrder: 1,
      },
      {
        title: "Branding",
        slug: "branding",
        mode: "growth",
        description:
          "Distinct identities built to be remembered, trusted and chosen.",
        items:
          "Brand Strategy|Visual Identity|Packaging Design|Brand Guidelines",
        sortOrder: 2,
      },
      {
        title: "Software Development",
        slug: "software-development",
        mode: "innovation",
        description:
          "Digital products engineered around your customers and operations.",
        items: "Web Applications|Mobile Apps|SaaS Platforms|API Development",
        sortOrder: 3,
      },
      {
        title: "Artificial Intelligence",
        slug: "artificial-intelligence",
        mode: "innovation",
        description:
          "Practical AI systems that make teams sharper and businesses faster.",
        items: "AI Agents|AI Chatbots|AI Automation|Custom AI Solutions",
        sortOrder: 4,
      },
    ]);
  }

  const [productCount] = await db.select({ count: count() }).from(products);
  if (Number(productCount?.count || 0) === 0) {
    await db.insert(products).values([
      {
        name: "Orbit",
        slug: "bugbise-orbit",
        category: "AI OPERATIONS",
        status: "BETA",
        description:
          "An intelligent command layer for teams that want more signal and less noise.",
        coverImage:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
        isFeatured: 1,
      },
      {
        name: "Pulse",
        slug: "bugbise-pulse",
        category: "GROWTH INTELLIGENCE",
        status: "COMING SOON",
        description:
          "A living view of the signals shaping your next growth decision.",
        coverImage:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
        isFeatured: 1,
      },
      {
        name: "Flow",
        slug: "bugbise-flow",
        category: "AUTOMATION",
        status: "LIVE",
        description:
          "Beautifully simple workflow automation for ambitious businesses.",
        coverImage:
          "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=85",
        isFeatured: 1,
      },
    ]);
  }

  const [projectCount] = await db.select({ count: count() }).from(projects);
  if (Number(projectCount?.count || 0) === 0) {
    await db.insert(projects).values([
      {
        name: "Northstar Finance",
        slug: "northstar-finance",
        client: "Northstar",
        category: "Technology",
        description:
          "A new digital operating system for a modern wealth brand.",
        technologies: "Strategy|Product|Web",
        results: "+42% qualified leads",
        coverImage:
          "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=85",
        isFeatured: 1,
      },
      {
        name: "Aura House",
        slug: "aura-house",
        client: "Aura House",
        category: "Branding",
        description:
          "A sharper point of view for a design-first hospitality group.",
        technologies: "Branding|Campaign|Content",
        results: "3.4× social reach",
        coverImage:
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",
        isFeatured: 1,
      },
      {
        name: "Atlas AI",
        slug: "atlas-ai",
        client: "Atlas Labs",
        category: "AI",
        description:
          "Making complex intelligence feel simple, useful and human.",
        technologies: "AI|Product|Motion",
        results: "12 hrs saved / week",
        coverImage:
          "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=85",
        isFeatured: 1,
      },
    ]);
  }

  const [blogCount] = await db.select({ count: count() }).from(blogPosts);
  if (Number(blogCount?.count || 0) === 0) {
    await db.insert(blogPosts).values([
      {
        title: "The new growth stack is creative, connected and intelligent.",
        slug: "the-new-growth-stack",
        excerpt:
          "Why the next generation of ambitious businesses will stop separating marketing from technology.",
        content: "The most useful ideas rarely arrive fully formed.",
        author: "BUGBISE",
        category: "PERSPECTIVE",
        mode: "growth",
        isPublished: 1,
        publishedAt: new Date(),
        seoTitle: "The new growth stack",
        seoDescription:
          "Marketing and technology are becoming one connected growth system.",
      },
      {
        title: "Designing for momentum, not just attention.",
        slug: "designing-for-momentum",
        excerpt:
          "A practical look at building brand systems that keep moving after launch day.",
        content: "A brand is a system for making the next move easier.",
        author: "BUGBISE",
        category: "FIELD NOTES",
        mode: "growth",
        isPublished: 1,
        publishedAt: new Date(),
        seoTitle: "Designing for momentum",
        seoDescription: "How to build brand systems that compound.",
      },
      {
        title: "AI with intent: from novelty to operating leverage.",
        slug: "ai-with-intent",
        excerpt:
          "The questions worth asking before introducing AI into a real business.",
        content: "AI is most useful when it is attached to a real constraint.",
        author: "BUGBISE",
        category: "LABS",
        mode: "innovation",
        isPublished: 1,
        publishedAt: new Date(),
        seoTitle: "AI with intent",
        seoDescription: "Moving AI from novelty to leverage.",
      },
    ]);
  }

  const [testimonialCount] = await db
    .select({ count: count() })
    .from(testimonials);
  if (Number(testimonialCount?.count || 0) === 0) {
    await db.insert(testimonials).values([
      {
        clientName: "Rhea Mehta",
        company: "Northstar",
        designation: "Founder",
        testimonial:
          "BUGBISE gave our ambition a sharper shape—and then built the system to take it further.",
        rating: 5,
      },
      {
        clientName: "Arjun Rao",
        company: "Kinetic",
        designation: "CEO",
        testimonial:
          "The rare partner that can move from a brand idea to a working product without losing the thread.",
        rating: 5,
      },
    ]);
  }

  console.log("BUGBISE demo content seeded.");
}

seed().catch(error => {
  console.error(error);
  process.exit(1);
});
