import FooterSignalField from "@/components/layout/FooterSignalField";
import { siteIdentity, siteLinks } from "@/lib/site";

export default function SiteFooter() {
  const footer = {
    eyebrow: "Contact",
    marker: "05 / Open",
    title: "Send the brief.",
    note: "Problem, existing site, deadline, or budget range. Enough to start.",
    email: siteIdentity.email,
  };

  return (
    <footer
      id="contact"
      data-section="contact"
      className="bg-[#f4efe5] px-3 py-3 sm:px-4 sm:py-4 lg:px-5 lg:py-5"
    >
      <div className="relative isolate overflow-hidden rounded-[12px] bg-[#121923] text-[#f4efe5] sm:rounded-[16px]">
        <FooterSignalField />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-[clamp(48px,5.8vw,84px)] sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <p className="text-[11px] font-bold uppercase leading-none tracking-[0.18em] text-[#c8b27a]">
              {footer.eyebrow}
            </p>

            <p className="text-[11px] font-semibold uppercase leading-none tracking-[0.16em] text-[#f4efe5]/42 sm:text-right">
              {footer.marker}
            </p>
          </div>

          <div className="mt-[clamp(3.25rem,5.8vw,5.75rem)] grid gap-[clamp(2.25rem,4.8vw,5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(260px,360px)] lg:items-end">
            <h2
              data-title-mask=""
              className="max-w-[900px] text-[clamp(3.65rem,9.4vw,10.8rem)] font-semibold leading-[0.86] tracking-[-0.064em] text-[#f4efe5]"
            >
              {footer.title}
            </h2>

            <p
              data-reveal=""
              className="max-w-[340px] text-pretty text-[clamp(1rem,1.06vw,1.12rem)] leading-[1.65] tracking-[-0.018em] text-[#d8cfbf] lg:justify-self-end"
            >
              {footer.note}
            </p>
          </div>

          <a
            href={siteLinks.email}
            data-reveal=""
            aria-label={`Email ${footer.email}`}
            className="group mt-[clamp(3.25rem,5.8vw,5.75rem)] block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b27a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#121923]"
          >
            <span className="grid gap-5 border-y border-[#f4efe5]/[0.08] py-[clamp(1.15rem,2.15vw,1.9rem)] transition-colors duration-200 group-hover:border-[#c8b27a]/[0.22] motion-reduce:transition-none sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:items-center sm:gap-6">
              <span className="text-[11px] font-bold uppercase leading-none tracking-[0.18em] text-[#c8b27a]">
                Email
              </span>

              <span className="min-w-0 break-words text-[clamp(1.45rem,3vw,3.4rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-[#f4efe5] transition-colors duration-200 group-hover:text-[#c8b27a] motion-reduce:transition-none">
                {footer.email}
              </span>

              <span
                aria-hidden="true"
                className="text-[clamp(1.45rem,2.25vw,2.35rem)] leading-none text-[#c8b27a] transition-transform duration-200 group-hover:translate-x-1.5 motion-reduce:transition-none"
              >
                →
              </span>
            </span>
          </a>

          <div className="mt-6 flex flex-col gap-4 text-[11px] font-semibold uppercase leading-none tracking-[0.16em] text-[#f4efe5]/36 sm:flex-row sm:items-center sm:justify-between">
            <p>{siteIdentity.name}</p>
            <p>© 2026</p>
          </div>
        </div>
      </div>
    </footer>
  );
}