import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import { createPageMetadata } from "@/lib/site";
import {
  SiCss,
  SiDocker,
  SiExpress,
  SiGit,
  SiJavascript,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "About Macnesa, a frontend and web operations operator focused on business websites.",
});

function AboutHero() {
  return (
    <section className="relative border-b border-[#171614]/[0.05] py-16 sm:py-[clamp(72px,9vw,132px)]">
      <GridRails />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8a6f3e]">
          About
        </p>

        <h1 className="mt-6 max-w-[1120px] text-pretty text-[clamp(3.35rem,15vw,4.5rem)] font-semibold leading-[0.9] tracking-[-0.078em] sm:text-[clamp(4.2rem,10.2vw,10.5rem)] sm:leading-[0.84] sm:tracking-[-0.088em]">
          I started with visuals. I stayed for systems.
        </h1>

        <div className="mt-9 border-t border-[#171614]/[0.06] pt-6 sm:mt-[clamp(3.5rem,7vw,6.5rem)] sm:pt-7">
          <p className="max-w-[840px] text-pretty text-[1.22rem] leading-[1.52] tracking-[-0.032em] text-[#4f4a43] sm:text-[clamp(1.25rem,1.9vw,1.75rem)] sm:leading-[1.42] sm:text-[#625d55]">
            Before code, I was drawn to layout, color, shape, and the feeling
            of making something look right. Programming came later, when static
            visuals no longer felt enough — I wanted the surface to respond,
            carry logic, and become useful.
          </p>
        </div>
      </div>
    </section>
  );
}

