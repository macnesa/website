import TransitionLink from "@/components/layout/TransitionLink";
import { siteIdentity } from "@/lib/site";

const navItems = [
  { key: "home", label: "Home", href: "/" },
  { key: "work", label: "Work", href: "/work" },
  { key: "about", label: "About", href: "/about" },
  { key: "contact", label: "Contact", href: "/contact" },
];

const subtitles = {
  home: siteIdentity.role,
  work: "Work archive",
  about: "About",
  contact: "Contact",
};

const ctas = {
  home: { label: "View work", href: "/work", outlined: false },
  work: { label: "Contact", href: "/contact", outlined: false },
  about: { label: "Contact", href: "/contact", outlined: false },
  contact: { label: "View work", href: "/work", outlined: true },
};

export default function SiteHeader({ active }) {
  const cta = ctas[active] ?? ctas.home;

  return (
    <header className="sticky top-0 z-50 border-b border-[#171614]/10 bg-[#f4efe5]/92 backdrop-blur-xl">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[999] -translate-y-[160%] bg-[#171614] px-4 py-2 text-sm font-semibold text-[#f4efe5] transition focus:translate-y-0 focus:outline-none"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <TransitionLink
          href="/"
          className="flex min-w-0 items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171614] text-sm font-semibold tracking-[-0.05em] text-[#f4efe5]">
            {siteIdentity.initials}
          </span>

          <span className="hidden sm:block">
            <span className="block text-sm font-semibold leading-none tracking-[-0.03em] text-[#171614]">
              {siteIdentity.name}
            </span>
            <span className="mt-1 block text-xs leading-none text-[#6f6a60]">
              {subtitles[active] ?? subtitles.home}
            </span>
          </span>
        </TransitionLink>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) =>
            item.key === active ? (
              <span
                key={item.key}
                aria-current="page"
                className="text-sm font-medium text-[#171614]"
              >
                {item.label}
              </span>
            ) : (
              <TransitionLink
                key={item.key}
                href={item.href}
                className="text-sm text-[#6f6a60] transition hover:text-[#171614] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
              >
                {item.label}
              </TransitionLink>
            ),
          )}
        </nav>

        <TransitionLink
          href={cta.href}
          className={
            cta.outlined
              ? "inline-flex items-center justify-center rounded-full border border-[#171614]/15 px-4 py-2 text-sm font-medium text-[#171614] transition hover:border-[#171614]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
              : "inline-flex items-center justify-center rounded-full bg-[#171614] px-4 py-2 text-sm font-medium text-[#f4efe5] transition hover:bg-[#5b4a2f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
          }
        >
          {cta.label}
        </TransitionLink>
      </div>
    </header>
  );
}
