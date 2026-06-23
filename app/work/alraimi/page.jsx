import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import { siteIdentity } from "@/lib/site";

export const metadata = {
  title: `Alraimi Group Case Study — ${siteIdentity.name}`,
  description:
    "A B2B lead-generation website that turns manufacturing service interest into structured production inquiries.",
};

const leadFlow = [
  { number: "01", label: "Visitor", note: "Production need" },
  { number: "02", label: "Service pages", note: "Capability context" },
  { number: "03", label: "Multi-step inquiry", note: "Structured brief" },
  { number: "04", label: "File upload", note: "References / specs" },
  { number: "05", label: "API validation", note: "Clean input" },
  { number: "06", label: "Cloudinary + Resend", note: "Upload / delivery" },
  { number: "07", label: "Alraimi team", note: "Business follow-up" },
];

const responsibilities = [
  "Frontend implementation",
  "Service pages",
  "Multi-step inquiry form",
  "File upload handling",
  "Inquiry email delivery",
  "SEO structure",
  "Analytics setup",
  "Production support",
];

const technicalNotes = [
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

export default function AlraimiCaseStudyPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen overflow-hidden bg-[#f4efe5] text-[#171614]"
    >
      <SiteHeader active="work" />

      <section className="relative border-b border-[#171614]/10 py-[clamp(72px,9vw,124px)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute left-[7%] top-0 h-full w-px bg-[#171614]/[0.035]" />
          <div className="absolute left-[35%] top-0 h-full w-px bg-[#171614]/[0.022]" />
          <div className="absolute left-[66%] top-0 h-full w-px bg-[#171614]/[0.022]" />
          <div className="absolute right-[7%] top-0 h-full w-px bg-[#171614]/[0.035]" />
        </div>

        <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8a6f3e]">
                B2B Lead Generation Website
              </p>
              <h1 className="mt-6 max-w-[1050px] text-[clamp(4.3rem,11vw,10.5rem)] font-semibold uppercase leading-[0.78] tracking-[-0.09em]">
                Alraimi
                <br />
                Group.
              </h1>
            </div>

            <div className="border-t border-[#171614]/15 pt-5">
              <p className="text-pretty text-[clamp(1.08rem,1.5vw,1.3rem)] leading-[1.55] tracking-[-0.025em] text-[#4f4a43]">
                A company profile and sales qualification website for an
                international manufacturing partner. It explains production
                services and guides potential clients into a structured
                inquiry.
              </p>
              <p className="mt-8 text-[11px] font-bold uppercase leading-5 tracking-[0.16em] text-[#6d6558]">
                Next.js / React / Cloudinary / Resend
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="relative mt-[clamp(3.5rem,6vw,6rem)] min-h-[300px] overflow-hidden border border-[#171614]/15 bg-[#d2bea0] sm:min-h-[360px]"
          >
            <div className="absolute inset-x-0 top-[18%] border-t border-[#171614]/20" />
            <div className="absolute inset-x-0 bottom-[16%] border-t border-[#171614]/20" />
            <div className="absolute bottom-0 left-[24%] top-0 border-l border-[#171614]/20" />
            <div className="absolute bottom-0 right-[20%] top-0 border-l border-[#171614]/20" />

            <div className="absolute left-5 right-5 top-5 flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.18em] opacity-65 sm:left-7 sm:right-7 sm:top-7 sm:text-[10px]">
              <p>Manufacturing inquiry system</p>
              <p>Lead qualification / 01</p>
            </div>

            <div className="absolute bottom-[16%] left-0 right-0 top-[18%] grid grid-cols-[24%_1fr_20%]">
              <div className="flex flex-col justify-center gap-3 px-4 sm:gap-4 sm:px-7">
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] opacity-55">
                  Service
                </p>
                <p className="border-t border-[#171614]/35 pt-3 text-[11px] font-semibold uppercase tracking-[0.12em] sm:text-sm">
                  Fashion
                </p>
                <p className="border-t border-[#171614]/35 pt-3 text-[11px] font-semibold uppercase tracking-[0.12em] sm:text-sm">
                  Packaging
                </p>
              </div>

              <div className="relative flex items-center px-4 sm:px-8">
                <div className="absolute left-0 right-0 top-1/2 border-t border-[#171614]/45" />
                <div className="relative grid w-full grid-cols-3 border border-[#171614]/30 bg-[#d2bea0]">
                  {[
                    ["01", "Requirements"],
                    ["02", "File upload"],
                    ["03", "Review brief"],
                  ].map(([number, label]) => (
                    <div
                      key={number}
                      className="min-w-0 border-r border-[#171614]/25 p-3 last:border-r-0 sm:p-5"
                    >
                      <p className="text-[9px] font-semibold tabular-nums opacity-55">
                        {number}
                      </p>
                      <p className="mt-4 break-words text-[9px] font-bold uppercase leading-[1.4] tracking-[0.1em] sm:text-[11px] sm:tracking-[0.14em]">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-center px-3 sm:px-6">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] opacity-55">
                  Delivery
                </p>
                <p className="mt-4 border-y border-[#171614]/35 py-4 text-[10px] font-semibold uppercase leading-[1.45] tracking-[0.1em] sm:text-xs">
                  Structured email
                </p>
                <p className="mt-3 text-[9px] font-semibold uppercase leading-[1.4] tracking-[0.12em] opacity-65">
                  Team follow-up
                </p>
              </div>
            </div>

            <div className="absolute bottom-0 left-5 right-5 flex h-[16%] items-center justify-between text-[9px] font-semibold uppercase tracking-[0.14em] opacity-60 sm:left-7 sm:right-7 sm:text-[10px]">
              <p>Service → Brief → Validation</p>
              <p>Cloudinary / Resend</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#171614]/10 py-[clamp(56px,7vw,96px)]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-4 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <SectionLabel number="01">Project role</SectionLabel>
          <div>
            <p className="max-w-[900px] text-pretty text-[clamp(1.45rem,2.7vw,2.6rem)] font-medium leading-[1.2] tracking-[-0.042em]">
              Alraimi needed a company profile that could explain its fashion,
              packaging, quality-control, and shipping services while
              qualifying serious manufacturing inquiries.
            </p>
            <p className="mt-7 max-w-[760px] text-base leading-7 text-[#625d55]">
              The result is a B2B marketing and sales qualification website,
              not a marketplace, ecommerce store, CRM, database-backed
              platform, or factory management system.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#171614]/10 bg-[#171614] py-[clamp(56px,8vw,104px)] text-[#f4efe5]">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 border-b border-[#f4efe5]/20 pb-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold tabular-nums text-[#c7a66a]">
                02
              </p>
              <h2 className="mt-5 text-[clamp(2.2rem,5vw,5rem)] font-semibold leading-[0.9] tracking-[-0.065em]">
                Lead generation flow.
              </h2>
            </div>
            <p className="max-w-[470px] text-base leading-7 text-[#d4cec2] sm:text-right">
              Service education becomes a structured production brief the team
              can evaluate and follow up.
            </p>
          </div>

          <ol className="mt-8 grid border-l border-t border-[#f4efe5]/20 sm:grid-cols-2 lg:grid-cols-7">
            {leadFlow.map((step) => (
              <li
                key={step.number}
                className="relative min-h-40 border-b border-r border-[#f4efe5]/20 p-5 lg:min-h-52"
              >
                <p className="text-sm font-semibold tabular-nums text-[#c7a66a]">
                  {step.number}
                </p>
                <p className="mt-9 text-[1.05rem] font-semibold leading-[1.3] tracking-[-0.025em]">
                  {step.label}
                </p>
                <p className="mt-3 text-sm leading-5 text-[#aaa397]">
                  {step.note}
                </p>
                {step.number !== "07" && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 right-4 text-sm text-[#c7a66a]"
                  >
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-[#171614]/10 py-[clamp(56px,7vw,96px)]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-4 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <SectionLabel number="03">What I handled</SectionLabel>
          <div className="grid border-t border-[#171614]/15 sm:grid-cols-2">
            {responsibilities.map((item, index) => (
              <p
                key={item}
                className="flex min-h-20 items-start gap-4 border-b border-[#171614]/15 py-5 pr-5 text-base leading-6 sm:odd:border-r sm:even:pl-5"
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

      <section className="border-b border-[#171614]/10 py-[clamp(56px,7vw,96px)]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-4 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <SectionLabel number="04">Technical notes</SectionLabel>
          <div className="border-t border-[#171614]/15">
            {technicalNotes.map((item, index) => (
              <div
                key={item.label}
                className="grid gap-3 border-b border-[#171614]/15 py-6 sm:grid-cols-[64px_160px_1fr] sm:gap-5"
              >
                <p className="text-sm font-semibold tabular-nums text-[#8a6f3e]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="text-base font-semibold leading-7">
                  {item.label}
                </h3>
                <p className="max-w-[680px] text-base leading-7 text-[#625d55]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-[760px] text-sm leading-6 text-[#6d6558]">
            The backend is intentionally lightweight: structured inquiry,
            attachment handling, validation, and email delivery without a
            database or CRM claim.
          </p>
        </div>
      </section>

      <section className="py-[clamp(56px,7vw,92px)]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-4 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8a6f3e]">
            Closing record
          </p>
          <div className="border-t border-[#171614]/20 pt-6">
            <p className="max-w-[900px] text-pretty text-[clamp(1.45rem,2.7vw,2.6rem)] font-medium leading-[1.2] tracking-[-0.042em]">
              The result is a production-facing marketing website with a
              lightweight backend for structured B2B inquiries.
            </p>
            <p className="mt-5 max-w-[780px] text-base leading-7 text-[#625d55]">
              It moves qualified leads from service interest to a clear
              production brief without pretending to be a full production
              management platform.
            </p>
            <TransitionLink
              href="/work"
              className="mt-9 inline-flex border-b border-[#171614]/30 pb-1 text-sm font-semibold transition hover:border-[#171614] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e]"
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
