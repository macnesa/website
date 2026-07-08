import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import { projectImages, projects } from "@/lib/projects";
import { createPageMetadata } from "@/lib/site";

const bosonProject = projects.find((project) => project.slug === "boson");

const bosonMedia = {
  hero: {
    type: "image",
    src: projectImages.boson,
    alt: "Boson Collective website visual proof.",
  },
  work: {
    type: "work-proof",
  },
  service: {
    type: "service-path",
  },
};

const caseStudy = {
  title: "Boson Collective",
  hero: {
    eyebrow: "Agency Website",
    titleLines: ["Boson", "Collective."],
    summary:
      "An agency website built to sharpen first impression, frame selected work as proof, clarify services, and move visitors toward contact.",
    meta: [
      {
        label: "Year",
        value: "2026",
      },
      {
        label: "Role",
        value: "Frontend / Structure / Motion",
      },
      {
        label: "Stack",
        value: "Next.js / GSAP / Vercel",
      },
    ],
    liveUrl: bosonProject?.liveUrl,
  },
  primaryProof: {
    caption: "Primary website surface for agency positioning and first impression.",
    media: bosonMedia.hero,
  },
  statement: {
    number: "01",
    label: "Project role",
    title: "Structure made the agency easier to believe.",
    description:
      "The website needed to turn a strong visual identity into a clearer business surface: first impression, selected work, services, and contact.",
    note:
      "The work was not about making a louder creative page. It was about making proof easier to read.",
  },
  system: {
    number: "02",
    label: "Agency proof system",
    title: "A sharper structure for first impression, work proof, and inquiry.",
    items: [
      {
        title: "First impression",
        text: "A darker, sharper opening surface for immediate agency credibility.",
      },
      {
        title: "Work proof",
        text: "Selected work framed as evidence instead of a loose gallery.",
      },
      {
        title: "Service clarity",
        text: "Services arranged so visitors understand what the agency can handle.",
      },
      {
        title: "Motion discipline",
        text: "Motion supports rhythm and attention without becoming the product.",
      },
    ],
  },
  proof: {
    number: "03",
    label: "Visual proof",
    title: "The agency needed structure before spectacle.",
    description:
      "The case is carried by three surfaces: first impression, selected work as proof, and services moving toward contact.",
    items: [
      {
        id: "presence",
        number: "01",
        label: "Presence",
        title: "A darker, sharper first impression.",
        description:
          "The first screen needed to make the agency feel credible before asking visitors to explore.",
        caption: "First impression with clear hierarchy.",
        media: bosonMedia.hero,
      },
      {
        id: "work-proof",
        number: "02",
        label: "Work proof",
        title: "Selected work as proof, not decoration.",
        description:
          "Project records needed to support credibility, not become a gallery dump.",
        caption: "Selected work framed around evidence.",
        media: bosonMedia.work,
      },
      {
        id: "service-path",
        number: "03",
        label: "Service path",
        title: "Services had to lead somewhere.",
        description:
          "Service framing needed to connect directly to trust and contact.",
        caption: "Services, trust, and contact stay connected.",
        media: bosonMedia.service,
      },
    ],
  },
  production: {
    number: "04",
    label: "Production readiness",
    title: "What made it usable in production.",
    description:
      "The production layer stayed focused on frontend implementation, motion discipline, structure, and launch readiness.",
    rows: [
      {
        label: "Frontend",
        detail:
          "Responsive implementation for the agency homepage, work sections, service blocks, and contact path.",
      },
      {
        label: "Motion",
        detail:
          "GSAP motion used to support pacing and attention without turning the site into a playground.",
      },
      {
        label: "Structure",
        detail:
          "Work, services, trust, and contact arranged around a clearer inquiry path.",
      },
      {
        label: "Launch",
        detail:
          "Vercel deployment, responsive QA, route checks, and production support.",
      },
    ],
  },
  result: {
    number: "05",
    label: "Record",
    title:
      "An agency website where structure made the creative work easier to trust.",
    description:
      "The project works as a production frontend record: stronger first impression, selected work framed as proof, services made easier to understand, and a clearer path toward contact.",
    outcomes: [
      "Sharper first impression",
      "Selected work framed as proof",
      "Services closer to contact",
    ],
  },
};

export const metadata = createPageMetadata({
  title: caseStudy.title,
  description:
    "Agency website case focused on visual structure, selected work, service framing, motion, and frontend production.",
});

function Container({ children, className = "" }) {
  return (
    <div
      className={`mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-8 ${className}`}
    >
      {children}
    </div>
  );
}

