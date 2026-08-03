import HomeMotion from "@/components/HomeMotion";
import HeroSignalField from "@/components/home/HeroSignalField";
import ProjectRevealFrame from "@/components/home/ProjectRevealFrame";
import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import { projects as projectRecords } from "@/lib/projects";
import { siteIdentity } from "@/lib/site";
import { ArrowRightIcon } from "@heroicons/react/24/solid";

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
      className="relative overflow-hidden border-b border-[#171614]/[0.035] sm:min-h-[calc(100svh-72px)]"
    >
      <GridRails />
      <HeroSignalField />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col px-5 py-10 sm:min-h-[calc(100svh-72px)] sm:px-6 sm:py-[clamp(60px,7.5vw,104px)] lg:px-8">
        <div className="grid gap-7 sm:gap-10 lg:grid-cols-[1fr_420px] lg:items-start">
          <p
            data-reveal=""
            data-hero-eyebrow=""
            className="text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#8a6f3e]"
          >
            {hero.eyebrow}
          </p>

          <div className="hidden max-w-[420px] sm:block lg:justify-self-end">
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
              className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center sm:gap-4"
            >
              <a
                href="#work"
                className="group relative inline-flex min-h-[3.38rem] w-fit items-center justify-between gap-5 overflow-hidden rounded-[1.2rem] border border-[#171614]/90 bg-[#171614] px-5 py-3 text-sm font-semibold text-[#f4efe5] shadow-[0_14px_34px_rgba(23,22,20,0.14),inset_0_1px_0_rgba(244,239,229,0.12)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#211f1b] hover:shadow-[0_18px_44px_rgba(23,22,20,0.18),inset_0_1px_0_rgba(244,239,229,0.15)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
              >
                <span className="pointer-events-none absolute inset-0 opacity-75 transition duration-300 group-hover:opacity-100">
                  <span className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(244,239,229,0.1)_0%,rgba(244,239,229,0.035)_28%,rgba(244,239,229,0)_56%)]" />
                  <span className="absolute inset-0 bg-[radial-gradient(circle_at_88%_74%,rgba(200,178,122,0.18)_0%,rgba(138,111,62,0.08)_30%,rgba(23,22,20,0)_64%)]" />
                </span>

                <span className="relative z-10 tracking-[-0.01em]">
                  {hero.primaryCta}
                </span>

                <ArrowRightIcon
                  aria-hidden="true"
                  className="relative z-10 h-4 w-4 shrink-0 text-[#c8b27a] transition duration-300 group-hover:translate-x-1 group-hover:text-[#f4efe5]"
                />
              </a>

              <a
                href="#contact"
                className="group relative inline-flex min-h-[3.28rem] w-fit items-center justify-between gap-5 overflow-hidden rounded-[1.16rem] border border-[#171614]/18 bg-[#f4efe5]/58 px-5 py-3 text-sm font-semibold text-[#5f5a52] shadow-[inset_0_1px_0_rgba(255,255,255,0.34)] backdrop-blur-[2px] transition duration-300 hover:-translate-y-0.5 hover:border-[#171614]/32 hover:bg-[#efe6d7]/82 hover:text-[#171614] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
              >
                <span className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
                  <span className="absolute inset-0 bg-[radial-gradient(circle_at_88%_76%,rgba(138,111,62,0.12)_0%,rgba(138,111,62,0.045)_34%,rgba(244,239,229,0)_66%)]" />
                </span>

                <span className="relative z-10 tracking-[-0.01em]">
                  {hero.secondaryCta}
                </span>

                <ArrowRightIcon
                  aria-hidden="true"
                  className="relative z-10 h-4 w-4 shrink-0 text-[#8a6f3e] transition duration-300 group-hover:translate-x-1 group-hover:text-[#171614]"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-9 sm:mt-auto sm:pt-[clamp(3.75rem,8.5vw,8rem)]">
          <h1
            aria-label={`${hero.headlineTop} ${hero.headlineBottom}`}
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

        <div className="mt-6 sm:hidden">
          <p
            data-reveal=""
            data-hero-copy=""
            className="text-pretty text-[1.22rem] leading-[1.52] tracking-[-0.034em] text-[#3f3a34]"
          >
            {hero.body}
          </p>

          <div
            data-reveal=""
            data-hero-cta=""
            className="mt-6 flex flex-col items-start gap-3"
          >
            <a
              href="#work"
              className="group relative inline-flex min-h-[3.55rem] w-fit min-w-[15rem] items-center justify-between gap-5 overflow-hidden rounded-[1.2rem] border border-[#171614]/90 bg-[#171614] px-5 py-3 text-[15px] font-semibold text-[#f4efe5] shadow-[0_14px_34px_rgba(23,22,20,0.14),inset_0_1px_0_rgba(244,239,229,0.12)] transition duration-300 hover:bg-[#211f1b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
            >
              <span className="pointer-events-none absolute inset-0 opacity-80">
                <span className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(244,239,229,0.1)_0%,rgba(244,239,229,0.035)_28%,rgba(244,239,229,0)_56%)]" />
                <span className="absolute inset-0 bg-[radial-gradient(circle_at_88%_74%,rgba(200,178,122,0.18)_0%,rgba(138,111,62,0.08)_30%,rgba(23,22,20,0)_64%)]" />
              </span>

              <span className="relative z-10 flex-1 tracking-[-0.01em]">
                {hero.primaryCta}
              </span>

              <ArrowRightIcon
                aria-hidden="true"
                className="relative z-10 h-4.5 w-4.5 shrink-0 text-[#c8b27a]"
              />
            </a>

            <a
              href="#contact"
              className="group relative inline-flex min-h-[3.35rem] w-fit min-w-[12rem] items-center justify-between gap-5 overflow-hidden rounded-[1.16rem] border border-[#171614]/18 bg-[#f4efe5]/58 px-5 py-3 text-[15px] font-semibold text-[#5f5a52] shadow-[inset_0_1px_0_rgba(255,255,255,0.34)] backdrop-blur-[2px] transition duration-300 hover:border-[#171614]/32 hover:bg-[#efe6d7]/82 hover:text-[#171614] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
            >
              <span className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
                <span className="absolute inset-0 bg-[radial-gradient(circle_at_88%_76%,rgba(138,111,62,0.12)_0%,rgba(138,111,62,0.045)_34%,rgba(244,239,229,0)_66%)]" />
              </span>

              <span className="relative z-10 flex-1 tracking-[-0.01em]">
                {hero.secondaryCta}
              </span>

              <ArrowRightIcon
                aria-hidden="true"
                className="relative z-10 h-4.5 w-4.5 shrink-0 text-[#8a6f3e] transition duration-300 group-hover:translate-x-1 group-hover:text-[#171614]"
              />
            </a>
          </div>
        </div>

        <div
          data-line=""
          className="mt-5 border-t border-[#171614]/[0.05] pt-3 sm:mt-[clamp(2.25rem,4.5vw,4rem)] sm:pt-5"
        >
          <div className="grid grid-cols-3 gap-0 md:gap-4">
            {marks.map((mark, index) => (
              <div
                key={mark}
                data-row=""
                data-hero-mark=""
                className="flex min-w-0 flex-col gap-2 border-r border-[#171614]/[0.05] pr-3 last:border-r-0 md:flex-row md:items-center md:justify-between md:gap-4 md:pr-5"
              >
                <p className="truncate text-[13px] font-medium leading-none text-[#4f4a43] sm:text-sm sm:font-normal">
                  {mark}
                </p>

                <p className="text-[13px] font-bold leading-none text-[#8a6f3e] sm:text-sm sm:font-semibold">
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

  const projectBySlug = Object.fromEntries(
    projectRecords.map((project) => [project.slug, project])
  );

  const projects = [
    {
      slug: "alraimi",
      number: "01",
      title: "Alraimi Group",
      proof:
        "B2B manufacturing website built around structured inquiry, email delivery, and SEO readiness.",
      href: "/work/alraimi",
      actionLabel: "Open case →",
    },
    {
      slug: "serenity",
      number: "02",
      title: "Serenity Phinisi",
      proof:
        "Premium yacht website shaped around atmosphere, responsive layout, and contact flow.",
      href: "/work/serenity",
      actionLabel: "View project →",
    },
    {
      slug: "boson",
      number: "03",
      title: "Boson Collective",
      proof:
        "Agency website with visual structure, frontend execution, and production support.",
      href: "/work/boson",
      actionLabel: "View project →",
    },
    {
      slug: "zodiar",
      number: "04",
      title: "Zodiar Fragrance",
      proof:
        "Shopify email operations for discovery, post-purchase, and repeat customer flow.",
      href: "/work/zodiar",
      actionLabel: "View project →",
    },
    {
      slug: "issa",
      number: "05",
      title: "ISSA",
      proof:
        "Teacher operations and parent communication connected through one shared learning record.",
      href: "/work/issa",
      actionLabel: "View project →",
    },
  ];

  const selectedProjects = projects.map((project) => ({
    ...project,
    imageUrl: projectBySlug[project.slug]?.imageUrl,
    revealImageUrl: projectBySlug[project.slug]?.revealImageUrl,
  }));

  return (
    <section
      id="work"
      data-section="work"
      className="relative overflow-hidden border-b border-[#171614]/[0.035] py-12 sm:py-[clamp(76px,9vw,132px)]"
    >
      <GridRails />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-8">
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
              className="max-w-[390px] text-pretty text-[1.14rem] leading-[1.58] tracking-[-0.02em] text-[#4f4a43] sm:text-[clamp(1.02rem,1.3vw,1.14rem)] sm:leading-[1.6] sm:text-[#5f5a52]"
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
          className="group/selected mt-8 border-y border-[#171614]/[0.055] sm:mt-[clamp(3.5rem,7vw,6rem)] lg:[&:has(article:focus-within)>article]:opacity-70 lg:[&:has(article:hover)>article]:opacity-70 lg:[&>article:focus-within]:!opacity-100 lg:[&>article:hover]:!opacity-100"
        >
          {selectedProjects.map((project) => (
            <article
              key={project.title}
              data-row=""
              className="group/work border-b border-[#171614]/[0.045] transition-opacity duration-300 ease-out last:border-b-0 motion-reduce:transition-none"
            >
              <div className="grid gap-5 py-6 sm:grid-cols-[3.25rem_minmax(0,1fr)] sm:gap-x-6 sm:py-[clamp(1.25rem,2.6vw,2.25rem)] lg:grid-cols-[4rem_minmax(0,0.9fr)_minmax(18rem,0.52fr)] lg:items-center lg:gap-x-10 xl:grid-cols-[4rem_minmax(0,0.92fr)_minmax(21rem,0.54fr)]">
                <p
                  data-reveal=""
                  className="text-sm font-semibold leading-none tabular-nums text-[#8a6f3e] sm:pt-2 lg:pt-0"
                >
                  {project.number}
                </p>

                <div className="min-w-0">
                  <h3
                    data-title-mask=""
                    className="max-w-[760px] text-[clamp(1.9rem,9vw,2.55rem)] font-semibold leading-[0.9] tracking-[-0.062em] text-[#171614] sm:text-[clamp(2.1rem,4vw,4.85rem)] sm:leading-[0.88] sm:tracking-[-0.068em]"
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
                    className="mt-3 max-w-[38rem] text-[1.02rem] font-medium leading-7 tracking-[-0.018em] text-[#4f4a43] sm:mt-4 sm:text-[1.05rem] sm:leading-7 sm:text-[#5f5a52]"
                  >
                    {project.proof}
                  </p>

                  <ProjectAction project={project} />
                </div>

                <div
                  data-reveal=""
                  className="sm:col-start-2 lg:col-start-auto lg:justify-self-end"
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

function ProjectAction({ project }) {
  const className =
    "mt-5 inline-flex w-fit border-b border-[#171614]/[0.2] pb-1.5 text-base font-semibold tracking-[-0.014em] text-[#171614] transition-colors duration-200 hover:border-[#171614]/[0.32] hover:text-[#5b4a2f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5] motion-reduce:transition-none lg:text-[15px] lg:border-[#171614]/[0.14] lg:group-hover/work:border-[#171614]/[0.3] lg:group-hover/work:text-[#171614] lg:group-focus-within/work:border-[#171614]/[0.3] lg:group-focus-within/work:text-[#171614]";

  return (
    <TransitionLink
      href={project.href ?? "/work"}
      className={className}
      aria-label={
        project.href
          ? `Open ${project.title} case study`
          : `View ${project.title} in work archive`
      }
    >
      {project.actionLabel}
    </TransitionLink>
  );
}

function ProjectFrame({ project }) {
  return <ProjectRevealFrame project={project} />;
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
      className="relative overflow-hidden border-b border-[#171614]/[0.035] py-14 sm:py-[clamp(76px,9vw,132px)]"
    >
      <GridRails />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-8">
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
            className="max-w-[390px] text-pretty text-[1.1rem] leading-[1.58] tracking-[-0.018em] text-[#4f4a43] sm:text-[clamp(1.02rem,1.3vw,1.14rem)] sm:leading-[1.6] sm:text-[#5f5a52] lg:justify-self-end"
          >
            {section.description}
          </p>
        </div>

        <div
          data-line=""
          className="mt-10 border-y border-[#171614]/[0.05] sm:mt-[clamp(3.5rem,7vw,6rem)]"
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
                  className={`py-5 sm:py-7 lg:py-8 ${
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

                  <h3 className="mt-4 text-[clamp(1.75rem,2.7vw,2.65rem)] font-semibold leading-[0.94] tracking-[-0.052em] text-[#171614] sm:mt-7">
                    {capability.title}
                  </h3>

                  <p className="mt-3 max-w-[330px] text-base leading-7 tracking-[-0.012em] text-[#3f3a34] sm:mt-5 sm:max-w-[320px] sm:text-[15px] sm:leading-7 sm:text-[#4f4a43]">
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
      className="relative overflow-hidden border-b border-[#171614]/[0.035] py-14 sm:py-[clamp(72px,8.5vw,120px)]"
    >
      <GridRails />

      <div className="relative mx-auto grid w-full max-w-[1440px] gap-8 px-5 sm:gap-[clamp(3rem,8vw,6rem)] sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8">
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
          <div className="grid gap-4 border-t border-[#171614]/[0.05] pt-5 sm:gap-5">
            {background.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                data-reveal=""
                className="m-0 max-w-[780px] text-pretty text-[1.08rem] leading-[1.68] tracking-[-0.02em] text-[#4f4a43] sm:text-[clamp(1.04rem,1.35vw,1.18rem)] sm:leading-[1.62] sm:text-[#625d55]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 border-t border-[#171614]/[0.05] sm:mt-[clamp(2.75rem,5vw,4.25rem)]">
            {records.map((record) => (
              <div
                key={record.label}
                data-row=""
                className="grid gap-3 border-b border-[#171614]/[0.05] py-5 sm:grid-cols-[170px_1fr]"
              >
                <p className="m-0 text-[11px] font-bold uppercase leading-5 tracking-[0.15em] text-[#5f584e] sm:text-xs sm:leading-6">
                  {record.label}
                </p>

                <p className="m-0 max-w-[720px] text-base font-medium leading-7 tracking-[-0.01em] text-[#171614] sm:text-[15px] sm:leading-7">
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
