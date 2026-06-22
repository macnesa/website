import HomeMotion from "@/components/HomeMotion";
import HeroSignalField from "@/components/HeroSignalField";
import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";

export default function Home() {
  return (
    <main
      id="main-content"
      data-motion-root=""
      className="min-h-screen overflow-hidden bg-[#f4efe5] text-[#171614]"
    >
      <HomeMotion />
      <SiteHeader active="home" />
      <Hero />
      <SelectedWork />
      <Capabilities />
      <Background />
      <Contact />
      <SiteFooter />
    </main>
  );
}

function Hero() {
  const hero = {
    eyebrow: "Web Developer / Frontend / Web Operations",
    headlineTop: "Built",
    headlineBottom: "To Work",
    body:
      "Business websites, frontend implementation, inquiry flow, SEO, deployment, and production support.",
    primaryCta: "View selected work",
    secondaryCta: "Contact me",
  };

  const marks = ["Visual", "Function", "Production"];

  return (
    <section
      id="top"
      data-section="hero"
      className="relative min-h-[calc(100svh-72px)] overflow-hidden border-b border-[#171614]/10"
    >
      <HeroSignalField />
      <GridRails />

      <div className="relative mx-auto flex min-h-[calc(100svh-72px)] w-full max-w-[1440px] flex-col px-4 py-[clamp(60px,7.5vw,104px)] sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:items-start">
          <p
            data-reveal=""
            className="text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#8a6f3e]"
          >
            {hero.eyebrow}
          </p>

          <div className="max-w-[420px] lg:justify-self-end">
            <p
              data-reveal=""
              className="text-pretty text-[clamp(1.16rem,1.65vw,1.42rem)] leading-[1.48] tracking-[-0.032em] text-[#4f4a43]"
            >
              {hero.body}
            </p>

            <div
              data-reveal=""
              className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <a
                href="#work"
                className="inline-flex items-center justify-center rounded-full bg-[#171614] px-6 py-3 text-sm font-medium text-[#f4efe5] transition hover:bg-[#5b4a2f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
              >
                {hero.primaryCta}
              </a>

              <a
                href="#contact"
                className="text-sm font-medium text-[#5f5a52] underline decoration-[#171614]/20 underline-offset-4 transition hover:text-[#171614] hover:decoration-[#171614]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
              >
                {hero.secondaryCta}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-[clamp(3.75rem,8.5vw,8rem)]">
          <h1 className="max-w-none text-[clamp(5rem,22vw,8.5rem)] font-semibold uppercase leading-[0.84] tracking-[-0.095em] text-[#171614] sm:text-[clamp(5.8rem,17.6vw,18rem)] sm:leading-[0.78] sm:tracking-[-0.11em] lg:leading-[0.77]">
            <span data-hero-line="" className="block">
              {hero.headlineTop}
            </span>
            <span data-hero-line="" className="block">
              {hero.headlineBottom}
            </span>
          </h1>
        </div>

        <div
          data-line=""
          className="mt-[clamp(2.25rem,4.5vw,4rem)] border-t border-[#171614]/[0.12] pt-5"
        >
          <div className="grid gap-4 md:grid-cols-3">
            {marks.map((mark, index) => (
              <div
                key={mark}
                data-row=""
                className="flex items-center justify-between gap-4 border-b border-[#171614]/10 pb-4 md:border-b-0 md:border-r md:pb-0 md:pr-5 last:md:border-r-0"
              >
                <p className="text-sm text-[#625d55]">{mark}</p>

                <p className="text-sm font-semibold text-[#8a6f3e]">
                  0{index + 1}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SelectedWork() {
  const section = {
    eyebrow: "Work",
    title: "Selected work.",
    description:
      "Business websites across B2B manufacturing, luxury hospitality, agency identity, and ecommerce.",
  };

  const projects = [
    {
      number: "01",
      title: "Alraimi Group",
      label: "B2B Lead Generation Website",
      summary:
        "Manufacturing website built around service education and structured production inquiries.",
      focus: "Inquiry flow / File upload / Email delivery",
      visual: "production",
      plateClass: "bg-[#d2bea0] text-[#171614]",
      plateLineClass: "border-[#171614]/20",
    },
    {
      number: "02",
      title: "Serenity Phinisi",
      label: "Luxury Hospitality Website",
      summary:
        "Premium yacht charter website built around vessel trust, destination discovery, and inquiry paths.",
      focus: "Visual storytelling / Rates / Charter inquiry",
      visual: "hospitality",
      plateClass: "bg-[#9aaead] text-[#14211f]",
      plateLineClass: "border-[#14211f]/20",
    },
    {
      number: "03",
      title: "Boson Collective",
      label: "Experimental Agency Portfolio",
      summary:
        "Agency portfolio built with cinematic motion, WebGL atmosphere, and CMS-backed structure.",
      focus: "Motion system / WebGL / CMS",
      visual: "agency",
      plateClass: "bg-[#15161b] text-[#eee7da]",
      plateLineClass: "border-[#eee7da]/15",
    },
    {
      number: "04",
      title: "Zodiar Fragrance",
      label: "Luxury Ecommerce Storefront",
      summary:
        "Shopify fragrance storefront shaped around editorial product discovery and purchase flow.",
      focus: "Product journey / Collection flow / Email automation",
      visual: "ecommerce",
      plateClass: "bg-[#c66b39] text-[#fff3df]",
      plateLineClass: "border-[#fff3df]/20",
    },
  ];

  return (
    <section
      id="work"
      data-section="work"
      className="relative overflow-hidden border-b border-[#171614]/10 py-[clamp(76px,9vw,132px)]"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[7%] top-0 h-full w-px bg-[#171614]/[0.035]" />
        <div className="absolute left-[35%] top-0 h-full w-px bg-[#171614]/[0.022]" />
        <div className="absolute left-[66%] top-0 h-full w-px bg-[#171614]/[0.022]" />
        <div className="absolute right-[7%] top-0 h-full w-px bg-[#171614]/[0.035]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_390px] lg:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#8a6f3e]">
              {section.eyebrow}
            </p>

            <h2
              data-reveal=""
              className="mt-5 max-w-[680px] text-[clamp(2.7rem,4.8vw,5.2rem)] font-semibold leading-[0.9] tracking-[-0.074em] text-[#171614]"
            >
              {section.title}
            </h2>
          </div>

          <div className="lg:justify-self-end">
            <p
              data-reveal=""
              className="max-w-[390px] text-pretty text-[clamp(1.02rem,1.3vw,1.14rem)] leading-[1.6] tracking-[-0.018em] text-[#5f5a52]"
            >
              {section.description}
            </p>

            <a
              data-reveal=""
              href="/work"
              className="mt-6 inline-flex border-b border-[#171614]/25 pb-1 text-sm font-semibold tracking-[-0.01em] text-[#171614] transition-colors duration-200 hover:border-[#171614] motion-reduce:transition-none"
            >
              View all work
            </a>
          </div>
        </div>

        <div className="mt-[clamp(3.5rem,7vw,6rem)] grid gap-5 md:gap-6 lg:auto-rows-fr lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              data-slab=""
              className="group/inspection flex h-full flex-col overflow-hidden border border-[#171614]/[0.18] bg-[#f4efe5] text-[#171614]"
            >
              <div className="px-5 pt-5 sm:px-6 sm:pt-6">
                <div
                  data-line=""
                  className="relative flex min-h-8 items-start justify-between gap-5 border-b border-[#171614]/[0.14] pb-4 transition-colors duration-200 ease-out after:pointer-events-none after:absolute after:bottom-[-1px] after:left-0 after:h-px after:w-[clamp(3.5rem,7vw,7rem)] after:origin-left after:scale-x-[0.28] after:bg-current after:opacity-[0.38] after:content-[''] after:transition-transform after:duration-200 after:ease-out group-hover/inspection:border-[#171614]/[0.28] group-hover/inspection:after:scale-x-100 motion-reduce:transition-none motion-reduce:after:transition-none"
                >
                  <p className="shrink-0 text-sm font-semibold leading-none tabular-nums text-[#8a6f3e]">
                    {project.number}
                  </p>

                  <p className="max-w-[270px] text-right text-[10px] font-bold uppercase leading-[1.35] tracking-[0.18em] text-[#6f562e] sm:text-[11px]">
                    {project.label}
                  </p>
                </div>
              </div>

              <div
                aria-hidden="true"
                className={`relative mx-5 mt-5 aspect-[16/9] overflow-hidden border ${project.plateLineClass} ${project.plateClass} sm:mx-6 sm:mt-6`}
              >
                <div className="absolute inset-x-0 top-[22%] border-t border-current opacity-18" />
                <div className="absolute inset-x-0 bottom-[22%] border-t border-current opacity-18" />
                <div className="absolute bottom-0 top-0 left-[30%] border-l border-current opacity-18" />
                <div className="absolute bottom-0 top-0 right-[20%] border-l border-current opacity-18" />

                {project.visual === "production" && (
                  <>
                    <div className="absolute left-[30%] right-[20%] top-[50%] border-t border-current opacity-40" />
                    <div className="absolute left-[30%] top-[50%] h-[20%] border-l border-current opacity-35" />
                    <div className="absolute left-[52%] top-[50%] h-[20%] border-l border-current opacity-35" />
                    <div className="absolute right-[20%] top-[50%] h-[20%] border-l border-current opacity-35" />
                    <div className="absolute left-[35%] top-[34%] h-2 w-2 rounded-full bg-current opacity-45" />
                    <div className="absolute left-[57%] top-[34%] h-2 w-2 rounded-full bg-current opacity-35" />
                  </>
                )}

                {project.visual === "hospitality" && (
                  <>
                    <div className="absolute -left-[10%] right-[8%] top-[50%] h-[34%] rounded-[50%] border-t border-current opacity-35" />
                    <div className="absolute left-[10%] -right-[10%] top-[60%] h-[28%] rounded-[50%] border-t border-current opacity-28" />
                    <div className="absolute right-[24%] top-[28%] h-[15%] w-[15%] rounded-full border border-current opacity-32" />
                  </>
                )}

                {project.visual === "agency" && (
                  <>
                    <div className="absolute left-[42%] top-[20%] aspect-square w-[38%] rounded-full border border-[#b66b43]/45" />
                    <div className="absolute left-[50%] top-[30%] aspect-square w-[23%] rounded-full border border-[#eee7da]/20" />
                    <div className="absolute left-[60%] top-[43%] h-[7%] w-[7%] rounded-full border border-[#b66b43]/60 bg-[#b66b43]/25" />
                    <div className="absolute left-[28%] right-[18%] top-1/2 -rotate-[18deg] border-t border-[#eee7da]/20" />
                  </>
                )}

                {project.visual === "ecommerce" && (
                  <>
                    <div className="absolute left-[39%] top-[29%] h-[45%] w-[21%] border border-current opacity-34" />
                    <div className="absolute left-[61%] top-[39%] h-[35%] w-[13%] border border-current opacity-24" />
                    <div className="absolute left-[28%] right-[20%] top-[64%] border-t border-current opacity-38" />
                    <div className="absolute left-[44%] top-[21%] h-2 w-2 rounded-full bg-current opacity-45" />
                  </>
                )}

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 sm:bottom-5 sm:left-5 sm:right-5">
                  <p className="text-[10px] font-bold uppercase leading-none tracking-[0.18em] opacity-65">
                    {project.label}
                  </p>

                  <p className="text-sm font-semibold tabular-nums opacity-65">
                    {project.number}
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3
                  data-title-mask=""
                  className="max-w-[620px] text-[clamp(2.3rem,4vw,4.35rem)] font-semibold leading-[0.88] tracking-[-0.076em]"
                >
                  {project.title}
                </h3>

                <p
                  data-reveal=""
                  className="mt-6 max-w-[530px] text-pretty text-[clamp(0.98rem,1.12vw,1.06rem)] leading-[1.58] tracking-[-0.018em] text-[#4f4a43] transition-colors duration-200 ease-out group-hover/inspection:text-[#28231d] motion-reduce:transition-none"
                >
                  {project.summary}
                </p>

                <div
                  data-reveal=""
                  className="mt-auto pt-8"
                >
                  <div className="border-t border-[#171614]/[0.14] pt-4">
                    <p className="text-[10px] font-bold uppercase leading-none tracking-[0.18em] text-[#8a6f3e]">
                      Focus
                    </p>

                    <p className="mt-3 max-w-[560px] text-sm leading-6 tracking-[-0.01em] text-[#625d55] transition-colors duration-200 ease-out group-hover/inspection:text-[#454039] motion-reduce:transition-none">
                      {project.focus}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
 







function Capabilities() {
  const section = {
    eyebrow: "Capabilities",
    title: "What I handle.",
    description:
      "From frontend interface to inquiry flow, launch setup, and production support.",
  };

  const capabilities = [
    {
      number: "01",
      title: "Interface",
      scope:
        "React, Next.js, responsive frontend, component structure, and layout polish.",
    },
    {
      number: "02",
      title: "Flow",
      scope:
        "Inquiry forms, contact paths, email delivery, and ecommerce customer journeys.",
    },
    {
      number: "03",
      title: "Launch",
      scope:
        "SEO metadata, analytics, deployment, domain checks, and production revisions.",
    },
    {
      number: "04",
      title: "Support",
      scope:
        "Fixes, content updates, maintenance, and post-launch system checks.",
    },
  ];

  return (
    <section
      id="capabilities"
      data-section="capabilities"
      className="relative overflow-hidden border-b border-[#171614]/10 py-[clamp(76px,9vw,132px)]"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[7%] top-0 h-full w-px bg-[#171614]/[0.035]" />
        <div className="absolute left-[35%] top-0 h-full w-px bg-[#171614]/[0.022]" />
        <div className="absolute left-[66%] top-0 h-full w-px bg-[#171614]/[0.022]" />
        <div className="absolute right-[7%] top-0 h-full w-px bg-[#171614]/[0.035]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_390px] lg:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#8a6f3e]">
              {section.eyebrow}
            </p>

            <h2
              data-reveal=""
              className="mt-5 max-w-[680px] text-[clamp(2.7rem,4.8vw,5.2rem)] font-semibold leading-[0.9] tracking-[-0.074em] text-[#171614]"
            >
              {section.title}
            </h2>
          </div>

          <p
            data-reveal=""
            className="max-w-[390px] text-pretty text-[clamp(1.02rem,1.3vw,1.14rem)] leading-[1.6] tracking-[-0.018em] text-[#5f5a52] lg:justify-self-end"
          >
            {section.description}
          </p>
        </div>

        <div
          data-line=""
          className="mt-[clamp(3.5rem,7vw,6rem)] border-y border-[#171614]/15"
        >
          <div className="grid gap-0 md:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((capability, index) => {
              const isLast = index === capabilities.length - 1;
              const isTabletTopRow = index < 2;
              const isTabletLeftColumn = index % 2 === 0;
              const isDesktopLast = index === capabilities.length - 1;

              return (
                <article
                  key={capability.title}
                  data-row=""
                  className={`py-7 lg:py-8 ${
                    !isLast ? "border-b border-[#171614]/10" : ""
                  } ${
                    isTabletTopRow
                      ? "md:border-b md:border-[#171614]/10"
                      : "md:border-b-0"
                  } ${
                    isTabletLeftColumn
                      ? "md:border-r md:border-[#171614]/10 md:pr-6"
                      : "md:pl-6"
                  } ${
                    isDesktopLast
                      ? "lg:border-r-0 lg:pr-0"
                      : "lg:border-r lg:border-[#171614]/10 lg:pr-6"
                  } ${index > 0 ? "lg:pl-6" : ""} lg:border-b-0`}
                >
                  <p className="text-sm font-semibold leading-none tabular-nums text-[#8a6f3e]">
                    {capability.number}
                  </p>

                  <h3 className="mt-7 text-[clamp(1.75rem,2.7vw,2.65rem)] font-semibold leading-[0.94] tracking-[-0.052em] text-[#171614]">
                    {capability.title}
                  </h3>

                  <p className="mt-5 max-w-[310px] text-sm leading-6 text-[#625d55]">
                    {capability.scope}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Background() {
  const background = {
    eyebrow: "Background",
    title: "Software background. Website focus.",
    paragraphs: [
      "Before focusing on public-facing websites, I spent my early work years around internal software: application logic, database-backed workflows, protected pages, and maintenance.",
      "That background changed how I see websites. A business website is not only a visual page; it also has to move inquiries, send data, launch properly, and stay maintainable after release.",
      "I now apply that discipline to frontend work, SEO setup, email delivery, deployment, revisions, and production support.",
    ],
  };

  const records = [
    {
      label: "Software base",
      value: "Internal tools / Application logic / Database-backed workflows",
    },
    {
      label: "Website focus",
      value: "Business-facing websites across B2B / Hospitality / Ecommerce / Agency",
    },
    {
      label: "Production habit",
      value: "Forms / Launch checks / Email delivery / Maintenance / Support after release",
    },
  ];

  return (
    <section
      id="background"
      data-section="background"
      className="relative overflow-hidden border-b border-[#171614]/10 py-[clamp(72px,8.5vw,120px)]"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[7%] top-0 h-full w-px bg-[#171614]/[0.035]" />
        <div className="absolute left-[35%] top-0 h-full w-px bg-[#171614]/[0.022]" />
        <div className="absolute left-[66%] top-0 h-full w-px bg-[#171614]/[0.022]" />
        <div className="absolute right-[7%] top-0 h-full w-px bg-[#171614]/[0.035]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1440px] gap-[clamp(3rem,8vw,6rem)] px-4 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8">
        <div>
          <p className="text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#8a6f3e]">
            {background.eyebrow}
          </p>

          <h2
            data-reveal=""
            className="mt-5 max-w-[760px] text-balance text-[clamp(2.6rem,4.4vw,4.8rem)] font-semibold leading-[0.92] tracking-[-0.065em] text-[#171614]"
          >
            {background.title}
          </h2>
        </div>

        <div>
          <div className="grid gap-5 border-t border-[#171614]/15 pt-5">
            {background.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                data-reveal=""
                className="m-0 max-w-[780px] text-pretty text-[clamp(1.04rem,1.35vw,1.18rem)] leading-[1.62] tracking-[-0.02em] text-[#625d55]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-[clamp(2.75rem,5vw,4.25rem)] border-t border-[#171614]/15">
            {records.map((record) => (
              <div
                key={record.label}
                data-row=""
                className="grid gap-3 border-b border-[#171614]/10 py-4 sm:grid-cols-[170px_1fr]"
              >
                <p className="m-0 text-[11px] font-bold uppercase leading-6 tracking-[0.16em] text-[#6d6558]">
                  {record.label}
                </p>

                <p className="m-0 max-w-[720px] text-sm font-medium leading-6 text-[#171614]">
                  {record.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const contact = {
    eyebrow: "Contact",
    titleTop: "Let’s build",
    titleBottom: "the next site.",
    description:
      "Available for web roles, selected projects, frontend implementation, production support, and web operations.",
    email: "your.email@example.com",
    linkedin: "#",
    github: "#",
    cv: "/cv.pdf",
  };

  const links = [
    {
      label: "Email",
      href: `mailto:${contact.email}`,
      value: contact.email,
    },
    {
      label: "LinkedIn",
      href: contact.linkedin,
      value: "Open",
    },
    {
      label: "GitHub",
      href: contact.github,
      value: "Open",
    },
    {
      label: "CV",
      href: contact.cv,
      value: "Download PDF",
    },
  ];

  return (
    <section
      id="contact"
      data-section="contact"
      className="relative overflow-hidden bg-[#121923] py-[clamp(76px,9vw,132px)] text-[#f4efe5]"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c8b27a]">
          {contact.eyebrow}
        </p>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_360px] lg:items-end">
          <h2
            data-title-mask=""
            className="text-[clamp(4rem,13.5vw,14rem)] font-semibold uppercase leading-[0.76] tracking-[-0.105em] text-[#f4efe5]"
          >
            <span className="block">{contact.titleTop}</span>
            <span className="block">{contact.titleBottom}</span>
          </h2>

          <div>
            <p
              data-reveal=""
              className="max-w-md text-pretty text-lg leading-8 text-[#c7bfae]"
            >
              {contact.description}
            </p>

            <a
              href={`mailto:${contact.email}`}
              data-reveal=""
              className="mt-8 inline-flex min-h-24 min-w-24 items-center justify-center rounded-full bg-[#f4efe5] px-8 text-sm font-semibold text-[#121923] transition hover:scale-105 hover:bg-[#c8b27a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b27a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#121923]"
            >
              Email me
            </a>
          </div>
        </div>

        <div className="mt-[clamp(3rem,6vw,5rem)] border-t border-[#f4efe5]/15">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              data-row=""
              className="grid gap-3 border-b border-[#f4efe5]/15 py-4 text-[#f4efe5] transition hover:border-[#c8b27a]/60 hover:text-[#c8b27a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b27a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#121923] sm:grid-cols-[140px_1fr]"
            >
              <span className="text-[#c7bfae]">{link.label}</span>
              <span className="sm:justify-self-end">{link.value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
