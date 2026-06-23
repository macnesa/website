import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import { siteIdentity, siteLinks } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description: `Contact ${siteIdentity.name} about business websites, frontend implementation, inquiry flows, ecommerce support, and production web work.`,
};

const briefChecklist = [
  "Business or project context",
  "What needs to be built or fixed",
  "Existing website or repository",
  "Timeline",
  "Most important outcome",
];

const workFit = [
  "Business websites",
  "Frontend implementation",
  "Inquiry flows",
  "SEO & launch",
  "Ecommerce support",
  "Maintenance",
];

function Eyebrow({ children }) {
  return (
    <p className="text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#8a6f3e]">
      {children}
    </p>
  );
}

function RowLabel({ children }) {
  return (
    <p className="text-[10px] font-bold uppercase leading-none tracking-[0.2em] text-[#8a6f3e]">
      {children}
    </p>
  );
}

function ContactBody() {
  return (
    <section className="py-[clamp(48px,7vw,92px)]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1120px] border-t border-[#171614]/15">
          <div className="py-[clamp(2rem,4vw,3.5rem)]">
            <RowLabel>Email</RowLabel>

            <a
              href={siteLinks.email}
              className="mt-4 block w-fit max-w-full break-words text-[clamp(1.85rem,4.4vw,4.35rem)] font-semibold leading-[0.94] tracking-[-0.075em] text-[#171614] transition hover:text-[#5b4a2f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e]"
            >
              {siteIdentity.email}
            </a>
          </div>

          <div className="border-t border-[#171614]/15 py-[clamp(2rem,4vw,3rem)]">
            <h2 className="max-w-[620px] text-pretty text-[clamp(1.25rem,2vw,1.85rem)] font-medium leading-[1.22] tracking-[-0.04em]">
              When you write, include:
            </h2>

            <ol className="mt-6 max-w-[880px] border-t border-[#171614]/15">
              {briefChecklist.map((item, index) => (
                <li
                  key={item}
                  className="flex gap-4 border-b border-[#171614]/15 py-4"
                >
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-[#8a6f3e]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-base leading-7 text-[#171614] sm:text-lg">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="border-t border-[#171614]/15 py-6">
            <RowLabel>Best fit</RowLabel>

            <p className="mt-4 max-w-[980px] text-base leading-7 text-[#4f4a43]">
              {workFit.join(" / ")}
            </p>
          </div>

          <div className="border-t border-[#171614]/15 py-[clamp(2rem,4vw,3rem)]">
            <RowLabel>Next step</RowLabel>

            <p className="mt-5 max-w-[640px] text-pretty text-[clamp(1.25rem,2vw,1.85rem)] font-medium leading-[1.25] tracking-[-0.04em]">
              Start with the work, then send the context.
            </p>

            <div className="mt-7 flex flex-wrap gap-x-7 gap-y-4">
              <TransitionLink
                href="/work"
                className="border-b border-[#171614]/30 pb-1 text-sm font-semibold transition hover:border-[#171614] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e]"
              >
                View work ↗
              </TransitionLink>

              <TransitionLink
                href="/about"
                className="border-b border-[#171614]/30 pb-1 text-sm font-semibold transition hover:border-[#171614] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e]"
              >
                About ↗
              </TransitionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen overflow-hidden bg-[#f4efe5] text-[#171614]"
    >
      <SiteHeader active="contact" />

      <section className="relative border-b border-[#171614]/10 py-[clamp(72px,9vw,128px)]">
        <GridRails />

        <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Eyebrow>Contact</Eyebrow>

          <h1 className="mt-6 max-w-[1080px] text-pretty text-[clamp(4rem,10vw,10rem)] font-semibold leading-[0.82] tracking-[-0.09em]">
            Tell me what you need built.
          </h1>

          <div className="mt-[clamp(2.75rem,5vw,4.75rem)] max-w-[720px] border-t border-[#171614]/15 pt-7">
            <p className="text-pretty text-[clamp(1.15rem,1.75vw,1.5rem)] leading-[1.5] tracking-[-0.03em] text-[#4f4a43]">
              Send a short brief with the project context, what needs to be
              built or fixed, timeline, and the outcome that matters most.
            </p>
          </div>
        </div>
      </section>

      <ContactBody />

      <SiteFooter />
    </main>
  );
}
