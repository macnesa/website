import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import { projectImages, projects } from "@/lib/projects";
import { siteIdentity } from "@/lib/site";

const alraimiProject = projects.find((project) => project.slug === "alraimi");

const caseStudyMedia = {
  sequence: [
    {
      id: "hero-solid",
      type: "solid",
      className: "bg-[linear-gradient(135deg,#d9c3a2_0%,#c9ad82_48%,#eee1cd_100%)]",
      logo: {
        src: "https://www.alraimigroup.com/images/alraimi-logo-black-1.png",
        alt: "Alraimi Group logo.",
        className: "w-[clamp(7.5rem,15vw,13.5rem)]",
      },
    },
    {
      id: "website-presence",
      type: "image",
      src: projectImages.alraimi,
      alt: "Alraimi website presence proof image.",
    },
    {
      id: "inquiry-flow",
      type: "image",
      src: "https://res.cloudinary.com/dombq6plz/image/upload/v1782921524/ChatGPT_Image_Jul_1_2026_10_56_43_PM_nw9q4w.png",
      alt: "Alraimi inquiry flow proof image.",
    },
    {
      id: "delivery-handoff",
      type: "image",
      src: "https://res.cloudinary.com/dombq6plz/image/upload/v1782921524/ChatGPT_Image_Jul_1_2026_10_56_38_PM_wlbxpe.png",
      alt: "Alraimi delivery handoff proof image.",
    },
  ],
};

const caseStudy = {
  slug: "alraimi",
  title: "Alraimi Group",
  hero: {
    eyebrow: "B2B Lead Generation Website",
    titleLines: ["Alraimi", "Group."],
    summary:
      "A company profile and sales qualification website for an international manufacturing partner. It explains production services and guides potential clients into a structured inquiry.",
    stack: "Next.js / React / Cloudinary / Resend",
    media: caseStudyMedia.sequence[0],
    liveUrl: alraimiProject?.liveUrl,
  },
  role: {
    number: "01",
    label: "Project role",
    title:
      "Alraimi needed a company profile that could explain its fashion, packaging, quality-control, and shipping services while qualifying serious manufacturing inquiries.",
    description:
      "The result is a B2B marketing and sales qualification website, not a marketplace, ecommerce store, CRM, database-backed platform, or factory management system.",
  },
  proof: {
    label: "Proof layer",
    title: "What the site needed to carry.",
    description:
      "A few production surfaces that show how the website moves from presentation into inquiry and follow-up.",
    items: [
      {
        id: "primary-surface",
        role: "Primary surface",
        number: "01",
        label: "Website presence",
        title: "A public-facing surface for manufacturing inquiries.",
        description:
          "Shows how the business, service range, and inquiry path are introduced before the visitor reaches the form.",
        caption: "Proof of presentation: service context before inquiry.",
        media: caseStudyMedia.sequence[1],
      },
      {
        id: "core-flow",
        role: "Core flow",
        number: "02",
        label: "Inquiry flow",
        title: "A clearer path from interest to production brief.",
        description:
          "Shows how visitors move from general interest into a structured inquiry with useful business context.",
        caption: "Proof of flow: interest becomes a usable production brief.",
        media: caseStudyMedia.sequence[2],
      },
      {
        id: "production-proof",
        role: "Production proof",
        number: "03",
        label: "Delivery handoff",
        title: "Submission details prepared for business follow-up.",
        description:
          "Shows the production side of the flow: uploaded context, structured details, and email-ready handoff.",
        caption: "Proof of handoff: submission context prepared for follow-up.",
        media: caseStudyMedia.sequence[3],
      },
    ],
  },
  flow: {
    number: "02",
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
  handled: {
    number: "03",
    label: "What I handled",
    items: [
      "Frontend implementation",
      "Service pages",
      "Multi-step inquiry form",
      "File upload handling",
      "Inquiry email delivery",
      "SEO structure",
      "Analytics setup",
      "Production support",
    ],
  },
  notes: {
    number: "04",
    label: "Technical notes",
    items: [
      {
        label: "Frontend",
        detail:
          "Next.js App Router, React, Tailwind CSS, GSAP, and Framer Motion.",
      },
      {
        label: "Inquiry",
        detail:
          "A validated four-step form with loading, error, autosave, and confirmation states.",
      },
      {
        label: "Files",
        detail:
          "Up to five JPG, PNG, WebP, or PDF attachments are validated and uploaded to Cloudinary.",
      },
      {
        label: "Delivery",
        detail:
          "The API cleans FormData, applies basic rate limiting, and sends a structured email through Resend.",
      },
      {
        label: "Production",
        detail:
          "Metadata, structured data, sitemap, robots, Google Analytics, and Vercel Analytics.",
      },
    ],
    note:
      "The backend is intentionally lightweight: structured inquiry, attachment handling, validation, and email delivery without a database or CRM claim.",
  },
  result: {
    label: "Result",
    title:
      "The result is a production-facing marketing website with a lightweight backend for structured B2B inquiries.",
    description:
      "It moves qualified leads from service interest to a clear production brief without pretending to be a full production management platform.",
    outcomes: [
      "Clearer manufacturing inquiry path",
      "File-supported request context",
      "Email-ready business follow-up",
    ],
  },
};

export const metadata = {
  title: `${caseStudy.title} Case Study — ${siteIdentity.name}`,
  description:
    "A B2B lead-generation website that turns manufacturing service interest into structured production inquiries.",
};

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

function ProofBlock({ proof, index }) {
  const isAnchor = index === 0;
  const isReversed = index === 2;

  if (isAnchor) {
    return (
      <article className="py-11 sm:py-[clamp(3rem,6vw,5.5rem)]">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.46fr)_minmax(0,0.54fr)] lg:items-end lg:gap-14">
          <ProofText proof={proof} />

          <p className="max-w-[460px] text-sm leading-6 text-[#6d6558] lg:justify-self-end lg:text-right">
            {proof.caption}
          </p>
        </div>

        <ProofImage proof={proof} className="mt-6 aspect-[4/3] sm:mt-8" />
      </article>
    );
  }

  return (
    <article className="grid gap-6 py-10 sm:gap-8 sm:py-[clamp(2.75rem,5vw,5rem)] lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] lg:items-center lg:gap-14">
      <div className={isReversed ? "lg:order-2 lg:pl-8" : ""}>
        <ProofText proof={proof} />
      </div>

      <div className={isReversed ? "lg:order-1" : ""}>
        <ProofImage proof={proof} className="aspect-[4/3]" />
        <p className="mt-4 max-w-[520px] text-sm leading-6 text-[#6d6558]">
          {proof.caption}
        </p>
      </div>
    </article>
  );
}

