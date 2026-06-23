import HomeMotion from "@/components/HomeMotion";
import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import { siteIdentity } from "@/lib/site";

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
      <SiteFooter />
    </main>
  );
}

function Hero() {
  const hero = {
    eyebrow: siteIdentity.heroRole,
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
      data-hero=""
      data-section="hero"
      className="relative min-h-[calc(100svh-72px)] overflow-hidden border-b border-[#171614]/[0.035]"
    >
      <GridRails />

      <div className="relative mx-auto flex min-h-[calc(100svh-72px)] w-full max-w-[1440px] flex-col px-4 py-[clamp(60px,7.5vw,104px)] sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:items-start">
          <p
            data-reveal=""
            data-hero-eyebrow=""
            className="text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#8a6f3e]"
          >
            {hero.eyebrow}
          </p>

          <div className="max-w-[420px] lg:justify-self-end">
            <p
              data-reveal=""
              data-hero-copy=""
              className="text-pretty text-[clamp(1.16rem,1.65vw,1.42rem)] leading-[1.48] tracking-[-0.032em] text-[#4f4a43]"
            >
              {hero.body}
            </p>

            <div
              data-reveal=""
              data-hero-cta=""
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
          <h1
            data-hero-title=""
            className="max-w-none text-[clamp(5rem,22vw,8.5rem)] font-semibold uppercase leading-[0.84] tracking-[-0.095em] text-[#171614] sm:text-[clamp(5.8rem,17.6vw,18rem)] sm:leading-[0.78] sm:tracking-[-0.11em] lg:leading-[0.77]"
          >
            <span
              data-hero-line=""
              data-hero-title-line=""
              className="block"
            >
              {hero.headlineTop}
            </span>
            <span
              data-hero-line=""
              data-hero-title-line=""
              className="block"
            >
              {hero.headlineBottom}
            </span>
          </h1>
        </div>

        <div
          data-line=""
          className="mt-[clamp(2.25rem,4.5vw,4rem)] border-t border-[#171614]/[0.05] pt-5"
        >
          <div className="grid gap-4 md:grid-cols-3">
            {marks.map((mark, index) => (
              <div
                key={mark}
                data-row=""
                data-hero-mark=""
                className="flex items-center justify-between gap-4 border-b border-[#171614]/[0.05] pb-4 md:border-b-0 md:border-r md:pb-0 md:pr-5 last:md:border-r-0"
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
      meta: "B2B / Inquiry / Upload / Email",
      visual: "production",
      href: "/work/alraimi",
      plateClass: "bg-[#d2bea0] text-[#171614]",
      plateLineClass: "border-[#171614]/[0.06]",
    },
    {
      number: "02",
      title: "Serenity Phinisi",
      meta: "Hospitality / Trust / Charter / Inquiry",
      visual: "hospitality",
      href: null,
      plateClass: "bg-[#9aaead] text-[#14211f]",
      plateLineClass: "border-[#14211f]/[0.06]",
    },
    {
      number: "03",
      title: "Boson Collective",
      meta: "Agency / Motion / WebGL / CMS",
      visual: "agency",
      href: null,
      plateClass: "bg-[#15161b] text-[#eee7da]",
      plateLineClass: "border-[#eee7da]/[0.06]",
    },
    {
      number: "04",
      title: "Zodiar Fragrance",
      meta: "Ecommerce / Shopify / Product / Email",
      visual: "ecommerce",
      href: null,
      plateClass: "bg-[#c66b39] text-[#fff3df]",
      plateLineClass: "border-[#fff3df]/[0.06]",
    },
  ];

  function ProjectFrame({ project }) {
    return (
      <div
        aria-hidden="true"
        className={`relative aspect-[16/9] overflow-hidden border ${project.plateLineClass} ${project.plateClass}`}
      >
        <div className="absolute inset-x-0 top-[22%] border-t border-current opacity-[0.06]" />
        <div className="absolute inset-x-0 bottom-[22%] border-t border-current opacity-[0.06]" />
        <div className="absolute bottom-0 left-[30%] top-0 border-l border-current opacity-[0.06]" />
        <div className="absolute bottom-0 right-[20%] top-0 border-l border-current opacity-[0.06]" />

        {project.visual === "production" && (
          <>
            <div className="absolute left-[30%] right-[20%] top-[50%] border-t border-current opacity-[0.06]" />
            <div className="absolute left-[30%] top-[50%] h-[20%] border-l border-current opacity-[0.06]" />
            <div className="absolute left-[52%] top-[50%] h-[20%] border-l border-current opacity-[0.06]" />
            <div className="absolute right-[20%] top-[50%] h-[20%] border-l border-current opacity-[0.06]" />
            <div className="absolute left-[35%] top-[34%] h-2 w-2 rounded-full bg-current opacity-45" />
            <div className="absolute left-[57%] top-[34%] h-2 w-2 rounded-full bg-current opacity-35" />
          </>
        )}

        {project.visual === "hospitality" && (
          <>
            <div className="absolute -left-[10%] right-[8%] top-[50%] h-[34%] rounded-[50%] border-t border-current opacity-[0.06]" />
            <div className="absolute left-[10%] -right-[10%] top-[60%] h-[28%] rounded-[50%] border-t border-current opacity-[0.06]" />
            <div className="absolute right-[24%] top-[28%] h-[15%] w-[15%] rounded-full border border-current opacity-[0.06]" />
          </>
        )}

        {project.visual === "agency" && (
          <>
            <div className="absolute left-[42%] top-[20%] aspect-square w-[38%] rounded-full border border-[#b66b43]/[0.06]" />
            <div className="absolute left-[50%] top-[30%] aspect-square w-[23%] rounded-full border border-[#eee7da]/[0.06]" />
            <div className="absolute left-[60%] top-[43%] h-[7%] w-[7%] rounded-full border border-[#b66b43]/[0.06] bg-[#b66b43]/[0.08]" />
            <div className="absolute left-[28%] right-[18%] top-1/2 -rotate-[18deg] border-t border-[#eee7da]/[0.06]" />
          </>
        )}

        {project.visual === "ecommerce" && (
          <>
            <div className="absolute left-[39%] top-[29%] h-[45%] w-[21%] border border-current opacity-[0.06]" />
            <div className="absolute left-[61%] top-[39%] h-[35%] w-[13%] border border-current opacity-[0.06]" />
            <div className="absolute left-[28%] right-[20%] top-[64%] border-t border-current opacity-[0.06]" />
            <div className="absolute left-[44%] top-[21%] h-2 w-2 rounded-full bg-current opacity-45" />
          </>
        )}
      </div>
    );
  }

  return (
    <section
      id="work"
      data-section="work"
      className="relative overflow-hidden border-b border-[#171614]/[0.035] py-[clamp(76px,9vw,132px)]"
    >
      <GridRails />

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

            <TransitionLink
              data-reveal=""
              href="/work"
              className="mt-6 inline-flex border-b border-[#171614]/[0.08] pb-1 text-sm font-semibold tracking-[-0.01em] text-[#171614] transition-colors duration-200 hover:border-[#171614]/[0.2] hover:text-[#5b4a2f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5] motion-reduce:transition-none"
            >
              View all work
            </TransitionLink>
          </div>
        </div>

        <div
          data-slab=""
          className="mt-[clamp(3.5rem,7vw,6rem)] border-y border-[#171614]/[0.065]"
        >
          {projects.map((project) => (
            <article
              key={project.title}
              className="group/work border-b border-[#171614]/[0.055] last:border-b-0"
            >
              <div className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 gap-y-5 py-6 sm:grid-cols-[3.25rem_minmax(0,1fr)] sm:gap-x-5 sm:py-7 lg:grid-cols-[3.75rem_minmax(0,1fr)_clamp(11rem,18vw,16rem)] lg:items-center lg:gap-7 lg:py-6">
                <p
                  data-reveal=""
                  className="pt-1 text-sm font-semibold leading-none tabular-nums text-[#8a6f3e] lg:pt-0"
                >
                  {project.number}
                </p>

                <div className="min-w-0">
                  <h3
                    data-title-mask=""
                    className="max-w-[760px] text-[clamp(1.95rem,3.45vw,4.15rem)] font-semibold leading-[0.9] tracking-[-0.072em] text-[#171614]"
                  >
                    {project.href ? (
                      <TransitionLink
                        href={project.href}
                        className="outline-none transition-colors duration-200 hover:text-[#5b4a2f] focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5] motion-reduce:transition-none"
                      >
                        {project.title}
                      </TransitionLink>
                    ) : (
                      project.title
                    )}
                  </h3>

                  <p
                    data-reveal=""
                    className="mt-4 max-w-[620px] truncate text-sm leading-6 tracking-[-0.01em] text-[#625d55]"
                    title={project.meta}
                  >
                    {project.meta}
                  </p>
                </div>

                <div
                  data-reveal=""
                  className="col-start-2 w-full max-w-[24rem] lg:col-start-auto lg:max-w-none lg:justify-self-end"
                >
                  <ProjectFrame project={project} />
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
      className="relative overflow-hidden border-b border-[#171614]/[0.035] py-[clamp(76px,9vw,132px)]"
    >
      <GridRails />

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
          className="mt-[clamp(3.5rem,7vw,6rem)] border-y border-[#171614]/[0.05]"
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
                    !isLast ? "border-b border-[#171614]/[0.05]" : ""
                  } ${
                    isTabletTopRow
                      ? "md:border-b md:border-[#171614]/[0.05]"
                      : "md:border-b-0"
                  } ${
                    isTabletLeftColumn
                      ? "md:border-r md:border-[#171614]/[0.05] md:pr-6"
                      : "md:pl-6"
                  } ${
                    isDesktopLast
                      ? "lg:border-r-0 lg:pr-0"
                      : "lg:border-r lg:border-[#171614]/[0.05] lg:pr-6"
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
      className="relative overflow-hidden border-b border-[#171614]/[0.035] py-[clamp(72px,8.5vw,120px)]"
    >
      <GridRails />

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
          <div className="grid gap-5 border-t border-[#171614]/[0.05] pt-5">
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

          <div className="mt-[clamp(2.75rem,5vw,4.25rem)] border-t border-[#171614]/[0.05]">
            {records.map((record) => (
              <div
                key={record.label}
                data-row=""
                className="grid gap-3 border-b border-[#171614]/[0.05] py-4 sm:grid-cols-[170px_1fr]"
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
