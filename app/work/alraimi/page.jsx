import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import { projectImages, projects } from "@/lib/projects";
import { createPageMetadata } from "@/lib/site";

const alraimiProject = projects.find((project) => project.slug === "alraimi");

const caseStudyMedia = {
  logoPlate: {
    id: "alraimi-logo-plate",
    type: "solid",
    className:
      "bg-[linear-gradient(135deg,#d9c3a2_0%,#c9ad82_48%,#eee1cd_100%)]",
    logo: {
      src: "https://www.alraimigroup.com/images/alraimi-logo-black-1.png",
      alt: "Alraimi Group logo.",
      className: "w-[clamp(7.5rem,15vw,13.5rem)]",
    },
  },
  website: {
    id: "website-presence",
    type: "image",
    src: projectImages.alraimi,
    alt: "Alraimi website presence proof image.",
  },
  inquiry: {
    id: "inquiry-flow",
    type: "image",
    src: "https://res.cloudinary.com/dombq6plz/image/upload/v1782921524/ChatGPT_Image_Jul_1_2026_10_56_43_PM_nw9q4w.png",
    alt: "Alraimi inquiry flow proof image.",
  },
  handoff: {
    id: "delivery-handoff",
    type: "image",
    src: "https://res.cloudinary.com/dombq6plz/image/upload/v1782921524/ChatGPT_Image_Jul_1_2026_10_56_38_PM_wlbxpe.png",
    alt: "Alraimi delivery handoff proof image.",
  },
};

const caseStudy = {
  slug: "alraimi",
  title: "Alraimi Group",
  hero: {
    eyebrow: "B2B Manufacturing Website",
    titleLines: ["Alraimi", "Group."],
    summary:
      "A company profile and inquiry website for a manufacturing partner, built to explain services, qualify production requests, and prepare structured business follow-up.",
    meta: [
      {
        label: "Year",
        value: "2026",
      },
      {
        label: "Role",
        value: "Frontend / Inquiry / Production",
      },
      {
        label: "Stack",
        value: "Next.js / React / Cloudinary / Resend",
      },
    ],
    liveUrl: alraimiProject?.liveUrl,
  },
  primaryProof: {
    caption:
      "Public website surface for service presentation and inquiry entry.",
    media: caseStudyMedia.website,
  },
  statement: {
    number: "01",
    label: "Project role",
    title: "Structured inquiry, not just a company profile.",
    description:
      "Alraimi needed a website that could explain fashion, packaging, quality-control, and shipping services while turning serious visitors into clearer production inquiries.",
    note:
      "A B2B marketing site with inquiry handling — not a marketplace, CRM, or factory platform.",
    media: caseStudyMedia.logoPlate,
  },
  proof: {
    number: "02",
    label: "Proof montage",
    title: "From service context to business follow-up.",
    description:
      "The case needed to show how a business website moves from presentation into structured inquiry and production handoff.",
    items: [
      {
        id: "service-structure",
        number: "01",
        label: "Service structure",
        title: "Service context before the inquiry path.",
        description:
          "The service structure gives visitors enough context before they reach the form, so the inquiry starts with clearer intent.",
        caption: "Service layer: context before inquiry.",
        media: caseStudyMedia.website,
      },
      {
        id: "inquiry-flow",
        number: "02",
        label: "Inquiry flow",
        title: "A clearer path from interest to production brief.",
        description:
          "The inquiry experience collects useful business context instead of reducing every lead into a generic contact message.",
        caption: "Flow layer: interest becomes a usable production brief.",
        media: caseStudyMedia.inquiry,
      },
      {
        id: "delivery-handoff",
        number: "03",
        label: "Delivery handoff",
        title: "Submission details prepared for business follow-up.",
        description:
          "The production side of the flow handles submitted context, optional files, validation, and email delivery.",
        caption: "Handoff layer: submission context prepared for follow-up.",
        media: caseStudyMedia.handoff,
      },
    ],
  },
  flow: {
    number: "03",
    label: "Operating flow",
    title: "Inquiry operating flow.",
    description:
      "The website turns service interest into a usable production handoff instead of an unstructured contact message.",
    steps: [
      {
        number: "01",
        label: "Visitor",
        note: "Finds the manufacturing context",
      },
      {
        number: "02",
        label: "Service",
        note: "Reads service fit",
      },
      {
        number: "03",
        label: "Inquiry",
        note: "Sends structured requirements",
      },
      {
        number: "04",
        label: "Upload",
        note: "Adds file/context if needed",
      },
      {
        number: "05",
        label: "Email",
        note: "Details reach the business inbox",
      },
      {
        number: "06",
        label: "Follow-up",
        note: "Team follows up with better context",
      },
    ],
  },
  production: {
    number: "04",
    label: "Production readiness",
    title: "What made it production-ready.",
    description:
      "The production layer stayed practical: interface, inquiry, file handoff, and launch basics.",
    rows: [
      {
        label: "Interface",
        detail:
          "Frontend structure, responsive layout, and production website UI.",
      },
      {
        label: "Inquiry",
        detail:
          "Validated multi-step form with loading, error, autosave, and confirmation states.",
      },
      {
        label: "Files + Delivery",
        detail:
          "Cloudinary upload and Resend email handoff for submitted production context.",
      },
      {
        label: "Launch",
        detail:
          "SEO, metadata, sitemap, robots, analytics, deployment, and support.",
      },
    ],
    note:
      "The backend stays intentionally lightweight: inquiry handling, attachment validation, and email delivery.",
  },
  result: {
    number: "05",
    label: "Record",
    title:
      "A B2B website that turns manufacturing interest into structured inquiry.",
    description:
      "The project proves functional business web execution: service clarity, structured inquiry, file-supported context, email delivery, and launch readiness.",
    outcomes: [
      "Clearer manufacturing inquiry path",
      "File-supported request context",
      "Email-ready business follow-up",
    ],
  },
};

