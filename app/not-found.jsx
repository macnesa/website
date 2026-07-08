import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Page not found",
  description: "The requested page could not be found on Macnesa.",
});

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="min-h-screen overflow-hidden bg-[#f4efe5] text-[#171614]"
    >
      <SiteHeader />

      <section className="relative flex min-h-[calc(100svh-72px)] items-center overflow-hidden border-b border-[#171614]/[0.035] py-[clamp(72px,9vw,132px)]">
        <GridRails />

        <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#8a6f3e]">
            404
          </p>

          <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_390px] lg:items-end">
            <h1 className="max-w-[960px] text-[clamp(4.4rem,11vw,11rem)] font-semibold uppercase leading-[0.78] tracking-[-0.095em] text-[#171614]">
              Page not found.
            </h1>

            <div className="max-w-[390px] lg:justify-self-end">
              <p className="text-pretty text-[clamp(1.08rem,1.45vw,1.24rem)] leading-[1.58] tracking-[-0.025em] text-[#4f4a43]">
                The page you are looking for does not exist or has been moved.
              </p>

              <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4">
                <TransitionLink
                  href="/"
                  className="inline-flex items-center justify-center rounded-full bg-[#171614] px-6 py-3 text-sm font-medium text-[#f4efe5] transition hover:bg-[#5b4a2f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
                >
                  Return home
                </TransitionLink>

                <TransitionLink
                  href="/work"
                  className="inline-flex border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold tracking-[-0.01em] text-[#171614] transition hover:border-[#171614]/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
                >
                  View work
                </TransitionLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
