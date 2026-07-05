import FooterSignalField from "@/components/layout/FooterSignalField";
import { siteIdentity, siteLinks } from "@/lib/site";

export default function SiteFooter() {
  const footer = {
    eyebrow: "Next record",
    marker: "05 / Open",
    titleTop: "Next site,",
    titleBottom: "built to work.",
    description:
      "For business websites that need clearer frontend, reliable inquiry flow, SEO setup, launch, or production support.",
    email: siteIdentity.email,
  };

  return (
    <footer
      id="contact"
      data-section="contact"
      className="relative overflow-hidden bg-[#121923] text-[#f4efe5]"
    >
      <FooterSignalField />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-[clamp(76px,9vw,132px)] sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <p className="text-[11px] font-bold uppercase leading-none tracking-[0.18em] text-[#c8b27a]">
            {footer.eyebrow}
          </p>

          <p className="text-[11px] font-semibold uppercase leading-none tracking-[0.16em] text-[#f4efe5]/42 sm:text-right">
            {footer.marker}
          </p>
        </div>

        <div className="mt-[clamp(3.75rem,8vw,7.5rem)] grid gap-[clamp(3rem,7vw,7rem)] lg:grid-cols-[minmax(0,1fr)_minmax(320px,440px)] lg:items-end">
          <div>
            <h2
              data-title-mask=""
              className="max-w-[860px] text-[clamp(3.45rem,9.2vw,10.75rem)] font-semibold leading-[0.91] tracking-[-0.048em] text-[#f4efe5]"
            >
              <span className="block">{footer.titleTop}</span>
              <span className="block text-[#c8b27a]">
                {footer.titleBottom}
              </span>
            </h2>
          </div>

          <div className="max-w-[440px] lg:justify-self-end lg:pb-2">
            <p
              data-reveal=""
              className="text-pretty text-[clamp(1.05rem,1.25vw,1.18rem)] leading-8 tracking-[-0.018em] text-[#d8cfbf]"
            >
              {footer.description}
            </p>
          </div>
        </div>

        <a
          href={siteLinks.email}
          data-reveal=""
          aria-label={`Email ${footer.email}`}
          className="group mt-[clamp(4rem,8vw,7rem)] block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b27a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#121923]"
        >
          <span className="grid gap-4 border-y border-[#f4efe5]/[0.075] py-[clamp(1.25rem,2.7vw,2.25rem)] transition-colors duration-200 group-hover:border-[#c8b27a]/[0.18] motion-reduce:transition-none sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:items-center sm:gap-6">
            <span className="text-[11px] font-bold uppercase leading-none tracking-[0.18em] text-[#c8b27a]">
              Email
            </span>

            <span className="min-w-0 break-all text-[clamp(1.4rem,2.85vw,3.05rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-[#f4efe5] transition-colors duration-200 group-hover:text-[#c8b27a] motion-reduce:transition-none">
              {footer.email}
            </span>

            <span
              aria-hidden="true"
              className="text-[clamp(1.45rem,2.2vw,2.25rem)] leading-none text-[#c8b27a] transition-transform duration-200 group-hover:translate-x-1.5 motion-reduce:transition-none"
            >
              →
            </span>
          </span>
        </a>

        <div className="mt-7 flex flex-col gap-4 text-[11px] font-semibold uppercase leading-none tracking-[0.16em] text-[#f4efe5]/36 sm:flex-row sm:items-center sm:justify-between">
          <p>{siteIdentity.name}</p>
          <p>Built to work / © 2026</p>
        </div>
      </div>
    </footer>
  );
}