export const metadata = createPageMetadata({
  title: caseStudy.title,
  description:
    "B2B manufacturing website case focused on inquiry flow, email delivery, SEO readiness, and launch support.",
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
          light ? "text-[#c7a66a]" : "text-[#8a6f3e]"
        }`}
      >
        {number}
      </p>
      <p
        className={`mt-0 text-[11px] font-bold uppercase leading-none tracking-[0.2em] lg:mt-5 ${
          light ? "text-[#f4efe5]/55" : "text-[#6d6558]"
        }`}
      >
        {label}
      </p>
    </div>
  );
}

function CaseStudyMedia({
  media,
  className = "",
  imageClassName = "",
  imageFit = "object-cover",
}) {
  if (!media) {
    return null;
  }

  if (media.type === "solid") {
    return (
      <div className={`relative overflow-hidden ${media.className} ${className}`}>
        {media.logo ? (
          <div className="flex h-full w-full items-center justify-center p-[clamp(2rem,6vw,5rem)]">
            <img
              src={media.logo.src}
              alt={media.logo.alt}
              loading="lazy"
              decoding="async"
              className={`block h-auto max-w-[72%] ${media.logo.className}`}
            />
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <figure
      className={`relative overflow-hidden border border-[#171614]/[0.06] bg-[#d2bea0] ${className}`}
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

function MetaList({ items }) {
  return (
    <dl className="grid gap-4 border-t border-[#171614]/[0.08] pt-5 sm:grid-cols-2 lg:grid-cols-1">
      {items.map((item) => (
        <div
          key={item.label}
          className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-[#171614]/[0.06] pb-4 last:border-b-0"
        >
          <dt className="text-[11px] font-bold uppercase leading-5 tracking-[0.16em] text-[#7a7165]">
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

function ProofText({ item }) {
  return (
    <div>
      <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
        {item.number}
      </p>
      <p className="mt-5 text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#6d6558]">
        {item.label}
      </p>
      <h3 className="mt-4 max-w-[640px] text-pretty text-[clamp(1.9rem,8vw,2.5rem)] font-semibold leading-[0.96] tracking-[-0.052em] sm:mt-5 sm:text-[clamp(1.9rem,3.35vw,3.6rem)] sm:leading-[0.92] sm:tracking-[-0.06em]">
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
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8a6f3e]">
              {caseStudy.hero.eyebrow}
            </p>
            <h1
              aria-label={caseStudy.hero.titleLines.join(" ")}
              className="mt-6 max-w-[1050px] text-[clamp(3.85rem,18vw,5rem)] font-semibold uppercase leading-[0.8] tracking-[-0.085em] sm:text-[clamp(4.3rem,11vw,10.5rem)] sm:leading-[0.78] sm:tracking-[-0.09em]"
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
                className="mt-6 inline-flex border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold tracking-[-0.01em] text-[#171614] transition hover:border-[#171614]/[0.12] hover:text-[#5b4a2f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e]"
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
        <CaseStudyMedia
          media={caseStudy.primaryProof.media}
          className="aspect-[16/10] min-h-[260px] bg-[#dfcfb7] shadow-[0_24px_90px_rgba(23,22,20,0.10)] sm:min-h-[420px]"
          imageFit="object-contain"
          imageClassName="object-top"
        />

        <p className="mt-4 max-w-[420px] text-sm leading-6 text-[#6d6558] sm:ml-auto sm:text-right">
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

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end lg:gap-14">
            <div>
              <h2 className="max-w-[900px] text-pretty text-[clamp(2.7rem,10vw,4rem)] font-semibold leading-[0.86] tracking-[-0.075em] sm:text-[clamp(3.2rem,6vw,6.8rem)] sm:leading-[0.82] sm:tracking-[-0.085em]">
                {caseStudy.statement.title}
              </h2>
              <p className="mt-7 max-w-[760px] text-[1.1rem] leading-7 tracking-[-0.02em] text-[#4f4a43] sm:text-[clamp(1.05rem,1.4vw,1.22rem)] sm:leading-8">
                {caseStudy.statement.description}
              </p>
              <p className="mt-5 max-w-[720px] text-[1.02rem] leading-7 text-[#625d55] sm:text-base">
                {caseStudy.statement.note}
              </p>
            </div>

            <CaseStudyMedia
              media={caseStudy.statement.media}
              className="aspect-[4/3] min-h-[210px] lg:max-h-[330px]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

function ProofMontageSection() {
  const [serviceStructure, inquiry, handoff] = caseStudy.proof.items;

  return (
    <section className="pb-12 pt-8 sm:pb-[clamp(56px,7vw,104px)] sm:pt-[clamp(32px,4vw,56px)]">
      <Container>
        <div className="grid gap-8 pb-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          <SectionKicker
            number={caseStudy.proof.number}
            label={caseStudy.proof.label}
          />

          <div>
            <h2 className="max-w-[820px] text-pretty text-[clamp(2.1rem,4vw,4.4rem)] font-semibold leading-[0.92] tracking-[-0.065em]">
              {caseStudy.proof.title}
            </h2>
            <p className="mt-4 max-w-[680px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-5 sm:text-base sm:text-[#625d55]">
              {caseStudy.proof.description}
            </p>
          </div>
        </div>

        <article className="grid gap-8 py-10 sm:py-[clamp(2.75rem,5vw,5rem)] lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-center lg:gap-14">
          <ProofText item={serviceStructure} />

          <div className="lg:justify-self-end">
            <CaseStudyMedia
              media={serviceStructure.media}
              className="aspect-[5/4] lg:max-w-[580px]"
              imageFit="object-cover"
              imageClassName="origin-top-left scale-[1.08] object-left-top"
            />
            <p className="mt-4 max-w-[520px] text-sm leading-6 text-[#6d6558]">
              {serviceStructure.caption}
            </p>
          </div>
        </article>

        <article className="py-12 sm:py-[clamp(4rem,7vw,7rem)]">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,0.5fr)] lg:items-end lg:gap-14">
            <ProofText item={inquiry} />
            <p className="max-w-[460px] text-sm leading-6 text-[#6d6558] lg:justify-self-end lg:text-right">
              {inquiry.caption}
            </p>
          </div>

          <CaseStudyMedia
            media={inquiry.media}
            className="mt-6 aspect-[16/10] bg-[#e7dac7] shadow-[0_24px_90px_rgba(23,22,20,0.09)] sm:mt-8"
            imageFit="object-cover"
            imageClassName="object-top"
          />
        </article>

        <article className="grid gap-8 py-10 sm:py-[clamp(2.75rem,5vw,5rem)] lg:grid-cols-[minmax(0,0.56fr)_minmax(0,0.44fr)] lg:items-center lg:gap-14">
          <div>
            <CaseStudyMedia
              media={handoff.media}
              className="aspect-[4/3]"
              imageFit="object-cover"
              imageClassName="object-top"
            />
            <p className="mt-4 max-w-[520px] text-sm leading-6 text-[#6d6558]">
              {handoff.caption}
            </p>
          </div>

          <div className="lg:pl-8">
            <ProofText item={handoff} />
          </div>
        </article>
      </Container>
    </section>
  );
}

function FlowSection() {
  return (
    <section className="bg-[#171614] py-12 text-[#f4efe5] sm:py-[clamp(56px,7vw,92px)]">
      <Container>
        <div className="flex flex-col gap-5 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold tabular-nums text-[#c7a66a]">
              {caseStudy.flow.number}
            </p>
            <h2 className="mt-4 text-[clamp(2.15rem,10vw,3rem)] font-semibold leading-[0.94] tracking-[-0.06em] sm:mt-5 sm:text-[clamp(2.2rem,5vw,4.75rem)] sm:leading-[0.9] sm:tracking-[-0.065em]">
              {caseStudy.flow.title}
            </h2>
          </div>
          <p className="max-w-[470px] text-[1.04rem] leading-7 text-[#d4cec2] sm:text-right sm:text-base">
            {caseStudy.flow.description}
          </p>
        </div>

        <ol className="relative mt-7 border-y border-[#f4efe5]/[0.08] py-2 sm:mt-10 sm:py-6 lg:grid lg:grid-cols-6 lg:gap-0">
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-[2.6rem] hidden h-px bg-[#c7a66a]/[0.18] lg:block"
          />

          {caseStudy.flow.steps.map((step, index) => (
            <li
              key={step.number}
              className="relative border-b border-[#f4efe5]/[0.07] py-5 last:border-b-0 sm:py-6 lg:min-h-44 lg:border-b-0 lg:px-5 lg:py-0"
            >
              <p className="relative z-10 inline-flex bg-[#171614] pr-3 text-sm font-semibold tabular-nums text-[#c7a66a] lg:pr-4">
                {step.number}
              </p>

              <p className="mt-5 text-[clamp(1.45rem,7vw,2rem)] font-semibold leading-[1] tracking-[-0.045em] lg:mt-12 lg:text-[clamp(1.3rem,2vw,2.05rem)] lg:leading-[0.96] lg:tracking-[-0.048em]">
                {step.label}
              </p>

              <p className="mt-3 max-w-none text-[15px] leading-6 text-[#c5beb2] lg:mt-4 lg:max-w-[15rem] lg:text-sm lg:text-[#aaa397]">
                {step.note}
              </p>

              {index < caseStudy.flow.steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute right-5 top-[2.1rem] hidden text-sm text-[#c7a66a]/70 lg:block"
                >
                  →
                </span>
              ) : null}
            </li>
          ))}
        </ol>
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
            <p className="max-w-[900px] text-pretty text-[1.55rem] font-medium leading-[1.24] tracking-[-0.04em] sm:text-[clamp(1.45rem,2.7vw,2.6rem)] sm:leading-[1.2] sm:tracking-[-0.042em]">
              {caseStudy.production.title}
            </p>
            <p className="mt-5 max-w-[740px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-6 sm:text-base sm:text-[#625d55]">
              {caseStudy.production.description}
            </p>

            <div className="mt-10 grid gap-7 sm:grid-cols-2">
              {caseStudy.production.rows.map((item, index) => (
                <article
                  key={item.label}
                  className="border-t border-[#171614]/[0.08] pt-5"
                >
                  <div className="flex items-baseline gap-4">
                    <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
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

            <p className="mt-8 max-w-[680px] text-[15px] leading-6 text-[#5d554a] sm:text-sm sm:text-[#6d6558]">
              {caseStudy.production.note}
            </p>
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
                className="inline-flex w-fit border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold transition hover:border-[#171614]/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e]"
              >
                Return to work archive ↗
              </TransitionLink>

              <TransitionLink
                href="/work/serenity"
                className="inline-flex w-fit border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold transition hover:border-[#171614]/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e]"
              >
                Next case: Serenity →
              </TransitionLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function AlraimiCaseStudyPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen overflow-hidden bg-[#f4efe5] text-[#171614]"
    >
      <SiteHeader active="work" />
      <HeroSection />
      <PrimaryProofSection />
      <StatementSection />
      <ProofMontageSection />
      <FlowSection />
      <ProductionReadinessSection />
      <ResultSection />
      <SiteFooter />
    </main>
  );
}
