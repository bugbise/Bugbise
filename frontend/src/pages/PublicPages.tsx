import { ArrowLeft, ArrowUpRight, Check, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useLocation, useRoute } from "wouter";
import { AnimatedBackdrop } from "@/components/AnimatedBackdrop";
import { BrandLogo } from "@/components/BrandLogo";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { ThemeToggle } from "@/contexts/ThemeContext";
import NotFound from "@/pages/NotFound";
import {
  categories,
  posts,
  products,
  projects,
  growthServices,
  innovationServices,
} from "@/data/site";

function PageShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#e8e8e3] text-[#171717]">
      <AnimatedBackdrop />
      <header className="relative z-10 border-b border-black/15">
        <div className="container flex h-24 items-center justify-between">
          <Link
            href="/"
            className="flex items-center"
            aria-label="BUGBISE home"
          >
            <BrandLogo variant="horizontal" />
          </Link>
          <Link
            href="/"
            className="text-[10px] font-bold uppercase tracking-[.15em] text-black/55 hover:text-[#d7b873]"
          >
            Back to home ↗
          </Link>
          <ThemeToggle className="text-[#171717] dark:text-[#f2f0e9]" />
        </div>
      </header>
      <main className="relative z-10">
        <section className="border-b border-black/15 py-24 md:py-32">
          <div className="container">
            <div className="eyebrow mb-5">{eyebrow}</div>
            <h1 className="section-title max-w-4xl whitespace-pre-line">
              {title}
            </h1>
            {intro && (
              <p className="body-copy mt-8 max-w-xl text-base">{intro}</p>
            )}
          </div>
        </section>
        {children}
      </main>
      <footer className="relative z-10 border-t border-black/15 py-8">
        <div className="container flex justify-between text-[10px] uppercase tracking-[.13em] text-black/35">
          <span>© 2026 BUGBISE</span>
          <span>IDEAS BEYOND TOMORROW</span>
        </div>
      </footer>
    </div>
  );
}