function ProofText({ proof }) {
  return (
    <div>
      <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
        {proof.number}
      </p>
      <p className="mt-5 text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#6d6558]">
        {proof.label}
      </p>
      <h3 className="mt-4 max-w-[620px] text-pretty text-[clamp(1.85rem,8vw,2.35rem)] font-semibold leading-[0.98] tracking-[-0.052em] sm:mt-5 sm:text-[clamp(1.7rem,3vw,3.35rem)] sm:leading-[0.96] sm:tracking-[-0.055em]">
        {proof.title}
      </h3>
      <p className="mt-4 max-w-[520px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-5 sm:text-base sm:text-[#625d55]">
        {proof.description}
      </p>
    </div>
  );
}

function CaseStudyMedia({ media, className, imageClassName = "" }) {
  if (media.type === "solid") {
    return (
      <div className={`${className} ${media.className}`}>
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
    <div
      className={`relative overflow-hidden border border-[#171614]/[0.06] bg-[#d2bea0] ${className}`}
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

function ProofImage({ proof, className }) {
  return <CaseStudyMedia media={proof.media} className={className} />;
}

export default function AlraimiCaseStudyPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen overflow-hidden bg-[#f4efe5] text-[#171614]"
    >
      <SiteHeader active="work" />

      <section className="relative border-b border-[#171614]/[0.05] py-16 sm:py-[clamp(72px,9vw,124px)]">
        <GridRails />

        <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8a6f3e]">
                {caseStudy.hero.eyebrow}
              </p>
              <h1 className="mt-6 max-w-[1050px] text-[clamp(3.85rem,18vw,5rem)] font-semibold uppercase leading-[0.8] tracking-[-0.085em] sm:text-[clamp(4.3rem,11vw,10.5rem)] sm:leading-[0.78] sm:tracking-[-0.09em]">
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
              <p className="mt-6 text-[11px] font-bold uppercase leading-5 tracking-[0.16em] text-[#6d6558] sm:mt-8">
                {caseStudy.hero.stack}
              </p>
              {caseStudy.hero.liveUrl ? (
                <a
                  href={caseStudy.hero.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold tracking-[-0.01em] text-[#171614] transition hover:border-[#171614]/[0.12] hover:text-[#5b4a2f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e]"
                >
                  Live site ↗
                </a>
              ) : null}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="relative mt-10 min-h-[240px] overflow-hidden border border-[#171614]/[0.08] bg-[#d2bea0] sm:mt-[clamp(3.5rem,6vw,6rem)] sm:min-h-[360px]"
          >
            <CaseStudyMedia
              media={caseStudy.hero.media}
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-[#171614]/[0.05] py-12 sm:py-[clamp(56px,7vw,96px)]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <SectionLabel number={caseStudy.role.number}>
            {caseStudy.role.label}
          </SectionLabel>
          <div>
            <p className="max-w-[900px] text-pretty text-[1.55rem] font-medium leading-[1.24] tracking-[-0.04em] sm:text-[clamp(1.45rem,2.7vw,2.6rem)] sm:leading-[1.2] sm:tracking-[-0.042em]">
              {caseStudy.role.title}
            </p>
            <p className="mt-5 max-w-[760px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-7 sm:text-base sm:text-[#625d55]">
              {caseStudy.role.description}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#171614]/[0.05] py-12 sm:py-[clamp(56px,7vw,96px)]">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="grid gap-8 pb-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8a6f3e]">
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

          {caseStudy.proof.items.map((proof, index) => (
            <ProofBlock key={proof.id} proof={proof} index={index} />
          ))}
        </div>
      </section>

      <section className="border-b border-[#171614]/[0.05] bg-[#171614] py-12 text-[#f4efe5] sm:py-[clamp(56px,8vw,104px)]">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 pb-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold tabular-nums text-[#c7a66a]">
                {caseStudy.flow.number}
              </p>
              <h2 className="mt-4 text-[clamp(2.15rem,10vw,3rem)] font-semibold leading-[0.94] tracking-[-0.06em] sm:mt-5 sm:text-[clamp(2.2rem,5vw,5rem)] sm:leading-[0.9] sm:tracking-[-0.065em]">
                {caseStudy.flow.title}
              </h2>
            </div>
            <p className="max-w-[470px] text-[1.04rem] leading-7 text-[#d4cec2] sm:text-right sm:text-base">
              {caseStudy.flow.description}
            </p>
          </div>

          <ol className="relative mt-7 border-y border-[#f4efe5]/[0.08] py-2 sm:mt-10 sm:py-6 lg:grid lg:grid-cols-6 lg:gap-0 lg:py-8">
            <span
              aria-hidden="true"
              className="absolute left-0 right-0 top-[2.6rem] hidden h-px bg-[#c7a66a]/[0.18] lg:block"
            />
            {caseStudy.flow.steps.map((step, index) => (
              <li
                key={step.number}
                className="relative border-b border-[#f4efe5]/[0.07] py-5 last:border-b-0 sm:py-6 lg:min-h-56 lg:border-b-0 lg:px-5 lg:py-0"
              >
                <p className="relative z-10 inline-flex bg-[#171614] pr-3 text-sm font-semibold tabular-nums text-[#c7a66a] lg:pr-4">
                  {step.number}
                </p>

                <p className="mt-5 text-[clamp(1.45rem,7vw,2rem)] font-semibold leading-[1] tracking-[-0.045em] lg:mt-14 lg:text-[clamp(1.35rem,2.2vw,2.25rem)] lg:leading-[0.96] lg:tracking-[-0.048em]">
                  {step.label}
                </p>

                <p className="mt-3 max-w-none text-[15px] leading-6 text-[#c5beb2] lg:mt-4 lg:max-w-[15rem] lg:text-sm lg:text-[#aaa397]">
                  {step.note}
                </p>

                {index < caseStudy.flow.steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute right-5 top-[2.1rem] hidden text-sm text-[#c7a66a]/70 lg:block"
                  >
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-[#171614]/[0.05] py-12 sm:py-[clamp(56px,7vw,96px)]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <SectionLabel number={caseStudy.handled.number}>
            {caseStudy.handled.label}
          </SectionLabel>
          <div className="grid sm:grid-cols-2">
            {caseStudy.handled.items.map((item, index) => (
              <p
                key={item}
                className="flex min-h-0 items-start gap-4 py-4 pr-5 text-[1.04rem] leading-7 sm:min-h-20 sm:py-5 sm:text-base sm:leading-6 sm:even:pl-5"
              >
                <span className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#171614]/[0.05] py-12 sm:py-[clamp(56px,7vw,96px)]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <SectionLabel number={caseStudy.notes.number}>
            {caseStudy.notes.label}
          </SectionLabel>
          <div>
            {caseStudy.notes.items.map((item, index) => (
              <div
                key={item.label}
                className="grid gap-2 py-5 sm:grid-cols-[64px_160px_1fr] sm:gap-5 sm:py-6"
              >
                <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="text-base font-semibold leading-7">
                  {item.label}
                </h3>
                <p className="max-w-[680px] text-[1.04rem] leading-7 text-[#4f4a43] sm:text-base sm:text-[#625d55]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-[760px] text-[15px] leading-6 text-[#5d554a] sm:mt-6 sm:text-sm sm:text-[#6d6558]">
            {caseStudy.notes.note}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-[clamp(56px,7vw,92px)]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8a6f3e]">
            {caseStudy.result.label}
          </p>
          <div className="pt-6">
            <p className="max-w-[900px] text-pretty text-[1.55rem] font-medium leading-[1.24] tracking-[-0.04em] sm:text-[clamp(1.45rem,2.7vw,2.6rem)] sm:leading-[1.2] sm:tracking-[-0.042em]">
              {caseStudy.result.title}
            </p>
            <p className="mt-4 max-w-[780px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-5 sm:text-base sm:text-[#625d55]">
              {caseStudy.result.description}
            </p>
            {caseStudy.result.outcomes?.length ? (
              <ul className="mt-7 grid max-w-[900px] gap-3 text-sm font-medium leading-6 text-[#4f4a43] sm:grid-cols-3">
                {caseStudy.result.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            ) : null}
            <TransitionLink
              href="/work"
              className="mt-9 inline-flex border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold transition hover:border-[#171614]/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e]"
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
