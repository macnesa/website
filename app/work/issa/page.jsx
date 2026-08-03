import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import { projects } from "@/lib/projects";
import { createPageMetadata } from "@/lib/site";

const issaProject = projects.find((project) => project.slug === "issa");

const issaMedia = {
  primary: {
    type: "image",
    src: "/images/issa/issa-primary.webp",
    alt:
      "ISSA Teacher CMS and Parent App shown together as two views of one learning record.",
  },
  teacher: {
    type: "image",
    src: "/images/issa/issa-cms.webp",
    alt: "ISSA Teacher CMS dashboard with student records and class operations.",
  },
  parent: {
    type: "image",
    src: "/images/issa/issa-parent.webp",
    alt: "ISSA Parent App student summary for the public demo learning record.",
  },
  demoEntry: {
    type: "image",
    src: "/images/issa/issa-record.webp",
    alt: "ISSA public demo entry point with Parent access and Teacher CMS link.",
  },
};

const caseStudy = {
  title: "ISSA",
  hero: {
    eyebrow: "05 / Full-stack product",
    titleLines: ["ISSA"],
    label: "Student learning record system",
    summary:
      "A role-based platform connecting teacher documentation with the way parents understand a child’s learning progress.",
    meta: [
      {
        label: "Year",
        value: "2026",
      },
      {
        label: "Role",
        value: "Product / Frontend / Backend",
      },
      {
        label: "Stack",
        value: "React / Vite / Node.js / PostgreSQL",
      },
    ],
    liveUrl: issaProject?.liveUrl,
  },
  primaryProof: {
    caption:
      "One system presented through two purpose-built surfaces: Teacher CMS and Parent App.",
    media: issaMedia.primary,
  },
  statement: {
    number: "01",
    label: "Core record",
    title: "One learning record. Two perspectives.",
    description:
      "ISSA connects the operational work of teachers with the way parents understand a child’s development. Teachers create structured records through an institutional workspace. Parents receive the same information through a warmer, more narrative experience.",
  },
  problem: {
    number: "02",
    label: "Problem",
    title: "Learning data often exists without a coherent story.",
    description:
      "Attendance, scores, feedback, evidence, activities, and schedules are commonly separated across different records and conversations. ISSA was designed to keep those signals connected while presenting them differently to the people who use them.",
  },
  teacher: {
    number: "03",
    label: "Teacher operations",
    title: "An institutional ledger for daily academic work.",
    description:
      "The Teacher CMS gives educators a structured workspace for student records, attendance, scores, feedback, journals, evidence, schedules, and follow-up. Its dense visual language is deliberate: it prioritizes scanning, recording, and operational clarity.",
    media: issaMedia.teacher,
    proofs: [
      "Student records and class dashboard",
      "Attendance, scores, and academic follow-up",
      "Search and command palette for teacher workflows",
    ],
  },
  parent: {
    number: "04",
    label: "Parent communication",
    title: "The same record, translated into a human experience.",
    description:
      "The Parent App turns structured school records into readable summaries and narratives. Attendance, academic progress, teacher feedback, activities, evidence, and schedules remain connected without making the interface feel like an administrative dashboard.",
    media: issaMedia.parent,
    proofs: [
      "Student identity and learning summary",
      "Attendance and academic progress",
      "Teacher feedback, activities, and weekly schedule",
    ],
  },
  architecture: {
    number: "05",
    label: "System architecture",
    title: "Built around the record, not the dashboard.",
    description:
      "The product is organized around shared learning data first, then presented through the interface each role actually needs.",
    stages: [
      {
        title: "Teacher CMS",
        text: "Teachers create and maintain structured learning records.",
      },
      {
        title: "Shared backend",
        text:
          "Authentication, academic data, evidence, attendance, and progress are managed through one production backend and PostgreSQL database.",
      },
      {
        title: "Parent App",
        text: "Parents receive a role-specific view of the same underlying record.",
      },
    ],
  },
  designSystem: {
    number: "06",
    label: "Design system",
    title: "Shared product. Deliberately different interfaces.",
    description:
      "Shared data does not require shared visual treatment. Each surface uses Plus Jakarta Sans inside the product, but the Parent App stays warm, narrative, and restrained-brutalist while the CMS uses the structured Institutional Ledger system.",
    comparisons: [
      {
        label: "Parent App",
        detail:
          "Warm, readable, narrative, and shaped around how parents understand the child’s day-to-day development.",
      },
      {
        label: "Teacher CMS",
        detail:
          "Dense, institutional, and shaped around scanning, recording, searching, and maintaining academic records.",
      },
    ],
  },
  production: {
    number: "07",
    label: "Production",
    title: "A working system, not a static interface.",
    description:
      "The production layer covers the actual system behind the surfaces: database, sessions, public demo protection, deployment, and test coverage.",
    media: issaMedia.demoEntry,
    rows: [
      {
        label: "Data",
        detail: "Real PostgreSQL database on Neon with shared student learning records.",
      },
      {
        label: "Applications",
        detail: "Separate Parent and Teacher applications connected to a production API.",
      },
      {
        label: "Access",
        detail:
          "Role-specific sessions with read-only public demo mode for portfolio review.",
      },
      {
        label: "Delivery",
        detail:
          "Custom domains, responsive interfaces, automated frontend and backend test suites, Vercel, Render, and Neon deployment.",
      },
    ],
  },
  result: {
    number: "08",
    label: "Outcome",
    title: "A full-stack product shaped from both sides of the record.",
    description:
      "ISSA demonstrates product strategy, role-based UX, visual-system design, frontend engineering, backend integration, database architecture, testing, and production deployment within one coherent system.",
    outcomes: [
      "Teacher operations surface",
      "Parent-facing learning narrative",
      "Shared production record system",
    ],
    note:
      "The live entry point opens the Parent experience. The Teacher CMS is accessible from inside the product.",
  },
};

