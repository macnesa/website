import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import ProjectPlate from "@/components/work/ProjectPlate";
import { projects } from "@/lib/projects";
import { siteIdentity } from "@/lib/site";

export const metadata = {
  title: `Work — ${siteIdentity.name}`,
  description:
    "A focused archive of business websites, ecommerce flows, hospitality marketing, agency systems, and production-ready frontend work.",
};

export default function WorkPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen overflow-hidden bg-[#f4efe5] text-[#171614]"
    >
      <SiteHeader active="work" />

      <section className="relative border-b border-[#171614]/[0.05] py-16 sm:py-[clamp(76px,9vw,132px)]">
        <GridRails />

        <div className="relative mx-auto grid w-full max-w-[1440px] gap-10 px-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_430px] lg:items-end lg:px-8">
          <div>
            <p className="text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#8a6f3e]">
              Project index
            </p>
            <h1 className="mt-6 text-[clamp(5rem,13vw,12rem)] font-semibold uppercase leading-[0.76] tracking-[-0.095em]">
              Work.
            </h1>
          </div>

          <p className="max-w-[430px] text-pretty text-[1.16rem] leading-[1.58] tracking-[-0.025em] text-[#4f4a43] sm:text-[clamp(1.08rem,1.5vw,1.3rem)] sm:leading-[1.55] lg:justify-self-end">
            A focused archive of business websites, ecommerce flows,
            hospitality marketing, agency systems, and production-ready
            frontend work.
          </p>
        </div>
      </section>

      <section aria-labelledby="archive-title" className="relative">
        <h2 id="archive-title" className="sr-only">
          Project archive
        </h2>

        <GridRails />

        <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-8">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group/archive border-t border-[#171614]/[0.06] py-10 sm:py-[clamp(52px,7vw,96px)] last:border-b"
            >
              <div className="relative mb-6 flex items-start justify-between gap-5 border-b border-[#171614]/[0.06] pb-4 transition-colors duration-200 ease-out group-hover/archive:border-[#171614]/[0.09] motion-reduce:transition-none sm:mb-[clamp(2rem,4vw,3.75rem)] sm:gap-6 sm:pb-5">
                <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
                  {project.number}
                </p>
                <p className="max-w-[320px] text-right text-[11px] font-bold uppercase leading-[1.4] tracking-[0.18em] text-[#6f562e]">
                  <span className="block">{project.label}</span>
                  <span className="mt-1 block text-[#8a6f3e]">
                    {project.href ? "Case study" : "Project summary"}
                  </span>
                </p>
              </div>

              <div className="grid gap-[clamp(2rem,5vw,5rem)] lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)] lg:items-start">
                <ProjectPlate project={project} />

                <div className="flex h-full flex-col">
                  <h3 className="max-w-[620px] text-[clamp(2.55rem,12vw,3.25rem)] font-semibold leading-[0.88] tracking-[-0.072em] sm:text-[clamp(3rem,6vw,6.5rem)] sm:leading-[0.84] sm:tracking-[-0.082em]">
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

                  <p className="mt-5 max-w-[570px] text-pretty text-[1.05rem] leading-[1.62] tracking-[-0.02em] text-[#4f4a43] transition-colors duration-200 ease-out group-hover/archive:text-[#28231d] motion-reduce:transition-none sm:mt-7 sm:text-[clamp(1rem,1.35vw,1.18rem)]">
                    {project.summary}
                  </p>

                  <div className="mt-auto pt-[clamp(2rem,5vw,4rem)]">
                    <div className="grid gap-2 py-4 sm:grid-cols-[92px_1fr] sm:gap-3 sm:py-5">
                      <p className="text-[11px] font-bold uppercase leading-6 tracking-[0.16em] text-[#6d6558] transition-colors duration-200 ease-out group-hover/archive:text-[#4f493f] motion-reduce:transition-none">
                        Focus
                      </p>
                      <p className="text-[15px] leading-6 text-[#4f4a43] transition-colors duration-200 ease-out group-hover/archive:text-[#454039] motion-reduce:transition-none sm:text-sm sm:text-[#625d55]">
                        {project.focus}
                      </p>
                    </div>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold tracking-[-0.01em] text-[#171614] transition hover:border-[#171614]/[0.12] hover:text-[#5b4a2f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e]"
                      >
                        Live site ↗
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