function SectionKicker({ number, label, light = false }) {
  return (
    <div className="flex items-baseline gap-4 lg:block">
      <p
        className={`text-sm font-semibold tabular-nums ${
          light ? "text-[#b66b43]" : "text-[#9b4d3d]"
        }`}
      >
        {number}
      </p>
      <p
        className={`mt-0 text-[11px] font-bold uppercase leading-none tracking-[0.2em] lg:mt-5 ${
          light ? "text-[#eee7da]/55" : "text-[#6d6558]"
        }`}
      >
        {label}
      </p>
    </div>
  );
}

function MetaList({ items }) {
  return (
    <dl className="grid gap-4 border-t border-[#171614]/[0.08] pt-5 sm:grid-cols-2 lg:grid-cols-1">
      {items.map((item) => (
        <div
          key={item.label}
          className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-[#171614]/[0.06] pb-4 last:border-b-0"
        >
          <dt className="text-[11px] font-bold uppercase leading-5 tracking-[0.16em] text-[#9b4d3d]">
            {item.label}
          </dt>
          <dd className="text-sm font-semibold leading-5 tracking-[-0.01em] text-[#171614]">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function BosonMedia({
  media,
  className = "",
  imageClassName = "",
  imageFit = "object-cover",
}) {
  if (!media) return null;

  if (media.type === "image") {
    return (
      <figure
        className={`relative overflow-hidden border border-[#171614]/[0.055] bg-[#15161b] text-[#eee7da] ${className}`}
      >
        <img
          src={media.src}
          alt={media.alt}
          loading="lazy"
          decoding="async"
          className={`h-full w-full ${imageFit} ${imageClassName}`}
        />
      </figure>
    );
  }

  if (media.type === "work-proof") {
    return <WorkProofPlate className={className} />;
  }

  if (media.type === "service-path") {
    return <ServicePathPlate className={className} />;
  }

  return null;
}

function WorkProofPlate({ className = "" }) {
  const rows = [
    {
      number: "01",
      label: "Context",
      value: "Project record",
    },
    {
      number: "02",
      label: "Proof",
      value: "Selected work",
    },
    {
      number: "03",
      label: "Output",
      value: "Credible surface",
    },
  ];

  return (
    <div
      className={`relative overflow-hidden border border-[#171614]/[0.055] bg-[linear-gradient(135deg,#15161b_0%,#24242a_54%,#5a342f_100%)] ${className}`}
    >
      <div className="absolute inset-0 flex items-end p-5 sm:p-7">
        <div className="w-full max-w-[31rem]">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b66b43]">
            Work proof
          </p>

          <p className="mt-5 max-w-[18rem] text-[clamp(1.45rem,4vw,2.45rem)] font-semibold leading-[0.94] tracking-[-0.06em] text-[#eee7da]">
            Selected work as evidence.
          </p>

          <div className="mt-7">
            {rows.map((row) => (
              <div
                key={row.number}
                className="grid grid-cols-[64px_92px_minmax(0,1fr)] items-baseline gap-4 border-t border-[#eee7da]/[0.14] py-4"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b66b43]">
                  {row.number}
                </p>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#eee7da]/50">
                  {row.label}
                </p>
                <p className="text-sm font-semibold leading-5 tracking-[-0.01em] text-[#eee7da]">
                  {row.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ServicePathPlate({ className = "" }) {
  const rows = [
    {
      number: "01",
      label: "Services",
    },
    {
      number: "02",
      label: "Trust",
    },
    {
      number: "03",
      label: "Contact",
    },
  ];

  return (
    <div
      className={`relative overflow-hidden border border-[#171614]/[0.055] bg-[linear-gradient(140deg,#1d1d22_0%,#34282a_48%,#b66b43_100%)] ${className}`}
    >
      <div className="absolute inset-0 flex items-end p-5 sm:p-7">
        <div className="w-full max-w-[30rem]">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b66b43]">
            Service path
          </p>

          <div className="mt-6">
            {rows.map((row) => (
              <div
                key={row.number}
                className="grid grid-cols-[64px_minmax(0,1fr)] items-baseline gap-4 border-t border-[#eee7da]/[0.16] py-4"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b66b43]">
                  {row.number}
                </p>
                <p className="text-[clamp(1.3rem,3.6vw,2.15rem)] font-semibold leading-[0.96] tracking-[-0.055em] text-[#eee7da]">
                  {row.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 inline-flex border-b border-[#eee7da]/[0.42] pb-2 text-sm font-semibold text-[#eee7da]">
            Move toward inquiry →
          </div>
        </div>
      </div>
    </div>
  );
}

function ProofText({ item }) {
  return (
    <div>
      <p className="text-sm font-semibold tabular-nums text-[#b66b43]">
        {item.number}
      </p>
      <p className="mt-5 text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#6d6558]">
        {item.label}
      </p>
      <h3 className="mt-4 max-w-[680px] text-pretty text-[clamp(1.9rem,8vw,2.5rem)] font-semibold leading-[0.96] tracking-[-0.052em] sm:mt-5 sm:text-[clamp(1.85rem,3vw,3.35rem)] sm:leading-[0.94] sm:tracking-[-0.058em]">
        {item.title}
      </h3>
      <p className="mt-4 max-w-[500px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-5 sm:text-base sm:text-[#625d55]">
        {item.description}
      </p>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative pb-8 pt-16 sm:pb-[clamp(2.5rem,5vw,4.5rem)] sm:pt-[clamp(72px,9vw,124px)]">
      <GridRails />

      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_430px] lg:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9b4d3d]">
              {caseStudy.hero.eyebrow}
            </p>
            <h1
              aria-label={caseStudy.hero.titleLines.join(" ")}
              className="mt-6 max-w-[1080px] text-[clamp(3.55rem,17vw,5rem)] font-semibold uppercase leading-[0.8] tracking-[-0.085em] sm:text-[clamp(4.3rem,10vw,10rem)] sm:leading-[0.78] sm:tracking-[-0.09em]"
            >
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

            <div className="mt-7">
              <MetaList items={caseStudy.hero.meta} />
            </div>

            {caseStudy.hero.liveUrl ? (
              <a
                href={caseStudy.hero.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold tracking-[-0.01em] text-[#171614] transition hover:border-[#171614]/[0.12] hover:text-[#9b4d3d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b66b43]"
              >
                Live site ↗
              </a>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

function PrimaryProofSection() {
  return (
    <section className="pb-12 sm:pb-[clamp(56px,7vw,104px)]">
      <Container>
        <BosonMedia
          media={caseStudy.primaryProof.media}
          className="aspect-[16/9] min-h-[260px] shadow-[0_24px_90px_rgba(23,22,20,0.11)] sm:min-h-[420px]"
          imageFit="object-cover"
          imageClassName="object-center"
        />

        <p className="mt-4 max-w-[460px] text-sm leading-6 text-[#6d6558] sm:ml-auto sm:text-right">
          {caseStudy.primaryProof.caption}
        </p>
      </Container>
    </section>
  );
}

function StatementSection() {
  return (
    <section className="py-12 sm:py-[clamp(56px,7vw,104px)]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          <SectionKicker
            number={caseStudy.statement.number}
            label={caseStudy.statement.label}
          />

          <div>
            <h2 className="max-w-[940px] text-pretty text-[clamp(2.8rem,10vw,4.2rem)] font-semibold leading-[0.86] tracking-[-0.075em] sm:text-[clamp(3.25rem,6vw,6.8rem)] sm:leading-[0.82] sm:tracking-[-0.085em]">
              {caseStudy.statement.title}
            </h2>
            <p className="mt-7 max-w-[760px] text-[1.1rem] leading-7 tracking-[-0.02em] text-[#4f4a43] sm:text-[clamp(1.05rem,1.4vw,1.22rem)] sm:leading-8">
              {caseStudy.statement.description}
            </p>
            <p className="mt-5 max-w-[700px] text-[1.02rem] leading-7 text-[#625d55] sm:text-base">
              {caseStudy.statement.note}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function SystemSection() {
  return (
    <section className="bg-[#15161b] py-12 text-[#eee7da] sm:py-[clamp(56px,8vw,104px)]">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          <SectionKicker
            number={caseStudy.system.number}
            label={caseStudy.system.label}
            light
          />

          <div>
            <p className="max-w-[900px] text-pretty text-[clamp(1.8rem,3.5vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.06em] text-[#eee7da]">
              {caseStudy.system.title}
            </p>

            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              {caseStudy.system.items.map((item, index) => (
                <article
                  key={item.title}
                  className="border-t border-[#eee7da]/[0.12] pt-5"
                >
                  <p className="text-sm font-semibold tabular-nums text-[#b66b43]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-5 text-[clamp(1.35rem,5vw,1.9rem)] font-semibold leading-none tracking-[-0.045em]">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-[430px] text-[15px] leading-7 text-[#d8d0c2]">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ProofMontageSection() {
  const [presence, workProof, servicePath] = caseStudy.proof.items;

  return (
    <section className="pb-12 pt-12 sm:pb-[clamp(56px,7vw,104px)] sm:pt-[clamp(56px,7vw,96px)]">
      <Container>
        <div className="grid gap-8 pb-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          <SectionKicker
            number={caseStudy.proof.number}
            label={caseStudy.proof.label}
          />

          <div>
            <h2 className="max-w-[840px] text-pretty text-[clamp(2.1rem,4vw,4.4rem)] font-semibold leading-[0.92] tracking-[-0.065em]">
              {caseStudy.proof.title}
            </h2>
            <p className="mt-4 max-w-[680px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-5 sm:text-base sm:text-[#625d55]">
              {caseStudy.proof.description}
            </p>
          </div>
        </div>

        <article className="grid gap-8 py-10 sm:py-[clamp(2.75rem,5vw,5rem)] lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-center lg:gap-14">
          <ProofText item={presence} />

          <div>
            <BosonMedia
              media={presence.media}
              className="aspect-[4/3]"
              imageFit="object-cover"
              imageClassName="object-center"
            />
            <p className="mt-4 max-w-[520px] text-sm leading-6 text-[#6d6558]">
              {presence.caption}
            </p>
          </div>
        </article>

        <article className="grid gap-8 py-10 sm:py-[clamp(2.75rem,5vw,5rem)] lg:grid-cols-[minmax(0,0.56fr)_minmax(0,0.44fr)] lg:items-center lg:gap-14">
          <div>
            <BosonMedia media={workProof.media} className="aspect-[4/3]" />
            <p className="mt-4 max-w-[520px] text-sm leading-6 text-[#6d6558]">
              {workProof.caption}
            </p>
          </div>

          <div className="lg:pl-8">
            <ProofText item={workProof} />
          </div>
        </article>

        <article className="grid gap-8 py-10 sm:py-[clamp(2.75rem,5vw,5rem)] lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-center lg:gap-14">
          <ProofText item={servicePath} />

          <div>
            <BosonMedia media={servicePath.media} className="aspect-[4/3]" />
            <p className="mt-4 max-w-[520px] text-sm leading-6 text-[#6d6558]">
              {servicePath.caption}
            </p>
          </div>
        </article>
      </Container>
    </section>
  );
}

function ProductionReadinessSection() {
  return (
    <section className="py-12 sm:py-[clamp(56px,7vw,104px)]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          <SectionKicker
            number={caseStudy.production.number}
            label={caseStudy.production.label}
          />

          <div>
            <p className="max-w-[900px] text-pretty text-[1.65rem] font-medium leading-[1.2] tracking-[-0.045em] sm:text-[clamp(1.65rem,3vw,3rem)] sm:leading-[1.08] sm:tracking-[-0.055em]">
              {caseStudy.production.title}
            </p>
            <p className="mt-5 max-w-[720px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-6 sm:text-base sm:text-[#625d55]">
              {caseStudy.production.description}
            </p>

            <div className="mt-10 grid gap-7 sm:grid-cols-2">
              {caseStudy.production.rows.map((item, index) => (
                <article
                  key={item.label}
                  className="border-t border-[#171614]/[0.08] pt-5"
                >
                  <div className="flex items-baseline gap-4">
                    <p className="text-sm font-semibold tabular-nums text-[#b66b43]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="text-[1.2rem] font-semibold leading-7 tracking-[-0.035em] text-[#171614] sm:text-[1.08rem]">
                      {item.label}
                    </h3>
                  </div>
                  <p className="mt-4 max-w-[620px] text-[1.04rem] leading-7 text-[#4f4a43] sm:text-base sm:text-[#625d55]">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ResultSection() {
  return (
    <section className="py-12 sm:py-[clamp(56px,7vw,92px)]">
      <Container>
        <div className="grid gap-8 border-t border-[#171614]/[0.08] pt-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:pt-14">
          <SectionKicker
            number={caseStudy.result.number}
            label={caseStudy.result.label}
          />

          <div>
            <p className="max-w-[980px] text-pretty text-[1.7rem] font-medium leading-[1.18] tracking-[-0.045em] sm:text-[clamp(1.8rem,3.4vw,3.55rem)] sm:leading-[1.06] sm:tracking-[-0.055em]">
              {caseStudy.result.title}
            </p>
            <p className="mt-5 max-w-[760px] text-[1.04rem] leading-7 text-[#4f4a43] sm:text-base sm:text-[#625d55]">
              {caseStudy.result.description}
            </p>

            {caseStudy.result.outcomes?.length ? (
              <ul className="mt-7 grid max-w-[900px] gap-3 border-y border-[#171614]/[0.08] py-5 text-sm font-medium leading-6 text-[#4f4a43] sm:grid-cols-3">
                {caseStudy.result.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            ) : null}

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
              <TransitionLink
                href="/work"
                className="inline-flex w-fit border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold transition hover:border-[#171614]/[0.12] hover:text-[#9b4d3d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b66b43]"
              >
                Return to work archive ↗
              </TransitionLink>

              <TransitionLink
                href="/work/zodiar"
                className="inline-flex w-fit border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold transition hover:border-[#171614]/[0.12] hover:text-[#9b4d3d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b66b43]"
              >
                Next case: Zodiar →
              </TransitionLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function BosonCaseStudyPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen overflow-hidden bg-[#f4efe5] text-[#171614]"
    >
      <SiteHeader active="work" />
      <HeroSection />
      <PrimaryProofSection />
      <StatementSection />
      <SystemSection />
      <ProofMontageSection />
      <ProductionReadinessSection />
      <ResultSection />
      <SiteFooter />
    </main>
  );
}
