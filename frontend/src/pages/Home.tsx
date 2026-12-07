import { ArrowDownRight, ArrowUpRight, Check, Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "wouter";
import { preloadSubmitLead, submitLead } from "@/lib/submitLead";
import { AnimatedBackdrop } from "@/components/AnimatedBackdrop";
import { BrandLogo } from "@/components/BrandLogo";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { ThemeToggle } from "@/contexts/ThemeContext";
import {
  getModeServices,
  modeContent,
  posts,
  products,
  projects,
  testimonials,
  type Mode,
} from "@/data/site";

function scrollToSection(
  event: React.MouseEvent<HTMLAnchorElement>,
  id: string,
  closeMenu?: () => void
) {
  event.preventDefault();
  closeMenu?.();
  window.setTimeout(
    () =>
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" }),
    closeMenu ? 40 : 0
  );
}

function Brand({
  dark = false,
  variant = "horizontal",
}: {
  dark?: boolean;
  variant?: "horizontal" | "stacked";
}) {
  return (
    <Link
      href="/"
      className="group flex items-center"
      aria-label="BUGBISE home"
    >
      <BrandLogo dark={dark} variant={variant} />
    </Link>
  );
}

function ModeSwitch({
  mode,
  setMode,
}: {
  mode: Mode;
  setMode: (mode: Mode) => void;
}) {
  const startX = useRef<number | null>(null);
  const changeBySwipe = (event: React.PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const distance = event.clientX - startX.current;
    if (Math.abs(distance) > 24)
      setMode(distance < 0 ? "innovation" : "growth");
    startX.current = null;
  };
  return (
    <div
      className="relative flex items-center rounded-full border border-white/20 bg-black/45 p-1 text-[10px] font-bold tracking-[.15em]"
      role="group"
      aria-label="Choose experience mode"
      onPointerDown={event => {
        startX.current = event.clientX;
      }}
      onPointerUp={changeBySwipe}
      onPointerCancel={() => {
        startX.current = null;
      }}
    >
      <span
        className="absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-[#d7b873] shadow-[0_0_22px_rgba(215,184,115,.7)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform:
            mode === "growth"
              ? "translateX(0)"
              : "translateX(calc(100% + 4px))",
        }}
      />
      {(["growth", "innovation"] as Mode[]).map(item => (
        <button
          key={item}
          type="button"
          className={`button-press relative z-10 flex min-w-[92px] flex-none items-center justify-center whitespace-nowrap rounded-full px-2.5 py-2 text-[9px] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d7b873] sm:min-w-[104px] sm:px-3 sm:text-[10px] ${mode === item ? "text-black" : "text-white/60 hover:text-white"}`}
          aria-pressed={mode === item}
          onClick={event => {
            event.stopPropagation();
            setMode(item);
          }}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

function ButtonLink({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  const content = (
    <>
      {children}
      <ArrowUpRight
        size={14}
        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
      />
    </>
  );
  const className = `button-press group inline-flex items-center gap-4 rounded-full border px-5 py-3 text-[10px] font-bold uppercase tracking-[.15em] ${secondary ? "border-black/35 text-[#171717] hover:border-[#d7b873] hover:text-[#a5843f]" : "border-[#d7b873] bg-[#d7b873] text-black hover:bg-[#ead29b]"}`;
  if (href.startsWith("#")) {
    return (
      <a
        href={href}
        className={className}
        onClick={event => {
          event.preventDefault();
          document
            .getElementById(href.slice(1))
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

function Header({
  mode,
  setMode,
}: {
  mode: Mode;
  setMode: (mode: Mode) => void;
}) {
  const [open, setOpen] = useState(false);
  const content = modeContent[mode];
  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-5">
      <div className="container flex h-16 items-center justify-between rounded-full border border-white/15 bg-[#151515]/95 px-3 text-white shadow-[0_10px_40px_rgba(0,0,0,.24)] backdrop-blur-xl md:h-[72px] md:px-5">
        <Brand dark />
        <nav className="hidden items-center gap-4 lg:flex xl:gap-7">
          {content.nav.map(item => (
            <a
              key={item}
              href={
                item === "Technology" || item === "AI"
                  ? "#services"
                  : item === "Products"
                    ? "#products"
                    : item === "Labs"
                      ? "#labs"
                      : `#${item.toLowerCase().replaceAll(" ", "-")}`
              }
              onClick={event =>
                scrollToSection(
                  event,
                  item === "Technology" || item === "AI"
                    ? "services"
                    : item === "Products"
                      ? "products"
                      : item === "Labs"
                        ? "labs"
                        : item.toLowerCase().replaceAll(" ", "-")
                )
              }
              className="text-[10px] font-bold uppercase tracking-[.12em] text-white/70 transition-colors hover:text-white"
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-4 lg:flex xl:gap-7">
          <ModeSwitch mode={mode} setMode={setMode} />
          <ThemeToggle className="text-white" />
          <a
            href="#contact"
            onClick={event => scrollToSection(event, "contact")}
            className="button-press whitespace-nowrap border-b border-[#d7b873] px-0 py-2 text-[10px] font-bold uppercase tracking-[.12em] text-white hover:text-[#d7b873]"
          >
            Let's Talk <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <ModeSwitch mode={mode} setMode={setMode} />
          <ThemeToggle className="text-white" />
          <button
            type="button"
            className="text-white"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-white/15 bg-[#151515]/98 px-5 py-6 text-white shadow-[0_18px_40px_rgba(0,0,0,.28)] backdrop-blur-xl lg:hidden">
          <div className="mb-6 text-[10px] font-bold uppercase tracking-[.15em] text-white/45">
            Choose your direction
          </div>
          <div key={mode} className="mode-wash grid gap-5">
            {content.nav.map(item => (
              <a
                key={item}
                href={
                  item === "Technology" || item === "AI"
                    ? "#services"
                    : item === "Products"
                      ? "#products"
                      : item === "Labs"
                        ? "#labs"
                        : `#${item.toLowerCase().replaceAll(" ", "-")}`
                }
                onClick={event =>
                  scrollToSection(
                    event,
                    item === "Technology" || item === "AI"
                      ? "services"
                      : item === "Products"
                        ? "products"
                        : item === "Labs"
                          ? "labs"
                          : item.toLowerCase().replaceAll(" ", "-"),
                    () => setOpen(false)
                  )
                }
                className="text-xs font-bold uppercase tracking-[.15em] text-white/70 hover:text-white"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Hero({
  mode,
  animateModeSwap,
}: {
  mode: Mode;
  animateModeSwap: boolean;
}) {
  const content = modeContent[mode];
  return (
    <section className="relative min-h-[760px] overflow-hidden border-b border-black/15 pt-24">
      {/* Animated rectangular architectural boxes in the hero slide */}
      <div
        className="hero-box-a pointer-events-none absolute left-[8%] top-28 hidden h-28 w-52 border border-[#d7b873]/30 bg-[#d7b873]/[0.04] md:block"
        aria-hidden="true"
      />
      <div
        className="hero-box-b pointer-events-none absolute bottom-24 left-[36%] hidden h-20 w-44 border border-black/15 dark:border-white/15 md:block"
        aria-hidden="true"
      />
      <div
        className="hero-box-c pointer-events-none absolute right-[10%] bottom-28 hidden h-32 w-56 border border-[#d7b873]/25 bg-[#d7b873]/[0.03] lg:block"
        aria-hidden="true"
      />
      {/* Animated geometric orbit ring */}
      <div
        className="hero-orbit-glow float-slow pointer-events-none absolute -right-24 top-28 flex h-[540px] w-[540px] items-center justify-center rounded-full border border-[#d7b873]/25 opacity-75 md:[box-shadow:0_0_160px_rgba(215,184,115,.14)]"
        aria-hidden="true"
      >
        <div className="orbit-spin h-[380px] w-[380px] rounded-full border border-dashed border-[#d7b873]/35" />
        <div
          className="absolute h-[230px] w-[230px] border border-[#d7b873]/30 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform:
              mode === "innovation"
                ? "rotate(45deg) scale(1.05)"
                : "rotate(0deg) scale(0.92)",
          }}
        />
      </div>
      <div
        className="hero-line-pulse pointer-events-none absolute right-[18%] top-[35%] h-px w-40 bg-[#d7b873]"
        aria-hidden="true"
      />
      <div className="container relative flex min-h-[636px] items-center">
        <div
          key={mode}
          className={`max-w-[890px] ${animateModeSwap ? "mode-wash" : ""}`}
        >
          <div className="mb-7 flex items-center gap-3">
            <span className="eyebrow">{content.eyebrow}</span>
            <span className="h-px w-12 bg-[#d7b873]" />
          </div>
          <h1 className="display max-w-5xl whitespace-pre-line">
            {content.title}
          </h1>
          <p className="body-copy mt-9 max-w-md text-base">
            {content.description}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={mode === "growth" ? "#contact" : "#products"}>
              {content.primary}
            </ButtonLink>
            <ButtonLink href={mode === "growth" ? "#work" : "#about"} secondary>
              {content.secondary}
            </ButtonLink>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-0 right-0">
        <div className="container flex items-end justify-between">
          <div className="flex gap-8 text-[10px] uppercase tracking-[.15em] text-black/35">
            <span>Scroll to explore</span>
            <ArrowDownRight size={15} className="text-[#d7b873]" />
          </div>
          <div className="hidden text-right md:block">
            <div className="eyebrow mb-2">ONE COMPANY / TWO EXPERIENCES</div>
            <div className="text-xs text-black/45">
              Creativity + technology, connected.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SignalBar() {
  const signals = [
    ["01", "One senior team", "Strategy to shipped product"],
    ["02", "Built for momentum", "Systems, not one-off assets"],
    ["03", "Clear by default", "No jargon. No mystery handoffs."],
    ["04", "Human + intelligent", "Technology with intent"],
  ];
  return (
    <section className="bg-band-alt border-b border-black/15">
      <div className="container grid divide-y divide-black/15 md:grid-cols-4 md:divide-x md:divide-y-0">
        {signals.map(([number, title, detail]) => (
          <div
            key={number}
            className="flex gap-4 py-6 md:flex-col md:gap-8 md:px-6 md:first:pl-0 md:last:pr-0"
          >
            <span className="font-mono text-[10px] text-[#d7b873]">
              {number}
            </span>
            <div>
              <div className="text-sm font-semibold tracking-[-.02em]">
                {title}
              </div>
              <div className="mt-1 text-xs text-black/40">{detail}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Approach({ mode }: { mode: Mode }) {
  const steps =
    mode === "growth"
      ? [
          [
            "01",
            "Find the signal",
            "We start with the business problem, not a preselected deliverable.",
          ],
          [
            "02",
            "Shape the story",
            "A sharp strategic point of view gives every creative decision a job.",
          ],
          [
            "03",
            "Build the system",
            "Campaigns, content and digital touchpoints work as one connected engine.",
          ],
          [
            "04",
            "Measure momentum",
            "We define the signal that matters and keep improving from there.",
          ],
        ]
      : [
          [
            "01",
            "Frame the opportunity",
            "We turn a big idea into a clear product question worth solving.",
          ],
          [
            "02",
            "Prototype the signal",
            "Fast, focused experiments make the right direction visible early.",
          ],
          [
            "03",
            "Engineer the system",
            "Product, AI and automation are built for real teams and real constraints.",
          ],
          [
            "04",
            "Keep it moving",
            "We ship, learn and create the next advantage—not just a launch day.",
          ],
        ];
  return (
    <section id="solutions" className="border-b border-black/15 py-24 md:py-32">
      <div className="container grid gap-14 md:grid-cols-[.8fr_1.2fr]">
        <div>
          <div className="eyebrow mb-5">The BUGBISE method / {mode}</div>
          <h2 className="section-title">
            CLEAR
            <br />
            THINKING.
            <br />
            <span className="text-[#d7b873]">REAL MOVES.</span>
          </h2>
          <p className="body-copy mt-7 max-w-xs">
            Senior thinking, practical execution and a bias toward making the
            next step obvious.
          </p>
        </div>
        <div className="divide-y divide-black/15 border-t border-black/15">
          {steps.map(([number, title, detail]) => (
            <div
              key={number}
              className="group grid gap-5 py-7 md:grid-cols-[60px_1fr_1.2fr] md:items-start"
            >
              <span className="font-mono text-xs text-[#d7b873]">{number}</span>
              <h3 className="text-xl font-semibold tracking-[-.04em] transition-colors group-hover:text-[#d7b873]">
                {title}
              </h3>
              <p className="body-copy max-w-sm text-sm">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services({ mode }: { mode: Mode }) {
  const services = getModeServices(mode);
  return (
    <section id="services" className="border-b border-black/15 py-24 md:py-32">
      <div className="container">
        <div className="mb-16 grid gap-8 md:grid-cols-[1fr_1.25fr] md:items-end">
          <div>
            <div className="eyebrow mb-4">
              Capabilities / {mode === "growth" ? "Growth" : "Innovation"}
            </div>
            <h2 className="section-title whitespace-pre-line">
              {mode === "growth"
                ? "MAKE NOISE.\nMEAN MORE."
                : "BUILD THE\nNEXT SIGNAL."}
            </h2>
          </div>
          <p className="body-copy max-w-sm md:justify-self-end">
            {mode === "growth"
              ? "We find the sharpest story in your business, then build the system that makes it impossible to ignore."
              : "From first sketch to live system, we make complex technology feel clear, useful and distinctly yours."}
          </p>
        </div>
        <div className="grid gap-px bg-black/10 md:grid-cols-2">
          {services.map(service => (
            <article
              key={service.title}
              className="card-hover group bg-[#e8e8e3] p-7 md:p-9"
            >
              <div className="mb-12 flex items-center justify-between">
                <span className="font-mono text-xs text-[#d7b873]">
                  {service.number}
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-black/35 transition-colors group-hover:text-[#d7b873]"
                />
              </div>
              <h3 className="text-2xl font-semibold tracking-[-.04em]">
                {service.title}
              </h3>
              <p className="body-copy mt-4 max-w-sm">{service.description}</p>
              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-black/15 pt-5">
                {service.items.map(item => (
                  <span
                    key={item}
                    className="text-[10px] uppercase tracking-[.11em] text-black/45"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work({ mode }: { mode: Mode }) {
  const featured =
    mode === "innovation"
      ? projects.filter(p =>
          ["Technology", "AI", "Automation"].includes(p.category)
        )
      : projects.filter(
          p => !["Technology", "AI", "Automation"].includes(p.category)
        );
  return (
    <section id="work" className="border-b border-black/15 py-24 md:py-32">
      <div className="container">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="eyebrow mb-4">Selected work / {mode}</div>
            <h2 className="section-title">
              OUR WORK<span className="text-[#d7b873]">.</span>
            </h2>
          </div>
          <Link
            href="/work"
            className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.15em] text-black/60 hover:text-[#d7b873]"
          >
            View all work <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="grid gap-10 md:grid-cols-2">
          {featured.slice(0, 4).map((project, i) => (
            <Link
              href={`/work/${project.slug}`}
              key={project.slug}
              className={`group ${i === 1 ? "md:mt-20" : ""}`}
            >
              <div className="relative aspect-[1.25] overflow-hidden bg-[#d4d4ce]">
                <ResponsiveImage
                  src={project.image}
                  alt={project.name}
                  width={800}
                  height={640}
                  mobileSizes="(max-width: 767px) 92vw, 100vw"
                  desktopSizes="(min-width: 768px) 46vw, 100vw"
                  className="h-full w-full object-cover opacity-75 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                <span className="absolute left-5 top-5 border border-white/25 bg-black/55 px-3 py-1 text-[9px] font-bold uppercase tracking-[.15em] text-white backdrop-blur-sm">
                  {project.category}
                </span>
                <ArrowUpRight
                  size={22}
                  className="absolute bottom-5 right-5 text-[#d7b873] opacity-0 transition group-hover:opacity-100"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold tracking-[-.04em]">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm text-black/45">
                    {project.description}
                  </p>
                </div>
                <span className="whitespace-nowrap pt-1 text-[9px] font-mono uppercase tracking-[.1em] text-[#d7b873]">
                  {project.result}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section
      id="products"
      className="bg-band-alt border-b border-black/15 py-24 md:py-32"
    >
      <div className="container">
        <div className="grid gap-12 md:grid-cols-[.8fr_1.6fr] md:items-start">
          <div>
            <div className="eyebrow mb-4">Innovation / Product studio</div>
            <h2 className="section-title">
              PRODUCTS
              <br />
              <span className="text-[#d7b873]">BY BUGBISE.</span>
            </h2>
            <p className="body-copy mt-7 max-w-xs">
              Small, focused products for the messy, ambitious future of work.
            </p>
            <Link
              href="/products"
              className="mt-8 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.15em] text-black/65 hover:text-[#d7b873]"
            >
              Explore the lab <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {products.map(product => (
              <Link
                href={`/products/${product.slug}`}
                key={product.slug}
                className="card-hover group border border-black/15 bg-[#f4f4ef] p-4"
              >
                <div className="relative aspect-square overflow-hidden bg-[#d4d4ce]">
                  <ResponsiveImage
                    src={product.image}
                    alt={product.name}
                    width={600}
                    height={600}
                    mobileSizes="(max-width: 767px) 84vw, 100vw"
                    desktopSizes="(min-width: 768px) 22vw, 100vw"
                    className="h-full w-full object-cover opacity-85 mix-blend-multiply transition duration-700 group-hover:scale-105 group-hover:opacity-80"
                  />
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <span className="font-mono text-[9px] text-[#d7b873]">
                    {product.status}
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="text-black/40 group-hover:text-[#d7b873]"
                  />
                </div>
                <h3 className="mt-3 text-xl font-semibold tracking-[-.04em]">
                  {product.name}
                </h3>
                <p className="mt-2 text-xs leading-5 text-black/45">
                  {product.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function About({ mode }: { mode: Mode }) {
  return (
    <section id="about" className="border-b border-black/15 py-24 md:py-32">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-[1fr_1.3fr] md:items-center">
          <div>
            <div className="eyebrow mb-5">About BUGBISE</div>
            <h2 className="section-title">
              ONE TEAM.
              <br />
              TWO <span className="text-[#d7b873]">POWERS.</span>
            </h2>
          </div>
          <div>
            <p className="max-w-2xl text-2xl font-medium leading-[1.2] tracking-[-.04em] text-[#171717]/85 md:text-4xl">
              BUGBISE builds digital solutions, creative experiences and
              technology products that help businesses move forward.
            </p>
            <div className="mt-10 grid gap-7 border-t border-black/15 pt-7 sm:grid-cols-3">
              <div>
                <div className="eyebrow mb-2">01 / Mission</div>
                <p className="text-sm leading-6 text-black/50">
                  Make the next move clearer, bolder and more useful.
                </p>
              </div>
              <div>
                <div className="eyebrow mb-2">02 / Method</div>
                <p className="text-sm leading-6 text-black/50">
                  Creativity with a commercial pulse. Technology with a human
                  point of view.
                </p>
              </div>
              <div>
                <div className="eyebrow mb-2">03 / Now</div>
                <p className="text-sm leading-6 text-black/50">
                  {mode === "growth"
                    ? "Building brands that compound."
                    : "Building products that last."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Journal() {
  return (
    <section id="labs" className="border-b border-black/15 py-24 md:py-32">
      <div className="container">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <div className="eyebrow mb-4">Notes / Signals / Ideas</div>
            <h2 className="section-title">
              THE JOURNAL<span className="text-[#d7b873]">.</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden text-[10px] font-bold uppercase tracking-[.15em] text-black/60 hover:text-[#d7b873] md:block"
          >
            Read all notes →
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {posts.map(post => (
            <Link href={`/blog/${post.slug}`} key={post.slug} className="group">
              <div className="aspect-[1.3] overflow-hidden bg-[#d4d4ce]">
                <ResponsiveImage
                  src={post.image}
                  alt={post.title}
                  width={650}
                  height={500}
                  mobileSizes="(max-width: 767px) 92vw, 100vw"
                  desktopSizes="(min-width: 768px) 30vw, 100vw"
                  className="h-full w-full object-cover opacity-70 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                />
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="eyebrow">{post.category}</span>
                <span className="font-mono text-[10px] text-black/35">
                  {post.date}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-semibold leading-tight tracking-[-.04em] transition-colors group-hover:text-[#d7b873]">
                {post.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialBand() {
  const quote = testimonials[0];
  return (
    <section className="border-y border-black/15 bg-[#d7b873] py-20 text-black md:py-28">
      <div className="container grid gap-10 md:grid-cols-[.65fr_1.35fr] md:items-end">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[.16em] text-black/60">
            What partners say / 01
          </div>
          <div className="mt-5 text-5xl font-bold tracking-[-.08em] md:text-7xl">
            5.0<span className="text-black/35">/5</span>
          </div>
          <div className="mt-2 text-[10px] font-bold uppercase tracking-[.15em] text-black/60">
            Clarity is a feature.
          </div>
        </div>
        <div>
          <blockquote className="max-w-4xl text-3xl font-semibold leading-[1.08] tracking-[-.06em] md:text-6xl">
            “{quote.quote}”
          </blockquote>
          <div className="mt-8 flex items-center gap-4 text-xs font-semibold">
            <span className="h-px w-10 bg-black/40" />
            {quote.name} / {quote.role}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact({ mode }: { mode: Mode }) {
  const [isPending, setIsPending] = useState(false);
  const [sent, setSent] = useState(false);

  const notify = async (type: "success" | "error", message: string) => {
    const { toast } = await import("sonner");
    toast[type](message);
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isPending) return;
    const form = new FormData(event.currentTarget);
    const values = Object.fromEntries(form.entries());
    const name = String(values.name || "").trim();
    const email = String(values.email || "").trim();
    const message = String(values.message || "").trim();
    if (name.length < 2) {
      await notify("error", "Please enter your name (at least 2 characters).");
      return;
    }
    if (!email) {
      await notify("error", "Please enter a valid email address.");
      return;
    }
    if (message.length < 10) {
      await notify(
        "error",
        "Please share a bit more detail (at least 10 characters)."
      );
      return;
    }
    setIsPending(true);
    try {
      await submitLead({
        name,
        company: String(values.company || ""),
        email,
        phone: String(values.phone || ""),
        interestedIn: String(values.interestedIn || "Other"),
        budget: String(values.budget || "Not decided"),
        message,
        mode,
      });
      setSent(true);
      await notify(
        "success",
        "Thanks — your brief is with us. We'll be in touch soon."
      );
    } catch {
      await notify(
        "error",
        "Something went wrong. Please try again or email bugbise@gmail.com"
      );
    } finally {
      setIsPending(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute right-0 top-0 h-full w-1/2 bg-[#d7b873]/[.035]" />
      <div className="container relative">
        <div className="grid gap-14 md:grid-cols-[.9fr_1.1fr] md:gap-24">
          <div>
            <div className="eyebrow mb-5">Start a conversation</div>
            <h2 className="section-title">
              LET'S MAKE
              <br />
              <span className="text-[#d7b873]">A MOVE.</span>
            </h2>
            <p className="body-copy mt-8 max-w-sm">
              Have a challenge, an idea or a tomorrow you want to build? Tell us
              a little about it.
            </p>
            <div className="mt-10 space-y-4 text-sm text-black/55">
              <a
                href="mailto:bugbise@gmail.com"
                className="block hover:text-[#d7b873]"
              >
                bugbise@gmail.com
              </a>
              <span className="block">
                New Delhi · India / Working everywhere
              </span>
            </div>
          </div>
          {sent ? (
            <div className="flex min-h-[360px] flex-col justify-center border-t border-[#d7b873] py-10">
              <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#d7b873] text-black">
                <Check size={20} />
              </div>
              <h3 className="text-3xl font-semibold tracking-[-.05em]">
                Brief received.
              </h3>
              <p className="body-copy mt-3 max-w-sm">
                We will review the details and get back to you within two
                working days.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-8 w-fit text-[10px] font-bold uppercase tracking-[.15em] text-[#d7b873]"
              >
                Send another brief →
              </button>
            </div>
          ) : (
            <form
              onSubmit={submit}
              onFocus={preloadSubmitLead}
              onPointerEnter={preloadSubmitLead}
              className="grid gap-5 border-t border-black/20 pt-7"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Name *"
                  name="name"
                  required
                  placeholder="Your name"
                />
                <Field
                  label="Company"
                  name="company"
                  placeholder="Company name"
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Email *"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                />
                <Field label="Phone" name="phone" placeholder="+91" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <SelectField
                  label="Interested in"
                  name="interestedIn"
                  options={[
                    "Digital Marketing",
                    "Branding",
                    "Website",
                    "E-commerce",
                    "Software",
                    "AI",
                    "Automation",
                    "Product Development",
                    "Creative",
                    "Other",
                  ]}
                  defaultValue={
                    mode === "growth" ? "Branding" : "Product Development"
                  }
                />
                <SelectField
                  label="Budget"
                  name="budget"
                  options={[
                    "Under ₹25,000",
                    "₹25,000–₹50,000",
                    "₹50,000–₹1,00,000",
                    "₹1,00,000–₹5,00,000",
                    "₹5,00,000+",
                    "Not decided",
                  ]}
                  defaultValue="Not decided"
                />
              </div>
              <label className="grid gap-2">
                <span className="eyebrow text-black/45">
                  Tell us about it *
                </span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="resize-none border-b border-black/25 bg-transparent py-3 text-sm outline-none focus:border-[#d7b873]"
                  placeholder="What are you building, changing or solving?"
                />
              </label>
              <button
                type="submit"
                disabled={isPending}
                className="button-press mt-3 flex w-fit items-center gap-4 rounded-full border border-[#d7b873] bg-[#d7b873] px-5 py-3 text-[10px] font-bold uppercase tracking-[.15em] text-black hover:bg-[#ead29b] disabled:opacity-50"
              >
                {isPending ? "Sending…" : "Send your brief"}
                <ArrowUpRight size={14} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2">
      <span className="eyebrow text-black/45">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        className="border-b border-black/25 bg-transparent py-3 text-sm outline-none transition-colors focus:border-[#d7b873]"
        placeholder={placeholder}
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  defaultValue,
}: {
  label: string;
  name: string;
  options: string[];
  defaultValue: string;
}) {
  return (
    <label className="grid gap-2">
      <span className="eyebrow text-black/45">{label}</span>
      <select
        name={name}
        defaultValue={defaultValue}
        className="border-b border-black/25 bg-[#e8e8e3] py-3 text-sm outline-none focus:border-[#d7b873]"
      >
        {options.map(option => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/bugbise/" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/bug-bise-510854434/",
  },
  { label: "Facebook", href: "https://www.facebook.com/share/1A5vy2pZXb/" },
  { label: "X", href: "https://x.com/Bugbise" },
] as const;

function Footer() {
  return (
    <footer className="relative z-10 border-t border-black/15 py-8">
      <div className="container flex flex-col justify-between gap-5 text-[10px] uppercase tracking-[.13em] text-black/35 sm:flex-row sm:items-center">
        <Brand variant="stacked" />
        <div>© 2026 BUGBISE / IDEAS BEYOND TOMORROW</div>
        <div className="flex flex-wrap gap-5">
          {socialLinks.map(social => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#d7b873]"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  const [mode, setMode] = useState<Mode>("growth");
  const [animateModeSwap, setAnimateModeSwap] = useState(false);

  const handleSetMode = (nextMode: Mode) => {
    if (nextMode === mode) return;
    setAnimateModeSwap(true);
    setMode(nextMode);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#e8e8e3] text-[#171717]">
      <AnimatedBackdrop mode={mode} />
      <Header mode={mode} setMode={handleSetMode} />
      <main className="relative z-10">
        <Hero mode={mode} animateModeSwap={animateModeSwap} />
        <div className="border-b border-black/15 bg-[#d7b873] py-3 text-black">
          <div className="container flex items-center justify-between text-[10px] font-bold uppercase tracking-[.15em]">
            <span>Two powers. One point of view.</span>
            <span className="hidden sm:inline">
              Currently exploring / {mode}
            </span>
          </div>
        </div>
        <SignalBar />
        <Services mode={mode} />
        <Approach mode={mode} />
        <Work mode={mode} />
        <Products />
        <About mode={mode} />
        <Journal />
        <TestimonialBand />
        <Contact mode={mode} />
      </main>
      <Footer />
    </div>
  );
}