export function ServicesPage() {
  const all = [...growthServices, ...innovationServices];
  return (
    <PageShell
      eyebrow="Capabilities / What we do"
      title="BUILT FOR THE\nNEXT MOVE."
      intro="A connected set of capabilities for businesses that want to move with more clarity, velocity and intent."
    >
      <section className="py-24">
        <div className="container grid gap-px bg-black/10 md:grid-cols-2">
          {all.map((service, i) => (
            <article
              key={`${service.title}-${i}`}
              className="bg-[#e8e8e3] p-8 md:p-12"
            >
              <span className="font-mono text-xs text-[#d7b873]">
                0{(i % 4) + 1}
              </span>
              <h2 className="mt-16 text-3xl font-semibold tracking-[-.05em]">
                {service.title}
              </h2>
              <p className="body-copy mt-4 max-w-sm">{service.description}</p>
              <ul className="mt-8 space-y-3 border-t border-black/15 pt-6">
                {service.items.map(item => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-xs uppercase tracking-[.1em] text-black/55"
                  >
                    <Check size={13} className="text-[#d7b873]" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

export function WorkPage() {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All"
      ? projects
      : projects.filter(project => project.category === filter);
  return (
    <PageShell
      eyebrow="Portfolio / Selected work"
      title="WORK THAT\nMOVES PEOPLE."
      intro="A selection of strategy, creative and technology engagements built to create momentum."
    >
      <section className="py-20">
        <div className="container">
          <div className="mb-12 flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`border px-4 py-2 text-[10px] font-bold uppercase tracking-[.12em] transition ${filter === category ? "border-[#d7b873] bg-[#d7b873] text-black" : "border-black/20 text-black/55 hover:border-black/45"}`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="grid gap-10 md:grid-cols-2">
            {filtered.map(project => (
              <Link
                href={`/work/${project.slug}`}
                key={project.slug}
                className="group"
              >
                <div className="aspect-[1.35] overflow-hidden bg-[#d4d4ce]">
                  <ResponsiveImage
                    src={project.image}
                    alt={project.name}
                    width={800}
                    height={592}
                    mobileSizes="(max-width: 767px) 92vw, 100vw"
                    desktopSizes="(min-width: 768px) 46vw, 100vw"
                    className="h-full w-full object-cover opacity-75 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                </div>
                <div className="mt-5 flex justify-between gap-5">
                  <div>
                    <span className="eyebrow">
                      {project.category} / {project.client}
                    </span>
                    <h2 className="mt-3 text-2xl font-semibold tracking-[-.05em] group-hover:text-[#d7b873]">
                      {project.name}
                    </h2>
                    <p className="body-copy mt-2">{project.description}</p>
                  </div>
                  <ArrowUpRight
                    className="mt-2 text-black/40 group-hover:text-[#d7b873]"
                    size={20}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

export function ProjectDetail() {
  const [, params] = useRoute<{ slug: string }>("/work/:slug");
  const project = projects.find(item => item.slug === params?.slug);
  if (!project) return <NotFound />;
  return (
    <PageShell
      eyebrow={`Case study / ${project.category}`}
      title={project.name.toUpperCase()}
      intro={project.description}
    >
      <section className="py-20">
        <div className="container">
          <div className="aspect-[1.8] overflow-hidden bg-[#d4d4ce]">
            <ResponsiveImage
              src={project.image}
              alt={project.name}
              width={1200}
              height={667}
              priority
              mobileSizes="(max-width: 767px) 94vw, 100vw"
              desktopSizes="(min-width: 768px) 90vw, 1200px"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="grid gap-12 py-16 md:grid-cols-[1fr_1.4fr]">
            <div>
              <div className="eyebrow">The brief</div>
              <p className="mt-4 text-2xl font-medium leading-tight tracking-[-.04em]">
                Make the complex feel clear—and give the business a reason to
                move.
              </p>
            </div>
            <div>
              <p className="body-copy">
                BUGBISE brought together strategy, creative direction and
                technology to build an experience with a distinct point of view.
                The result is a clearer system, a sharper story and an outcome
                the team can keep building on.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-black/15 pt-6">
                <div>
                  <span className="eyebrow">Result</span>
                  <p className="mt-2 text-lg text-[#d7b873]">
                    {project.result}
                  </p>
                </div>
                <div>
                  <span className="eyebrow">Capabilities</span>
                  <p className="mt-2 text-sm text-black/55">
                    {project.tags.join(" · ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.15em] text-black/55 hover:text-[#d7b873]"
          >
            <ArrowLeft size={14} /> Back to work
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

export function ProductsPage() {
  return (
    <PageShell
      eyebrow="Innovation / Product studio"
      title="PRODUCTS BY\nBUGBISE."
      intro="Focused tools for ambitious teams. Demo products are clearly marked and ready to evolve into the next chapter."
    >
      <section className="py-20">
        <div className="container grid gap-5 md:grid-cols-3">
          {products.map(product => (
            <Link
              href={`/products/${product.slug}`}
              key={product.slug}
              className="card-hover group border border-black/15 bg-[#deded8] p-5"
            >
              <div className="aspect-square overflow-hidden bg-[#d4d4ce]">
                <ResponsiveImage
                  src={product.image}
                  alt={product.name}
                  width={600}
                  height={600}
                  mobileSizes="(max-width: 767px) 84vw, 100vw"
                  desktopSizes="(min-width: 768px) 30vw, 100vw"
                  className="h-full w-full object-cover opacity-90 mix-blend-multiply transition duration-700 group-hover:scale-105 group-hover:opacity-90"
                />
              </div>
              <div className="mt-6 flex justify-between">
                <span className="eyebrow">{product.category}</span>
                <span className="font-mono text-[9px] text-[#d7b873]">
                  {product.status}
                </span>
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.06em]">
                {product.name}
              </h2>
              <p className="body-copy mt-3">{product.description}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.13em] text-black/55 group-hover:text-[#d7b873]">
                View product <ArrowUpRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

export function ProductDetail() {
  const [, params] = useRoute<{ slug: string }>("/products/:slug");
  const product = products.find(item => item.slug === params?.slug);
  if (!product) return <NotFound />;
  return (
    <PageShell
      eyebrow={`${product.category} / ${product.status}`}
      title={product.name.toUpperCase()}
      intro={product.description}
    >
      <section className="py-20">
        <div className="container">
          <div className="grid gap-10 md:grid-cols-[1.2fr_.8fr] md:items-center">
            <div className="aspect-square max-w-xl overflow-hidden bg-[#d4d4ce]">
              <ResponsiveImage
                src={product.image}
                alt={product.name}
                width={800}
                height={800}
                priority
                mobileSizes="(max-width: 767px) 92vw, 100vw"
                desktopSizes="(min-width: 768px) 576px, 100vw"
                className="h-full w-full object-cover opacity-90 mix-blend-multiply"
              />
            </div>
            <div>
              <div className="eyebrow">Demo product / Placeholder content</div>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-.06em]">
                A useful idea, made real.
              </h2>
              <p className="body-copy mt-5">
                This product card is seeded demo content from the BUGBISE
                product studio. Replace the name, imagery, URL and case study
                details from the admin panel when your product is ready.
              </p>
              <Link
                href="/#contact"
                className="mt-8 inline-flex items-center gap-4 border-b border-[#d7b873] pb-2 text-[10px] font-bold uppercase tracking-[.15em] text-[#171717] hover:text-[#a5843f]"
              >
                Build with us <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

export function BlogPage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () =>
      posts.filter(post =>
        `${post.title} ${post.excerpt}`
          .toLowerCase()
          .includes(query.toLowerCase())
      ),
    [query]
  );
  return (
    <PageShell
      eyebrow="Journal / Notes & signals"
      title="THINKING IN\nPUBLIC."
      intro="Perspectives from the intersection of creativity, technology and the work of moving forward."
    >
      <section className="py-20">
        <div className="container">
          <div className="mb-12 flex max-w-md items-center gap-3 border-b border-black/25 pb-3">
            <Search size={16} className="text-[#d7b873]" />
            <input
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search the journal"
              className="w-full bg-transparent text-sm outline-none placeholder:text-black/30"
            />
          </div>
          <div className="grid gap-10 md:grid-cols-3">
            {filtered.map(post => (
              <Link
                href={`/blog/${post.slug}`}
                key={post.slug}
                className="group"
              >
                <div className="aspect-[1.25] overflow-hidden bg-[#d4d4ce]">
                  <ResponsiveImage
                    src={post.image}
                    alt={post.title}
                    width={625}
                    height={500}
                    mobileSizes="(max-width: 767px) 92vw, 100vw"
                    desktopSizes="(min-width: 768px) 30vw, 100vw"
                    className="h-full w-full object-cover opacity-70 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                </div>
                <div className="mt-5 flex justify-between">
                  <span className="eyebrow">{post.category}</span>
                  <span className="font-mono text-[10px] text-black/35">
                    {post.date}
                  </span>
                </div>
                <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-[-.05em] group-hover:text-[#d7b873]">
                  {post.title}
                </h2>
                <p className="body-copy mt-3">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

export function BlogDetail() {
  const [, params] = useRoute<{ slug: string }>("/blog/:slug");
  const post = posts.find(item => item.slug === params?.slug);
  if (!post) return <NotFound />;
  return (
    <PageShell
      eyebrow={`${post.category} / ${post.date}`}
      title={post.title}
      intro={post.excerpt}
    >
      <article className="py-20">
        <div className="container max-w-3xl">
          <div className="aspect-[1.7] overflow-hidden bg-[#d4d4ce]">
            <ResponsiveImage
              src={post.image}
              alt={post.title}
              width={1020}
              height={600}
              priority
              mobileSizes="(max-width: 767px) 94vw, 100vw"
              desktopSizes="(min-width: 768px) 768px, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="prose prose-invert mt-12 max-w-none">
            <p className="text-xl leading-relaxed text-black/75">
              The most useful ideas rarely arrive fully formed. They emerge at
              the intersection of a sharp question, a real constraint and the
              willingness to keep going after the first answer.
            </p>
            <p className="mt-8 leading-8 text-black/55">
              At BUGBISE, we think of growth and innovation as two expressions
              of the same instinct: make the next move. That means looking for
              the signal inside the noise, building with intent and designing
              systems that can carry a business further than a campaign or a
              launch.
            </p>
            <p className="mt-8 leading-8 text-black/55">
              This is a demo article body. Replace it with your own editorial
              content from the CMS as the journal grows.
            </p>
          </div>
          <Link
            href="/blog"
            className="mt-12 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.15em] text-black/55 hover:text-[#d7b873]"
          >
            <ArrowLeft size={14} /> Back to journal
          </Link>
        </div>
      </article>
    </PageShell>
  );
}
