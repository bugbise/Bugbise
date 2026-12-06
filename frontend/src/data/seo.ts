import { posts, products, projects } from "./site.ts";

const SITE_NAME = "BUGBISE";
const DEFAULT_DESCRIPTION =
  "BUGBISE is a digital growth and innovation studio for ambitious businesses, building brands, websites, software, AI and automation.";

export type PageMeta = {
  title: string;
  description: string;
  type?: "website" | "article";
  robots?: string;
};

const notFound: PageMeta = {
  title: "Page Not Found | BUGBISE",
  description: "The page you are looking for could not be found.",
  robots: "noindex,follow",
};

export function getMeta(path: string): PageMeta {
  if (path === "/")
    return {
      title: "BUGBISE | Branding, Digital Growth & AI Products",
      description: DEFAULT_DESCRIPTION,
    };
  if (path === "/services")
    return {
      title: "Digital Marketing, Branding & Web Development | BUGBISE",
      description:
        "Explore BUGBISE digital marketing, brand strategy, creative, web development, software, AI and automation services for growing businesses.",
    };
  if (path === "/work")
    return {
      title: "Selected Branding, Web & Technology Case Studies | BUGBISE",
      description:
        "Explore selected BUGBISE work across brand strategy, digital experiences, marketing, software and intelligent business systems.",
    };
  if (path.startsWith("/work/")) {
    const project = projects.find(
      item => item.slug === path.slice("/work/".length)
    );
    return project
      ? {
          title: `${project.name} Case Study | BUGBISE`,
          description: `${project.description} Results: ${project.result}.`,
          type: "article",
        }
      : notFound;
  }
  if (path === "/products")
    return {
      title: "Digital Products & AI Innovation | BUGBISE",
      description:
        "Discover BUGBISE digital products for AI operations, growth intelligence and workflow automation.",
    };
  if (path.startsWith("/products/")) {
    const product = products.find(
      item => item.slug === path.slice("/products/".length)
    );
    return product
      ? {
          title: `${product.name} | BUGBISE Products`,
          description: product.description,
          robots: "noindex,follow",
        }
      : notFound;
  }
  if (path === "/blog")
    return {
      title: "Business Growth, Design & AI Insights | BUGBISE Journal",
      description:
        "Read BUGBISE perspectives on business growth, creativity, technology, AI and building momentum.",
    };
  if (path.startsWith("/blog/")) {
    const post = posts.find(item => item.slug === path.slice("/blog/".length));
    return post
      ? {
          title: `${post.title} | BUGBISE Journal`,
          description: post.excerpt,
          type: "article",
          robots: "noindex,follow",
        }
      : notFound;
  }
  if (path === "/admin")
    return {
      title: "Admin | BUGBISE",
      description: "Private BUGBISE administration workspace.",
      robots: "noindex,nofollow",
    };
  if (path === "/404") return notFound;
  return notFound;
}

export function getSeoPaths(): string[] {
  return [
    "/",
    "/services",
    "/work",
    ...projects.map(project => `/work/${project.slug}`),
    "/products",
    ...products.map(product => `/products/${product.slug}`),
    "/blog",
    ...posts.map(post => `/blog/${post.slug}`),
    "/admin",
    "/404",
  ];
}

export { DEFAULT_DESCRIPTION, SITE_NAME };
