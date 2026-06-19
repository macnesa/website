import HomeMotion from "@/components/HomeMotion";

export default function Home() {
  return (
    <main
      id="main-content"
      data-motion-root=""
      className="min-h-screen overflow-hidden bg-[#f4efe5] text-[#171614]"
    >
      <HomeMotion />
      <Header />
      <Hero />
      <SelectedWork />
      <Capabilities />
      <Background />
      <Contact />
      <Footer />
    </main>
  );
}

function Header() {
  const site = {
    name: "Avrum",
    role: "Web Developer",
    email: "your.email@example.com",
    cv: "/cv.pdf",
  };

  const navItems = [
    { label: "Work", href: "#work" },
    { label: "System", href: "#capabilities" },
    { label: "Background", href: "#background" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#171614]/10 bg-[#f4efe5]/92 backdrop-blur-xl">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[999] -translate-y-[160%] bg-[#171614] px-4 py-2 text-sm font-semibold text-[#f4efe5] transition focus:translate-y-0 focus:outline-none"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171614] text-sm font-semibold tracking-[-0.05em] text-[#f4efe5]">
            AV
          </span>

          <span className="hidden sm:block">
            <span className="block text-sm font-semibold leading-none tracking-[-0.03em] text-[#171614]">
              {site.name}
            </span>
            <span className="mt-1 block text-xs leading-none text-[#6f6a60]">
              {site.role}
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-[#6f6a60] transition hover:text-[#171614] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.cv}
            className="hidden rounded-full border border-[#171614]/15 px-4 py-2 text-sm text-[#6f6a60] transition hover:border-[#171614] hover:text-[#171614] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5] sm:inline-flex"
          >
            CV
          </a>

          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center justify-center rounded-full bg-[#171614] px-4 py-2 text-sm font-medium text-[#f4efe5] transition hover:bg-[#5b4a2f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
          >
            Email
          </a>
        </div>
      </div>
    </header>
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
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[7%] top-0 h-full w-px bg-[#171614]/[0.04]" />
        <div className="absolute left-[35%] top-0 h-full w-px bg-[#171614]/[0.026]" />
        <div className="absolute left-[66%] top-0 h-full w-px bg-[#171614]/[0.026]" />
        <div className="absolute right-[7%] top-0 h-full w-px bg-[#171614]/[0.04]" />
      </div>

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
      "Business websites, premium frontend work, ecommerce flow, and internal software records.",
  };

  const featuredProjects = [
    {
      number: "01",
      title: "Alraimi Group",
      label: "B2B Manufacturing Website",
      summary:
        "Business website built for credibility, inquiry movement, email delivery, SEO setup, and deployment.",
      year: "2026",
      theme: "warm",
      details: [
        {
          label: "Scope",
          value: "Frontend / Inquiry Flow / Production",
        },
        {
          label: "Stack",
          value: "Next.js / Resend / SEO / Deployment",
        },
      ],
    },
    {
      number: "02",
      title: "Serenity Phinisi",
      label: "Premium Yacht Website",
      summary:
        "Premium yacht website built for atmosphere, responsive layout, motion, destination content, and contact flow.",
      year: "2026",
      theme: "dark",
      details: [
        {
          label: "Scope",
          value: "Premium Frontend / Responsive / Motion",
        },
        {
          label: "Stack",
          value: "Next.js / Motion / Vercel / Contact Flow",
        },
      ],
    },
  ];

  const otherRecords = [
    {
      number: "03",
      title: "Zodiar Fragrance",
      label: "Shopify / Ecommerce Support",
      detail:
        "Email automation, discount logic, checkout requirements, and customer flow.",
    },
    {
      number: "04",
      title: "Healthtech Startup",
      label: "Internal Application Background",
      detail:
        "Application logic, database workflows, protected pages, and production maintenance.",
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

          <p
            data-reveal=""
            className="max-w-[390px] text-pretty text-[clamp(1.02rem,1.3vw,1.14rem)] leading-[1.6] tracking-[-0.018em] text-[#5f5a52] lg:justify-self-end"
          >
            {section.description}
          </p>
        </div>

        <div className="mt-[clamp(3.5rem,7vw,6rem)] grid gap-5 md:gap-6">
          {featuredProjects.map((project) => {
            const isDark = project.theme === "dark";

            const slabClasses = isDark
              ? "border-[#111923] bg-[#111923] text-[#f4efe5]"
              : "border-[#171614]/[0.18] bg-[#d8c7aa] text-[#171614]";

            const overlayClasses = isDark
              ? "bg-[linear-gradient(120deg,rgba(244,245,242,0.052),transparent_44%),radial-gradient(circle_at_88%_18%,rgba(200,178,122,0.07),transparent_34%)]"
              : "bg-[linear-gradient(120deg,rgba(244,239,229,0.32),transparent_50%),radial-gradient(circle_at_88%_18%,rgba(23,22,20,0.045),transparent_34%)]";

            const strongLineClass = isDark
              ? "border-[#f4efe5]/[0.12]"
              : "border-[#171614]/[0.14]";

            const softLineClass = isDark
              ? "border-[#f4efe5]/[0.10]"
              : "border-[#171614]/[0.10]";

            const accentClass = isDark ? "text-[#c8b27a]" : "text-[#8a6f3e]";
            const labelClass = isDark ? "text-[#c8b27a]" : "text-[#6f562e]";
            const mainMutedClass = isDark ? "text-[#d8d1c1]" : "text-[#3f392f]";
            const softMutedClass = isDark ? "text-[#c7bfae]" : "text-[#625d55]";
            const detailLabelClass = isDark ? "text-[#9f9889]" : "text-[#6d6558]";

            return (
              <article
                key={project.title}
                data-slab=""
                className={`relative overflow-hidden border ${slabClasses}`}
              >
                <div
                  className={`pointer-events-none absolute inset-0 ${overlayClasses}`}
                />

                <div className="relative z-10 flex min-h-[clamp(340px,38vw,500px)] flex-col gap-[clamp(2.75rem,5.6vw,4.5rem)] p-5 sm:p-7 lg:p-8">
                  <div
                    data-line=""
                    className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b pb-4 ${strongLineClass}`}
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <p
                        className={`shrink-0 text-sm font-semibold leading-none tabular-nums ${accentClass}`}
                      >
                        {project.number}
                      </p>

                      <p
                        className={`min-w-0 text-[11px] font-bold uppercase leading-none tracking-[0.2em] ${labelClass}`}
                      >
                        {project.label}
                      </p>
                    </div>

                    <p className={`text-sm leading-6 ${softMutedClass}`}>
                      {project.year}
                    </p>
                  </div>

                  <div className="grid gap-9 lg:grid-cols-[minmax(0,1fr)_390px] lg:items-start">
                    <div className="min-w-0">
                      <h3
                        data-title-mask=""
                        className="max-w-[780px] text-[clamp(2.9rem,5.5vw,5.8rem)] font-semibold leading-[0.85] tracking-[-0.084em]"
                      >
                        {project.title}
                      </h3>
                    </div>

                    <div className="min-w-0">
                      <p
                        data-reveal=""
                        className={`max-w-[390px] text-pretty text-[clamp(1rem,1.28vw,1.12rem)] leading-[1.6] tracking-[-0.018em] ${mainMutedClass}`}
                      >
                        {project.summary}
                      </p>

                      <div
                        data-reveal=""
                        className={`mt-7 border-t pt-4 ${strongLineClass}`}
                      >
                        {project.details.map((detail) => (
                          <div
                            key={detail.label}
                            className={`grid gap-2 border-b py-3 last:border-b-0 sm:grid-cols-[82px_1fr] ${softLineClass}`}
                          >
                            <p
                              className={`text-[11px] font-bold uppercase leading-6 tracking-[0.16em] ${detailLabelClass}`}
                            >
                              {detail.label}
                            </p>

                            <p className={`text-sm leading-6 ${softMutedClass}`}>
                              {detail.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-[clamp(3.75rem,7vw,5.75rem)] border-t border-[#171614]/15 pt-5">
          <div className="grid gap-5 md:grid-cols-[1fr_390px] md:items-end">
            <p className="text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#8a6f3e]">
              Additional records
            </p>

            <p className="max-w-[390px] text-sm leading-6 text-[#625d55] md:justify-self-end">
              Ecommerce support and internal software background.
            </p>
          </div>

          <div className="mt-6 border-t border-[#171614]/10">
            {otherRecords.map((record) => (
              <article
                key={record.title}
                data-row=""
                className="border-b border-[#171614]/10 py-5"
              >
                <div className="grid gap-4 md:grid-cols-[72px_minmax(220px,0.95fr)_minmax(280px,390px)] md:items-start">
                  <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
                    {record.number}
                  </p>

                  <div>
                    <p className="text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#8a6f3e]">
                      {record.label}
                    </p>

                    <h3 className="mt-3 text-[clamp(1.45rem,2.2vw,2.35rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-[#171614]">
                      {record.title}
                    </h3>
                  </div>

                  <p className="max-w-[390px] text-sm leading-6 text-[#5f5a52] md:justify-self-end">
                    {record.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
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

function Footer() {
  const footer = {
    name: "Avrum",
    email: "your.email@example.com",
    line: "Business websites, frontend systems, and production support.",
  };

  const links = [
    {
      label: footer.email,
      href: `mailto:${footer.email}`,
    },
    {
      label: "Back to top",
      href: "#top",
    },
  ];

  return (
    <footer
      data-section="footer"
      className="border-t border-[#f4efe5]/10 bg-[#121923] py-8 text-[#c7bfae] sm:py-9"
    >
      <div
        data-reveal=""
        className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8"
      >
        <div className="max-w-[560px]">
          <p className="text-sm font-semibold leading-none text-[#f4efe5]">
            {footer.name}
          </p>

          <p className="mt-2 text-sm leading-6 text-[#c7bfae]">
            {footer.line}
          </p>

          <p className="mt-4 text-xs leading-5 text-[#c7bfae]/75 sm:text-sm sm:leading-6">
            © {new Date().getFullYear()} {footer.name}. All rights reserved.
          </p>
        </div>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap gap-x-5 gap-y-2 md:justify-end"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm leading-6 text-[#c7bfae] transition hover:text-[#f4efe5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b27a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#121923]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