function OriginSection() {
  const origin = [
    {
      number: "01",
      title: "Visual judgment",
      detail:
        "Layout, color, shape, and composition became the first way I learned to read structure, weight, and attention.",
    },
    {
      number: "02",
      title: "Interaction",
      detail:
        "Static visuals were not enough. Interfaces had to move, respond, guide people, and stay clear while being used.",
    },
    {
      number: "03",
      title: "System thinking",
      detail:
        "Programming forced the work beyond appearance: break the problem apart, understand the logic, and rebuild it into something stable.",
    },
  ];

  return (
    <section className="relative border-b border-[#171614]/[0.05] py-12 sm:py-[clamp(56px,8vw,108px)]">
      <div className="relative mx-auto grid w-full max-w-[1440px] gap-10 px-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
        <div className="flex items-baseline gap-4 lg:block">
          <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
            01
          </p>

          <h2 className="mt-0 text-[clamp(1.8rem,3vw,3rem)] font-semibold leading-[0.95] tracking-[-0.055em] lg:mt-5">
            From design to code
          </h2>
        </div>

        <div>
          <p className="max-w-[860px] text-pretty text-[1.55rem] font-medium leading-[1.24] tracking-[-0.04em] sm:text-[clamp(1.4rem,2.6vw,2.55rem)] sm:leading-[1.2] sm:tracking-[-0.045em]">
            Design taught me to see hierarchy. Programming taught me to make
            that hierarchy work.
          </p>

          <div className="mt-8 border-y border-[#171614]/[0.06] sm:mt-[clamp(2.5rem,5vw,4.25rem)]">
            {origin.map((item) => (
              <article
                key={item.title}
                className="grid gap-2 border-b border-[#171614]/[0.055] py-4 last:border-b-0 sm:grid-cols-[64px_190px_1fr] sm:gap-5 sm:py-6"
              >
                <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
                  {item.number}
                </p>

                <h3 className="text-[1.08rem] font-semibold leading-7 tracking-[-0.028em] sm:text-lg">
                  {item.title}
                </h3>

                <p className="max-w-[720px] text-base leading-7 text-[#4f4a43] sm:text-[1.04rem] sm:text-[#625d55]">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FieldRecordSection() {
  const fieldRecords = [
    {
      number: "01",
      role: "Full Stack Engineer",
      place: "zi.care",
      context: "Jakarta / June 2023",
      logo: "https://zicare.id/images/zicare_reg.svg",
      logoAlt: "zi.care",
      surface: "paper",
      detail:
        "Worked inside a healthtech startup context, building product features and learning how interface, logic, team handoff, and operational pressure affect real software.",
    },
    {
      number: "02",
      role: "Fullstack JavaScript Program",
      place: "Hacktiv8",
      context: "March 2023",
      logo: "https://www.hacktiv8.com/footer_logo.svg",
      logoAlt: "Hacktiv8",
      surface: "dark",
      detail:
        "Built the technical foundation across JavaScript, backend logic, frontend implementation, project delivery, and short-cycle execution.",
    },
  ];

  const technicalStack = [
    { name: "JavaScript", Icon: SiJavascript },
    { name: "TypeScript", Icon: SiTypescript },
    { name: "React", Icon: SiReact },
    { name: "Node.js", Icon: SiNodedotjs },
    { name: "Express", Icon: SiExpress },
    { name: "PHP", Icon: SiPhp },
    { name: "MySQL", Icon: SiMysql },
    { name: "PostgreSQL", Icon: SiPostgresql },
    { name: "Git", Icon: SiGit },
    { name: "Docker", Icon: SiDocker },
    { name: "CSS", Icon: SiCss },
    { name: "Tailwind", Icon: SiTailwindcss },
  ];

  return (
    <section className="relative border-b border-[#171614]/[0.05] py-12 sm:py-[clamp(56px,8vw,112px)]">
      <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
        <div className="flex items-baseline gap-4 lg:block">
          <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
            02
          </p>

          <h2 className="mt-0 text-[clamp(1.8rem,3vw,3rem)] font-semibold leading-[0.95] tracking-[-0.055em] lg:mt-5">
            Field record
          </h2>
        </div>

        <div>
          <p className="max-w-[850px] text-pretty text-[1.48rem] font-medium leading-[1.28] tracking-[-0.04em] sm:text-[clamp(1.35rem,2.35vw,2.3rem)] sm:leading-[1.22] sm:tracking-[-0.042em]">
            The discipline came before this portfolio: software work, team
            pressure, and building things that had to function beyond the
            screen.
          </p>

          <div className="mt-8 border-y border-[#171614]/[0.08] sm:mt-[clamp(2.75rem,5vw,4.75rem)]">
            {fieldRecords.map((record) => {
              const logoSurface =
                record.surface === "dark"
                  ? "border-[#171614]/[0.16] bg-[#171614]"
                  : "border-[#171614]/[0.10] bg-[#f8f1e4]/80";

              return (
                <article
                  key={record.role}
                  className="grid gap-5 border-b border-[#171614]/[0.06] py-6 last:border-b-0 sm:grid-cols-[56px_150px_minmax(0,1fr)] sm:gap-6 sm:py-8 lg:grid-cols-[64px_180px_minmax(0,1fr)] lg:gap-8"
                >
                  <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
                    {record.number}
                  </p>

                  <div>
                    <span
                      className={`inline-flex h-10 w-[132px] shrink-0 items-center justify-center border px-3 ${logoSurface}`}
                    >
                      <img
                        src={record.logo}
                        alt={record.logoAlt}
                        loading="lazy"
                        className="block h-[22px] w-[108px] object-contain opacity-100"
                      />
                    </span>
                  </div>

                  <div>
                    <h3 className="text-[1.28rem] font-semibold leading-[1.12] tracking-[-0.04em] text-[#171614] sm:text-[clamp(1.45rem,2.15vw,2.05rem)]">
                      {record.role}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-[#6d6558]">
                      {record.place} / {record.context}
                    </p>

                    <p className="mt-5 max-w-[780px] text-base leading-7 text-[#4f4a43] sm:text-[1.04rem] sm:text-[#625d55]">
                      {record.detail}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 border border-[#171614]/[0.08] bg-[#efe7dc]/55 p-5 sm:p-6">
            <div className="grid gap-5 lg:grid-cols-[170px_minmax(0,1fr)] lg:gap-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8a6f3e]">
                Technical base
              </p>

              <div className="flex flex-wrap gap-x-4 gap-y-3">
                {technicalStack.map(({ name, Icon }) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium tracking-[-0.02em] text-[#171614] sm:text-sm"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-[#8a6f3e]"
                      aria-hidden="true"
                    />

                    <span>{name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShapedWorkSection() {
  const shapedWork = [
    {
      number: "01",
      title: "Visual",
      detail:
        "Hierarchy, layout, motion, and atmosphere help people understand what the business is and where to move next.",
    },
    {
      number: "02",
      title: "Function",
      detail:
        "Inquiry paths, forms, ecommerce journeys, and content structure turn attention into usable business action.",
    },
    {
      number: "03",
      title: "Production",
      detail:
        "SEO setup, deployment, email delivery, responsive behavior, and support keep the website usable after launch.",
    },
  ];

  return (
    <section className="relative border-b border-[#171614]/[0.05] py-12 sm:py-[clamp(56px,8vw,108px)]">
      <div className="relative mx-auto grid w-full max-w-[1440px] gap-10 px-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
        <div className="flex items-baseline gap-4 lg:block">
          <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
            03
          </p>

          <h2 className="mt-0 text-[clamp(1.8rem,3vw,3rem)] font-semibold leading-[0.95] tracking-[-0.055em] lg:mt-5">
            How it shows up now
          </h2>
        </div>

        <div>
          <p className="max-w-[880px] text-pretty text-[1.5rem] font-medium leading-[1.28] tracking-[-0.04em] sm:text-[clamp(1.35rem,2.35vw,2.25rem)] sm:leading-[1.24] sm:tracking-[-0.042em]">
            That background changed how I see websites. A site is not only a
            visual surface. It has to guide attention, handle real inputs,
            launch cleanly, and stay maintainable after release.
          </p>

          <div className="mt-8 border-y border-[#171614]/[0.06] sm:mt-[clamp(2.5rem,5vw,4.25rem)]">
            {shapedWork.map((item) => (
              <article
                key={item.title}
                className="grid gap-2 border-b border-[#171614]/[0.055] py-4 last:border-b-0 sm:grid-cols-[64px_190px_1fr] sm:gap-5 sm:py-6"
              >
                <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
                  {item.number}
                </p>

                <h3 className="text-[1.08rem] font-semibold leading-7 tracking-[-0.028em] sm:text-lg">
                  {item.title}
                </h3>

                <p className="max-w-[720px] text-base leading-7 text-[#4f4a43] sm:text-[1.04rem] sm:text-[#625d55]">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ArchiveCutSection() {
  const archiveImages = [
    {
      src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=78",
      position: "50% 52%",
    },
    {
      src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=78",
      position: "50% 50%",
    },
    {
      src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=78",
      position: "50% 48%",
    },
    {
      src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=78",
      position: "50% 50%",
    },
  ];

  return (
    <section
      aria-hidden="true"
      className="relative border-b border-[#171614]/[0.05] py-10 sm:py-[clamp(44px,7vw,96px)]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-2 sm:grid-cols-12 sm:gap-3 lg:gap-4">
          <div className="relative h-[150px] overflow-hidden border border-[#171614]/[0.08] bg-[#171614] sm:col-span-7 sm:h-[300px] lg:h-[390px]">
            <img
              src={archiveImages[0].src}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover opacity-[0.76] grayscale"
              style={{ objectPosition: archiveImages[0].position }}
            />

            <div className="absolute inset-0 bg-[#f4efe5]/[0.10]" />
          </div>

          <div className="grid gap-2 sm:col-span-5 sm:gap-3 lg:gap-4">
            <div className="relative h-[108px] overflow-hidden border border-[#171614]/[0.08] bg-[#171614] sm:h-[145px] lg:h-[188px]">
              <img
                src={archiveImages[1].src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover opacity-[0.72] grayscale"
                style={{ objectPosition: archiveImages[1].position }}
              />

              <div className="absolute inset-0 bg-[#f4efe5]/[0.12]" />
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
              <div className="relative h-[108px] overflow-hidden border border-[#171614]/[0.08] bg-[#171614] sm:h-[142px] lg:h-[186px]">
                <img
                  src={archiveImages[2].src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover opacity-[0.70] grayscale"
                  style={{ objectPosition: archiveImages[2].position }}
                />

                <div className="absolute inset-0 bg-[#f4efe5]/[0.14]" />
              </div>

              <div className="relative h-[108px] overflow-hidden border border-[#171614]/[0.08] bg-[#171614] sm:h-[142px] lg:h-[186px]">
                <img
                  src={archiveImages[3].src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover opacity-[0.70] grayscale"
                  style={{ objectPosition: archiveImages[3].position }}
                />

                <div className="absolute inset-0 bg-[#f4efe5]/[0.14]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function NextStepSection() {
  return (
    <section className="py-12 sm:py-[clamp(56px,7vw,92px)]">
      <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8a6f3e]">
          Next step
        </p>

        <div className="pt-0 lg:pt-6">
          <p className="max-w-[860px] text-pretty text-[1.55rem] font-medium leading-[1.24] tracking-[-0.04em] sm:text-[clamp(1.45rem,2.7vw,2.6rem)] sm:leading-[1.2] sm:tracking-[-0.042em]">
            See the work behind the approach.
          </p>

          <p className="mt-4 max-w-[740px] text-base leading-7 text-[#4f4a43] sm:mt-5 sm:text-[1.04rem] sm:text-[#625d55]">
            I now apply this background to business websites, frontend
            implementation, inquiry flows, ecommerce support, SEO setup,
            deployment, and production support.
          </p>

          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
            <TransitionLink
              href="/work"
              className="border-b border-[#171614]/[0.12] pb-1 text-base font-semibold tracking-[-0.02em] transition hover:border-[#171614]/[0.28] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e]"
            >
              View work →
            </TransitionLink>

            <TransitionLink
              href="/contact"
              className="border-b border-[#171614]/[0.12] pb-1 text-base font-semibold tracking-[-0.02em] transition hover:border-[#171614]/[0.28] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e]"
            >
              Contact →
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main
      id="main-content"
      data-motion-root=""
      className="min-h-screen overflow-hidden bg-[#f4efe5] text-[#171614]"
    >
      <SiteHeader active="about" />
      <AboutHero />
      <OriginSection />
      <FieldRecordSection />
      <ShapedWorkSection />
      <ArchiveCutSection />
      <NextStepSection />
      <SiteFooter />
    </main>
  );
}