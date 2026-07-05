import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import { projectImages, projects } from "@/lib/projects";
import { siteIdentity } from "@/lib/site";

const serenityProject = projects.find((project) => project.slug === "serenity");

const serenityMedia = {
  hero: {
    type: "image",
    src: projectImages.serenity,
    alt: "Serenity Phinisi website visual proof.",
  },
  atmosphere: {
    type: "panel",
    className:
      "bg-[radial-gradient(circle_at_74%_32%,rgba(176,141,87,0.32)_0%,rgba(176,141,87,0.12)_24%,transparent_52%),linear-gradient(135deg,#2D3C68_0%,#3d4f78_48%,#f4f5f2_100%)]",
  },
  destination: {
    type: "panel",
    className:
      "bg-[linear-gradient(140deg,#f4f5f2_0%,#dce5df_42%,#8fa6aa_100%)]",
  },
  contact: {
    type: "panel",
    className:
      "bg-[linear-gradient(135deg,#8B6A4F_0%,#d2baa1_46%,#F4F5F2_100%)]",
  },
};

const caseStudy = {
  title: "Serenity Phinisi",
  hero: {
    eyebrow: "Selected Work / Premium Yacht Website",
    titleLines: ["Serenity", "Phinisi."],
    summary:
      "A premium yacht website shaped around atmosphere, destination clarity, responsive layout, and contact flow.",
    meta: [
      ["Year", "2026"],
      ["Role", "Premium Frontend"],
      ["Focus", "Responsive / Motion / Contact"],
      ["Stack", "Next.js / Vercel"],
    ],
    liveUrl: serenityProject?.liveUrl,
  },
  overview: {
    number: "01",
    label: "Overview",
    title:
      "The site needed to communicate a premium charter experience without becoming only decorative.",
    description:
      "The page structure had to carry atmosphere, destination context, vessel trust, and a clear path toward inquiry. Responsive presentation mattered because premium travel browsing often starts on mobile.",
  },
  system: {
    number: "02",
    label: "What was built",
    title: "A quieter system for atmosphere, clarity, and inquiry.",
    items: [
      {
        title: "Atmosphere",
        text: "Visual pacing, image rhythm, and calm transitions shaped the yacht experience without turning the page into a brochure cliché.",
      },
      {
        title: "Responsive layout",
        text: "The frontend was structured so large media, destination copy, rates context, and contact actions remain readable on smaller screens.",
      },
      {
        title: "Destination structure",
        text: "Raja Ampat and Komodo content needed to feel immersive while still helping visitors understand route and charter context.",
      },
      {
        title: "Contact flow",
        text: "The page experience keeps inquiry visible and reachable instead of burying contact behind decorative storytelling.",
      },
    ],
  },
  proof: {
    label: "Experience proof",
    title: "Where the website had to feel real.",
    description:
      "The important surfaces were not just visual. They had to support trust, destination reading, and the practical next step toward contact.",
    items: [
      {
        number: "01",
        label: "Presence",
        title: "A premium first impression with enough restraint to keep trust intact.",
        caption: "Atmosphere without fake luxury noise.",
        media: serenityMedia.hero,
      },
      {
        number: "02",
        label: "Destinations",
        title: "Destination content needed room to breathe without slowing the route to inquiry.",
        caption: "Raja Ampat and Komodo as structured reading moments.",
        media: serenityMedia.destination,
      },
      {
        number: "03",
        label: "Contact",
        title: "The inquiry path stays close to the experience instead of feeling like an afterthought.",
        caption: "Clear contact movement after atmosphere and context.",
        media: serenityMedia.contact,
      },
    ],
  },
  production: {
    number: "03",
    label: "Production notes",
    items: [
      {
        label: "Frontend",
        detail:
          "Next.js frontend implementation with responsive layouts, reusable sections, and production-ready route structure.",
      },
      {
        label: "Motion",
        detail:
          "Motion was used to support pacing and attention, not to turn the website into a visual demo.",
      },
      {
        label: "Content",
        detail:
          "Destination, vessel, rates, and contact content were organized so the visitor can understand before reaching out.",
      },
      {
        label: "Launch",
        detail:
          "The work focused on a deployable website presence with practical contact movement and a clean frontend foundation.",
      },
    ],
  },
  result: {
    label: "Record summary",
    title:
      "A premium website presence for a private charter brand, built around atmosphere, destination clarity, and contact readiness.",
    description:
      "The case is not about fake luxury claims or invented metrics. It is a production-facing marketing website shaped to make the vessel, destinations, and inquiry path easier to understand.",
    outcomes: [
      "Premium charter presence",
      "Clearer destination reading",
      "Responsive contact path",
    ],
  },
};

