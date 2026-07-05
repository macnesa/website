import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import { siteIdentity } from "@/lib/site";

export const metadata = {
  title: "About",
  description: `About ${siteIdentity.name}'s path from visual design into frontend systems, production software, and business websites built to work.`,
};

const origin = [
  {
    number: "01",
    title: "Visual curiosity",
    detail:
      "Photoshop, color, shape, layout, and composition — the early place where I learned to see structure.",
  },
  {
    number: "02",
    title: "Interaction",
    detail:
      "The shift from static visuals into interfaces that could move, respond, and be used.",
  },
  {
    number: "03",
    title: "Systems",
    detail:
      "Breaking things apart, understanding the logic, and putting them back together until the experience becomes clear.",
  },
];

const background = [
  {
    number: "01",
    role: "Fullstack JavaScript Program",
    place: "Hacktiv8",
    date: "March 2023",
    detail:
      "Completed an intensive four-month fullstack JavaScript program focused on programming fundamentals, teamwork, project delivery, and building under pressure.",
  },
  {
    number: "02",
    role: "Full Stack Engineer",
    place: "Healthtech startup, Jakarta",
    date: "June 2023",
    detail:
      "Joined a healthtech startup in Jakarta as the youngest member of the team, working on real product features under sprint pressure and onsite hospital context. That experience taught me how feedback becomes work, how teams move, and how production software has to serve real users.",
  },
];

const shapedWork = [
  {
    number: "01",
    title: "Visual",
    detail:
      "The visual side still matters: layout, hierarchy, motion, and clarity are what make a page understandable.",
  },
  {
    number: "02",
    title: "Function",
    detail:
      "The functional side matters just as much: inquiry paths, forms, ecommerce journeys, and content structure decide whether the website actually works.",
  },
  {
    number: "03",
    title: "Production",
    detail:
      "The production side keeps it real: SEO, deployment, analytics, maintenance, and support after launch.",
  },
];

function SectionLabel({ number, children }) {
  return (
    <div className="flex items-baseline gap-4 lg:block">
      <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
        {number}
      </p>

      <h2 className="mt-0 text-[clamp(1.8rem,3vw,3rem)] font-semibold leading-[0.95] tracking-[-0.055em] lg:mt-5">
        {children}
      </h2>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen overflow-hidden bg-[#f4efe5] text-[#171614]"
    >
      <SiteHeader active="about" />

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
            <p className="max-w-[820px] text-pretty text-[1.22rem] leading-[1.52] tracking-[-0.032em] text-[#4f4a43] sm:text-[clamp(1.25rem,1.9vw,1.75rem)] sm:leading-[1.42] sm:text-[#625d55]">
              Before code, I was drawn to layout, color, shape, and the feeling
              of making something look right. Programming came later, when
              static visuals no longer felt enough — I wanted interfaces to
              move, respond, and become something people could actually use.
            </p>
          </div>
        </div>
      </section>

      <section className="relative border-b border-[#171614]/[0.05] py-12 sm:py-[clamp(56px,8vw,108px)]">
        <div className="relative mx-auto grid w-full max-w-[1440px] gap-10 px-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <SectionLabel number="01">From design to code</SectionLabel>

          <div>
            <p className="max-w-[860px] text-pretty text-[1.55rem] font-medium leading-[1.24] tracking-[-0.04em] sm:text-[clamp(1.4rem,2.6vw,2.55rem)] sm:leading-[1.2] sm:tracking-[-0.045em]">
              Design taught me to see hierarchy. Programming taught me to make
              that hierarchy work.
            </p>

            <div className="mt-8 sm:mt-[clamp(2.5rem,5vw,4.5rem)]">
              {origin.map((item) => (
                <article
                  key={item.title}
                  className="grid gap-2 py-4 sm:grid-cols-[64px_180px_1fr] sm:gap-5 sm:py-6"
                >
                  <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
                    {item.number}
                  </p>

                  <h3 className="text-lg font-semibold leading-7 tracking-[-0.025em]">
                    {item.title}
                  </h3>

                  <p className="max-w-[680px] text-[1.04rem] leading-7 text-[#4f4a43] sm:text-base sm:text-[#625d55]">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-b border-[#171614]/[0.05] py-12 sm:py-[clamp(56px,8vw,108px)]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <SectionLabel number="02">
            Where the discipline came from
          </SectionLabel>

          <div>
            {background.map((record) => (
              <article
                key={record.role}
                className="grid gap-4 py-5 sm:grid-cols-[64px_minmax(190px,0.5fr)_minmax(0,1fr)] sm:gap-6 sm:py-7"
              >
                <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
                  {record.number}
                </p>

                <div>
                  <h3 className="text-lg font-semibold leading-7 tracking-[-0.025em]">
                    {record.role}
                  </h3>

                  <p className="mt-2 text-sm text-[#6d6558]">
                    {record.place}
                  </p>

                  <p className="mt-1 text-sm text-[#6d6558]">{record.date}</p>
                </div>

                <p className="max-w-[700px] text-[1.04rem] leading-7 text-[#4f4a43] sm:text-base sm:text-[#625d55]">
                  {record.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-b border-[#171614]/[0.05] py-12 sm:py-[clamp(56px,8vw,108px)]">
        <div className="relative mx-auto grid w-full max-w-[1440px] gap-10 px-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <SectionLabel number="03">How that shaped my work</SectionLabel>

          <div>
            <p className="max-w-[880px] text-pretty text-[1.5rem] font-medium leading-[1.28] tracking-[-0.04em] sm:text-[clamp(1.35rem,2.35vw,2.25rem)] sm:leading-[1.24] sm:tracking-[-0.042em]">
              That background changed how I see websites. A website is not only
              a visual surface. It has to guide people, handle real inputs,
              launch properly, and stay maintainable after release.
            </p>

            <div className="mt-8 sm:mt-[clamp(2.5rem,5vw,4.5rem)]">
              {shapedWork.map((item) => (
                <article
                  key={item.title}
                  className="grid gap-2 py-4 sm:grid-cols-[64px_180px_1fr] sm:gap-5 sm:py-6"
                >
                  <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
                    {item.number}
                  </p>

                  <h3 className="text-lg font-semibold leading-7 tracking-[-0.025em]">
                    {item.title}
                  </h3>

                  <p className="max-w-[680px] text-[1.04rem] leading-7 text-[#4f4a43] sm:text-base sm:text-[#625d55]">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>

            <p className="mt-7 max-w-[700px] text-sm leading-6 text-[#6d6558]">
              Outside of code, swimming and discovering new music help me reset
              and return to problems with a clearer head.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-[clamp(56px,7vw,92px)]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8a6f3e]">
            Next step
          </p>

          <div className="pt-6">
            <p className="max-w-[860px] text-pretty text-[1.55rem] font-medium leading-[1.24] tracking-[-0.04em] sm:text-[clamp(1.45rem,2.7vw,2.6rem)] sm:leading-[1.2] sm:tracking-[-0.042em]">
              See the work behind the approach.
            </p>

            <p className="mt-4 max-w-[720px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-5 sm:text-base sm:text-[#625d55]">
              I now apply this background to business websites, frontend
              implementation, inquiry flows, ecommerce support, SEO setup, and
              production support.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4">
              <TransitionLink
                href="/work"
                className="border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold transition hover:border-[#171614]/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e]"
              >
                View work ↗
              </TransitionLink>

              <TransitionLink
                href="/contact"
                className="border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold transition hover:border-[#171614]/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e]"
              >
                Contact ↗
              </TransitionLink>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