export const metadata = createPageMetadata({
  title: caseStudy.title,
  description:
    "ISSA is a full-stack student learning-record system connecting teacher documentation, attendance, academic progress, feedback, evidence, and parent-facing narratives.",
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
          light ? "text-[#e0c35e]" : "text-[#1d6470]"
        }`}
      >
        {number}
      </p>
      <p
        className={`mt-0 text-[11px] font-bold uppercase leading-none tracking-[0.2em] lg:mt-5 ${
          light ? "text-[#eef6ef]/60" : "text-[#6d6558]"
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
          <dt className="text-[11px] font-bold uppercase leading-5 tracking-[0.16em] text-[#1d6470]">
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

function IssaMedia({
  media,
  className = "",
  imageClassName = "",
  imageFit = "object-cover",
}) {
  if (!media) return null;

  return (
    <figure
      className={`relative overflow-hidden border border-[#171614]/[0.055] bg-[#e7f0eb] ${className}`}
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

function ProofText({ item }) {
  return (
    <div>
      <p className="text-sm font-semibold tabular-nums text-[#1d6470]">
        {item.number}
      </p>
      <p className="mt-5 text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#6d6558]">
        {item.label}
      </p>
      <h3 className="mt-4 max-w-[700px] text-pretty text-[clamp(1.9rem,8vw,2.5rem)] font-semibold leading-[0.96] tracking-[-0.052em] sm:mt-5 sm:text-[clamp(1.85rem,3vw,3.35rem)] sm:leading-[0.94] sm:tracking-[-0.058em]">
        {item.title}
      </h3>
      <p className="mt-4 max-w-[540px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-5 sm:text-base sm:text-[#625d55]">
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
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1d6470]">
              {caseStudy.hero.eyebrow}
            </p>
            <h1
              aria-label={caseStudy.hero.titleLines.join(" ")}
              className="mt-6 max-w-[960px] text-[clamp(5rem,22vw,7rem)] font-semibold uppercase leading-[0.78] tracking-[-0.095em] sm:text-[clamp(7rem,16vw,15rem)] sm:leading-[0.74] sm:tracking-[-0.105em]"
            >
              {caseStudy.hero.titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-5 text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#6d6558]">
              {caseStudy.hero.label}
            </p>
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
                className="mt-6 inline-flex border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold tracking-[-0.01em] text-[#171614] transition hover:border-[#171614]/[0.12] hover:text-[#1d6470] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6470]"
              >
                Open live system ↗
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
        <IssaMedia
          media={caseStudy.primaryProof.media}
          className="aspect-[16/9] min-h-[260px] shadow-[0_24px_90px_rgba(23,22,20,0.09)] sm:min-h-[420px]"
          imageFit="object-cover"
          imageClassName="object-center"
        />

        <p className="mt-4 max-w-[560px] text-sm leading-6 text-[#6d6558] sm:ml-auto sm:text-right">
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
            <h2 className="max-w-[980px] text-pretty text-[clamp(2.7rem,10vw,4rem)] font-semibold leading-[0.86] tracking-[-0.075em] sm:text-[clamp(3.2rem,6vw,6.8rem)] sm:leading-[0.82] sm:tracking-[-0.085em]">
              {caseStudy.statement.title}
            </h2>
            <p className="mt-7 max-w-[820px] text-[1.1rem] leading-7 tracking-[-0.02em] text-[#4f4a43] sm:text-[clamp(1.05rem,1.4vw,1.22rem)] sm:leading-8">
              {caseStudy.statement.description}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className="border-y border-[#171614]/[0.05] py-12 sm:py-[clamp(56px,7vw,104px)]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          <SectionKicker
            number={caseStudy.problem.number}
            label={caseStudy.problem.label}
          />

          <div>
            <p className="max-w-[900px] text-pretty text-[1.65rem] font-medium leading-[1.2] tracking-[-0.045em] sm:text-[clamp(1.65rem,3vw,3rem)] sm:leading-[1.08] sm:tracking-[-0.055em]">
              {caseStudy.problem.title}
            </p>
            <p className="mt-5 max-w-[760px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-6 sm:text-base sm:text-[#625d55]">
              {caseStudy.problem.description}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function SurfaceProofSection({ item, reverse = false }) {
  return (
    <section className="py-12 sm:py-[clamp(56px,7vw,104px)]">
      <Container>
        <article
          className={`grid gap-8 lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] lg:items-center lg:gap-14 ${
            reverse
              ? "lg:grid-cols-[minmax(0,0.56fr)_minmax(0,0.44fr)]"
              : ""
          }`}
        >
          <div className={reverse ? "lg:order-2 lg:pl-8" : ""}>
            <ProofText item={item} />

            <ul className="mt-7 grid gap-3 border-y border-[#171614]/[0.08] py-5 text-sm font-medium leading-6 text-[#4f4a43]">
              {item.proofs.map((proof) => (
                <li key={proof}>{proof}</li>
              ))}
            </ul>
          </div>

          <IssaMedia
            media={item.media}
            className={`aspect-[4/3] ${reverse ? "lg:order-1" : ""}`}
            imageFit="object-cover"
            imageClassName="object-left-top"
          />
        </article>
      </Container>
    </section>
  );
}

function ArchitectureSection() {
  return (
    <section className="bg-[#153746] py-12 text-[#eef6ef] sm:py-[clamp(56px,8vw,104px)]">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          <SectionKicker
            number={caseStudy.architecture.number}
            label={caseStudy.architecture.label}
            light
          />

          <div>
            <p className="max-w-[900px] text-pretty text-[clamp(1.8rem,3.5vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.06em] text-[#eef6ef]">
              {caseStudy.architecture.title}
            </p>
            <p className="mt-5 max-w-[720px] text-[1.04rem] leading-7 text-[#d8e3dc] sm:text-base">
              {caseStudy.architecture.description}
            </p>

            <ol className="relative mt-9 border-y border-[#eef6ef]/[0.1] py-2 sm:py-6 lg:grid lg:grid-cols-3">
              {caseStudy.architecture.stages.map((stage, index) => (
                <li
                  key={stage.title}
                  className="relative border-b border-[#eef6ef]/[0.08] py-5 last:border-b-0 lg:min-h-56 lg:border-b-0 lg:border-r lg:px-6 lg:py-0 lg:last:border-r-0"
                >
                  <p className="text-sm font-semibold tabular-nums text-[#e0c35e]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-5 text-[clamp(1.45rem,6vw,2.1rem)] font-semibold leading-[0.96] tracking-[-0.055em]">
                    {stage.title}
                  </h3>
                  <p className="mt-4 max-w-[23rem] text-[15px] leading-7 text-[#cbd8d1]">
                    {stage.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}

function DesignSystemSection() {
  return (
    <section className="py-12 sm:py-[clamp(56px,7vw,104px)]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          <SectionKicker
            number={caseStudy.designSystem.number}
            label={caseStudy.designSystem.label}
          />

          <div>
            <p className="max-w-[920px] text-pretty text-[1.65rem] font-medium leading-[1.2] tracking-[-0.045em] sm:text-[clamp(1.65rem,3vw,3rem)] sm:leading-[1.08] sm:tracking-[-0.055em]">
              {caseStudy.designSystem.title}
            </p>
            <p className="mt-5 max-w-[780px] text-[1.04rem] leading-7 text-[#4f4a43] sm:text-base sm:text-[#625d55]">
              {caseStudy.designSystem.description}
            </p>

            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              {caseStudy.designSystem.comparisons.map((item) => (
                <article
                  key={item.label}
                  className="border-t border-[#171614]/[0.08] pt-5"
                >
                  <h3 className="text-[clamp(1.35rem,5vw,1.9rem)] font-semibold leading-none tracking-[-0.045em] text-[#171614]">
                    {item.label}
                  </h3>
                  <p className="mt-4 max-w-[470px] text-[15px] leading-7 text-[#625d55]">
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
            <p className="mt-5 max-w-[740px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-6 sm:text-base sm:text-[#625d55]">
              {caseStudy.production.description}
            </p>

            <div className="mt-9 grid gap-8 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.52fr)] lg:items-start">
              <IssaMedia
                media={caseStudy.production.media}
                className="aspect-[4/3]"
                imageFit="object-cover"
                imageClassName="object-center"
              />

              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-1">
                {caseStudy.production.rows.map((item, index) => (
                  <article
                    key={item.label}
                    className="border-t border-[#171614]/[0.08] pt-5"
                  >
                    <div className="flex items-baseline gap-4">
                      <p className="text-sm font-semibold tabular-nums text-[#1d6470]">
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
            <p className="mt-5 max-w-[780px] text-[1.04rem] leading-7 text-[#4f4a43] sm:text-base sm:text-[#625d55]">
              {caseStudy.result.description}
            </p>

            <ul className="mt-7 grid max-w-[900px] gap-3 border-y border-[#171614]/[0.08] py-5 text-sm font-medium leading-6 text-[#4f4a43] sm:grid-cols-3">
              {caseStudy.result.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>

            <p className="mt-7 max-w-[620px] text-sm leading-6 text-[#6d6558]">
              {caseStudy.result.note}
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
              {caseStudy.hero.liveUrl ? (
                <a
                  href={caseStudy.hero.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold transition hover:border-[#171614]/[0.12] hover:text-[#1d6470] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6470]"
                >
                  Open the live system ↗
                </a>
              ) : null}

              <TransitionLink
                href="/work"
                className="inline-flex w-fit border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold transition hover:border-[#171614]/[0.12] hover:text-[#1d6470] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6470]"
              >
                Return to work archive ↗
              </TransitionLink>

              <TransitionLink
                href="/work/alraimi"
                className="inline-flex w-fit border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold transition hover:border-[#171614]/[0.12] hover:text-[#1d6470] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6470]"
              >
                Next case: Alraimi →
              </TransitionLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function IssaCaseStudyPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen overflow-hidden bg-[#f4efe5] text-[#171614]"
    >
      <SiteHeader active="work" />
      <HeroSection />
      <PrimaryProofSection />
      <StatementSection />
      <ProblemSection />
      <SurfaceProofSection item={caseStudy.teacher} />
      <SurfaceProofSection item={caseStudy.parent} reverse />
      <ArchitectureSection />
      <DesignSystemSection />
      <ProductionReadinessSection />
      <ResultSection />
      <SiteFooter />
    </main>
  );
}