export const metadata = {
  title: `${caseStudy.title} Case Study — ${siteIdentity.name}`,
  description:
    "A premium yacht website case study focused on atmosphere, responsive frontend, destination clarity, and contact flow.",
};

function SectionLabel({ number, children }) {
  return (
    <div className="flex items-baseline gap-4 lg:block">
      <p className="text-sm font-semibold tabular-nums text-[#B08D57]">
        {number}
      </p>
      <h2 className="mt-0 text-[clamp(1.8rem,3vw,3rem)] font-semibold leading-[0.95] tracking-[-0.055em] lg:mt-5">
        {children}
      </h2>
    </div>
  );
}

function SerenityMedia({ media, className = "", imageClassName = "" }) {
  if (media.type === "image") {
    return (
      <div
        className={`relative overflow-hidden bg-[#2D3C68] text-[#F4F5F2] ${className}`}
      >
        <img
          src={media.src}
          alt={media.alt}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover ${imageClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden ${media.className} ${className}`}
    >
      <div className="absolute inset-x-[12%] top-[18%] h-px bg-[#F4F5F2]/[0.28]" />
      <div className="absolute bottom-[18%] left-[18%] h-px w-[38%] bg-[#171614]/[0.08]" />
      <div className="absolute right-[14%] top-[24%] h-[44%] w-px bg-[#F4F5F2]/[0.22]" />
      <div className="absolute bottom-[18%] right-[14%] h-2 w-2 rounded-full bg-[#B08D57]/70" />
    </div>
  );
}

function ProofEntry({ item, index }) {
  const reversed = index === 1;

  return (
    <article className="grid gap-6 py-9 sm:py-[clamp(2.75rem,5vw,5rem)] lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-center lg:gap-14">
      <div className={reversed ? "lg:order-2 lg:pl-8" : ""}>
        <p className="text-sm font-semibold tabular-nums text-[#B08D57]">
          {item.number}
        </p>
        <p className="mt-5 text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#6d6558]">
          {item.label}
        </p>
        <h3 className="mt-4 max-w-[620px] text-pretty text-[clamp(1.85rem,8vw,2.35rem)] font-semibold leading-[0.98] tracking-[-0.052em] sm:mt-5 sm:text-[clamp(1.7rem,3vw,3.35rem)] sm:leading-[0.96] sm:tracking-[-0.055em]">
          {item.title}
        </h3>
      </div>

      <div className={reversed ? "lg:order-1" : ""}>
        <SerenityMedia media={item.media} className="aspect-[4/3]" />
        <p className="mt-4 max-w-[520px] text-sm leading-6 text-[#6d6558]">
          {item.caption}
        </p>
      </div>
    </article>
  );
}

export default function SerenityCaseStudyPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen overflow-hidden bg-[#f4efe5] text-[#171614]"
    >
      <SiteHeader active="work" />

      <section className="relative border-b border-[#171614]/[0.05] py-16 sm:py-[clamp(72px,9vw,124px)]">
        <GridRails />

        <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_430px] lg:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B6A4F]">
                {caseStudy.hero.eyebrow}
              </p>
              <h1 className="mt-6 max-w-[1080px] text-[clamp(3.55rem,17vw,5rem)] font-semibold uppercase leading-[0.8] tracking-[-0.085em] sm:text-[clamp(4.3rem,10vw,10rem)] sm:leading-[0.78] sm:tracking-[-0.09em]">
                {caseStudy.hero.titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
            </div>

            <div className="pt-5">
              <p className="text-pretty text-[1.12rem] leading-[1.58] tracking-[-0.025em] text-[#4f4a43] sm:text-[clamp(1.08rem,1.5vw,1.3rem)] sm:leading-[1.55]">
                {caseStudy.hero.summary}
              </p>
              <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 text-[11px] uppercase leading-5 tracking-[0.15em] sm:mt-8">
                {caseStudy.hero.meta.map(([label, value]) => (
                  <div key={label}>
                    <dt className="font-bold text-[#8B6A4F]">{label}</dt>
                    <dd className="mt-1 font-semibold text-[#6d6558]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              {caseStudy.hero.liveUrl ? (
                <a
                  href={caseStudy.hero.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold tracking-[-0.01em] text-[#171614] transition hover:border-[#171614]/[0.12] hover:text-[#2D3C68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                >
                  Live site ↗
                </a>
              ) : null}
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:mt-[clamp(3.5rem,6vw,6rem)] lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.38fr)]">
            <SerenityMedia
              media={serenityMedia.hero}
              className="aspect-[4/3] lg:aspect-[16/9]"
            />
            <SerenityMedia media={serenityMedia.atmosphere} className="aspect-[4/3]" />
          </div>
        </div>
      </section>

      <section className="border-b border-[#171614]/[0.05] py-12 sm:py-[clamp(56px,7vw,96px)]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <SectionLabel number={caseStudy.overview.number}>
            {caseStudy.overview.label}
          </SectionLabel>
          <div>
            <p className="max-w-[920px] text-pretty text-[1.55rem] font-medium leading-[1.24] tracking-[-0.04em] sm:text-[clamp(1.45rem,2.7vw,2.6rem)] sm:leading-[1.2] sm:tracking-[-0.042em]">
              {caseStudy.overview.title}
            </p>
            <p className="mt-5 max-w-[760px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-7 sm:text-base sm:text-[#625d55]">
              {caseStudy.overview.description}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#171614]/[0.05] bg-[#2D3C68] py-12 text-[#F4F5F2] sm:py-[clamp(56px,8vw,104px)]">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
            <div>
              <p className="text-sm font-semibold tabular-nums text-[#B08D57]">
                {caseStudy.system.number}
              </p>
              <h2 className="mt-5 text-[clamp(2.15rem,10vw,3rem)] font-semibold leading-[0.94] tracking-[-0.06em] sm:text-[clamp(2.2rem,5vw,5rem)] sm:leading-[0.9] sm:tracking-[-0.065em]">
                {caseStudy.system.label}
              </h2>
            </div>
            <div>
              <p className="max-w-[820px] text-pretty text-[clamp(1.55rem,3vw,3rem)] font-medium leading-[1.13] tracking-[-0.045em] text-[#F4F5F2]">
                {caseStudy.system.title}
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {caseStudy.system.items.map((item, index) => (
                  <article key={item.title} className="py-3">
                    <p className="text-sm font-semibold tabular-nums text-[#B08D57]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-5 text-[clamp(1.45rem,5vw,2rem)] font-semibold leading-none tracking-[-0.045em]">
                      {item.title}
                    </h3>
                    <p className="mt-4 max-w-[460px] text-[15px] leading-6 text-[#d9ddd7]">
                      {item.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#171614]/[0.05] py-12 sm:py-[clamp(56px,7vw,96px)]">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="grid gap-8 pb-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B6A4F]">
              {caseStudy.proof.label}
            </p>
            <div>
              <h2 className="max-w-[780px] text-pretty text-[clamp(2.1rem,4vw,4.4rem)] font-semibold leading-[0.92] tracking-[-0.065em]">
                {caseStudy.proof.title}
              </h2>
              <p className="mt-4 max-w-[680px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-5 sm:text-base sm:text-[#625d55]">
                {caseStudy.proof.description}
              </p>
            </div>
          </div>

          {caseStudy.proof.items.map((item, index) => (
            <ProofEntry key={item.number} item={item} index={index} />
          ))}
        </div>
      </section>

      <section className="border-b border-[#171614]/[0.05] py-12 sm:py-[clamp(56px,7vw,96px)]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <SectionLabel number={caseStudy.production.number}>
            {caseStudy.production.label}
          </SectionLabel>
          <div>
            {caseStudy.production.items.map((item, index) => (
              <div
                key={item.label}
                className="grid gap-2 py-5 sm:grid-cols-[64px_160px_1fr] sm:gap-5 sm:py-6"
              >
                <p className="text-sm font-semibold tabular-nums text-[#B08D57]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="text-base font-semibold leading-7">
                  {item.label}
                </h3>
                <p className="max-w-[700px] text-[1.04rem] leading-7 text-[#4f4a43] sm:text-base sm:text-[#625d55]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-[clamp(56px,7vw,92px)]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B6A4F]">
            {caseStudy.result.label}
          </p>
          <div className="pt-6">
            <p className="max-w-[900px] text-pretty text-[1.55rem] font-medium leading-[1.24] tracking-[-0.04em] sm:text-[clamp(1.45rem,2.7vw,2.6rem)] sm:leading-[1.2] sm:tracking-[-0.042em]">
              {caseStudy.result.title}
            </p>
            <p className="mt-4 max-w-[780px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-5 sm:text-base sm:text-[#625d55]">
              {caseStudy.result.description}
            </p>
            <ul className="mt-7 grid max-w-[900px] gap-3 text-sm font-medium leading-6 text-[#4f4a43] sm:grid-cols-3">
              {caseStudy.result.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
            <TransitionLink
              href="/work"
              className="mt-9 inline-flex border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold transition hover:border-[#171614]/[0.12] hover:text-[#2D3C68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
            >
              Return to work archive ↗
            </TransitionLink>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
