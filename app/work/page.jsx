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

      <section className="relative border-b border-[#171614]/10 py-[clamp(76px,9vw,132px)]">
        <GridRails />

        <div className="relative mx-auto grid w-full max-w-[1440px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_430px] lg:items-end lg:px-8">
          <div>
            <p className="text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#8a6f3e]">
              Project index
            </p>
            <h1 className="mt-6 text-[clamp(5rem,13vw,12rem)] font-semibold uppercase leading-[0.76] tracking-[-0.095em]">
              Work.
            </h1>
          </div>

          <p className="max-w-[430px] text-pretty text-[clamp(1.08rem,1.5vw,1.3rem)] leading-[1.55] tracking-[-0.025em] text-[#4f4a43] lg:justify-self-end">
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

        <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group/archive border-t border-[#171614]/15 py-[clamp(52px,7vw,96px)] last:border-b"
            >
              <div className="relative mb-[clamp(2rem,4vw,3.75rem)] flex items-start justify-between gap-6 border-b border-[#171614]/[0.12] pb-5 transition-colors duration-200 ease-out after:pointer-events-none after:absolute after:bottom-[-1px] after:left-0 after:h-px after:w-[clamp(3.75rem,8vw,8rem)] after:origin-left after:scale-x-[0.28] after:bg-[#171614] after:opacity-40 after:content-[''] after:transition-transform after:duration-200 after:ease-out group-hover/archive:border-[#171614]/25 group-hover/archive:after:scale-x-100 motion-reduce:transition-none motion-reduce:after:transition-none">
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
                  <h3 className="max-w-[620px] text-[clamp(3rem,6vw,6.5rem)] font-semibold leading-[0.84] tracking-[-0.082em]">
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

                  <p className="mt-7 max-w-[570px] text-pretty text-[clamp(1rem,1.35vw,1.18rem)] leading-[1.62] tracking-[-0.02em] text-[#4f4a43] transition-colors duration-200 ease-out group-hover/archive:text-[#28231d] motion-reduce:transition-none">
                    {project.summary}
                  </p>

                  <div className="mt-auto pt-[clamp(2rem,5vw,4rem)]">
                    <div className="grid gap-3 border-y border-[#171614]/[0.12] py-5 sm:grid-cols-[92px_1fr]">
                      <p className="text-[11px] font-bold uppercase leading-6 tracking-[0.16em] text-[#6d6558] transition-colors duration-200 ease-out group-hover/archive:text-[#4f493f] motion-reduce:transition-none">
                        Focus
                      </p>
                      <p className="text-sm leading-6 text-[#625d55] transition-colors duration-200 ease-out group-hover/archive:text-[#454039] motion-reduce:transition-none">
                        {project.focus}
                      </p>
                    </div>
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
