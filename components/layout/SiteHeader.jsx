import TransitionLink from "@/components/layout/TransitionLink";

const navItems = [
  { key: "home", label: "Home", href: "/" },
  { key: "work", label: "Work", href: "/work" },
  { key: "about", label: "About", href: "/about" },
  { key: "contact", label: "Contact", href: "/contact" },
];

const subtitles = {
  home: "Software Developer",
  work: "Selected work",
  about: "Operator profile",
  contact: "Project briefing",
};

const ctas = {
  home: { label: "View work", href: "/work", outlined: false },
  work: { label: "Contact", href: "/contact", outlined: false },
  about: { label: "Contact", href: "/contact", outlined: false },
  contact: { label: "View work", href: "/work", outlined: true },
};

function HeaderStamp() {
  return (
    <span
      aria-hidden="true"
      className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-[14px] border border-[#f4efe5]/10 bg-[#171614] shadow-[inset_0_1px_0_rgba(244,239,229,0.08)]"
    >
      <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_68%,rgba(138,111,62,0.48)_0%,rgba(138,111,62,0.22)_28%,rgba(23,22,20,0)_66%)]" />
      <span className="absolute inset-0 bg-[linear-gradient(135deg,rgba(244,239,229,0.06)_0%,rgba(244,239,229,0)_34%,rgba(138,111,62,0.16)_100%)]" />

      <svg
        viewBox="0 0 40 40"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <path
          d="M9 30.5C15.5 27.5 19.5 23.5 23.5 18.5C26.4 14.8 29.3 11.8 34 9.5"
          stroke="rgba(176, 141, 87, 0.48)"
          strokeWidth="1"
          strokeLinecap="round"
        />

        <path
          d="M7 32C14.2 28.2 19.3 23.9 24.6 17.4C27.9 13.4 30.8 10.8 34.5 8.4"
          stroke="rgba(244, 239, 229, 0.16)"
          strokeWidth="0.7"
          strokeLinecap="round"
        />

        <g fill="rgba(244, 239, 229, 0.62)">
          <circle cx="10" cy="12" r="0.8" />
          <circle cx="15" cy="10" r="0.65" />
          <circle cx="20" cy="12" r="0.75" />
          <circle cx="25" cy="10" r="0.55" />
          <circle cx="31" cy="12" r="0.7" />

          <circle cx="8" cy="18" r="0.55" />
          <circle cx="14" cy="17" r="0.75" />
          <circle cx="20" cy="18" r="0.6" />
          <circle cx="27" cy="17" r="0.85" />
          <circle cx="33" cy="18" r="0.55" />

          <circle cx="10" cy="24" r="0.7" />
          <circle cx="16" cy="25" r="0.6" />
          <circle cx="22" cy="24" r="0.8" />
          <circle cx="29" cy="25" r="0.65" />
          <circle cx="34" cy="24" r="0.5" />

          <circle cx="13" cy="31" r="0.55" />
          <circle cx="20" cy="30" r="0.65" />
          <circle cx="27" cy="31" r="0.75" />
        </g>

        <g fill="rgba(176, 141, 87, 0.9)">
          <circle cx="23.5" cy="18.5" r="1" />
          <circle cx="27.8" cy="14" r="0.85" />
          <circle cx="31.5" cy="11.2" r="0.7" />
        </g>
      </svg>

      <span className="absolute inset-x-2 bottom-1.5 h-px bg-gradient-to-r from-transparent via-[#f4efe5]/20 to-transparent" />
    </span>
  );
}

export default function SiteHeader({ active }) {
  const cta = ctas[active] ?? ctas.home;

  return (
    <header className="sticky top-0 z-50 border-b border-[#171614]/[0.045] bg-[#f4efe5]/92 backdrop-blur-xl">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[999] -translate-y-[160%] bg-[#171614] px-4 py-2 text-sm font-semibold text-[#f4efe5] transition focus:translate-y-0 focus:outline-none"
      >
        Skip to content
      </a>

      <div className="mx-auto grid h-[72px] w-full max-w-[1440px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 sm:gap-6 sm:px-6 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:px-8">
        <TransitionLink
          href="/"
          aria-label="Go to homepage"
          className="group flex min-w-0 items-center gap-2 justify-self-start outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5] sm:gap-3"
        >
          <HeaderStamp />

          <span className="block min-w-0">
            <span className="block truncate text-[15px] font-semibold leading-none tracking-[-0.035em] text-[#171614] sm:text-sm">
              Macnesa
            </span>
            <span className="mt-1 hidden text-xs leading-none text-[#6f6a60] sm:block">
              {subtitles[active] ?? subtitles.home}
            </span>
          </span>
        </TransitionLink>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 justify-self-center md:flex"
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
              ? "inline-flex items-center justify-center justify-self-end rounded-full border border-[#171614]/[0.06] px-4 py-2.5 text-sm font-semibold text-[#171614] transition hover:border-[#171614]/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5] sm:py-2 sm:font-medium"
              : "inline-flex items-center justify-center justify-self-end rounded-full bg-[#171614] px-4 py-2.5 text-sm font-semibold text-[#f4efe5] transition hover:bg-[#5b4a2f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5] sm:py-2 sm:font-medium"
          }
        >
          {cta.label}
        </TransitionLink>
      </div>
    </header>
  );
}
