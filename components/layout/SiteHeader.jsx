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
      className="pointer-events-none relative flex h-10 w-10 shrink-0 isolate overflow-hidden rounded-[14px] border border-[#f4efe5]/12 bg-[#171614] shadow-[inset_0_1px_0_rgba(244,239,229,0.12),inset_0_-10px_22px_rgba(0,0,0,0.32),0_10px_28px_rgba(0,0,0,0.18)]"
    >
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_74%_68%,rgba(176,141,87,0.42)_0%,rgba(138,111,62,0.22)_28%,rgba(23,22,20,0)_64%)]" />
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(244,239,229,0.12)_0%,rgba(244,239,229,0.04)_24%,rgba(244,239,229,0)_54%)]" />
      <span className="absolute inset-0 bg-[linear-gradient(135deg,rgba(244,239,229,0.08)_0%,rgba(244,239,229,0)_32%,rgba(176,141,87,0.16)_100%)]" />
      <span className="absolute inset-[3px] rounded-[11px] border border-[#f4efe5]/[0.055]" />

      <svg
        viewBox="0 0 40 40"
        className="absolute inset-0 z-10 h-full w-full"
        fill="none"
        shapeRendering="geometricPrecision"
      >
        <path
          d="M5.8 32.7C11.2 30.5 15.7 27.4 20.1 22.7C24.6 18 27.1 12.9 34.5 8.2"
          stroke="rgba(244, 239, 229, 0.11)"
          strokeWidth="0.65"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        <path
          d="M7.4 30.8C13.8 27.9 18.7 23.8 23.4 18.2C26.8 14.1 29.9 11.4 34.2 9.1"
          stroke="rgba(244, 239, 229, 0.19)"
          strokeWidth="0.75"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        <path
          d="M9.3 29.4C15.1 26.6 19.2 22.8 23.2 18.1C26.2 14.5 29.2 12 33 10.1"
          stroke="rgba(176, 141, 87, 0.68)"
          strokeWidth="1.15"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        <path
          d="M12.4 28.1C17.3 25.2 20.6 21.7 24.2 17.6C27.2 14.2 29.7 12.3 32.1 11"
          stroke="rgba(176, 141, 87, 0.28)"
          strokeWidth="2.35"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        <path
          d="M6.2 15.2C10.9 13.4 15.4 13.1 19.1 14.4C23.8 16.1 27.3 14.5 33.7 7.6"
          stroke="rgba(244, 239, 229, 0.075)"
          strokeWidth="0.55"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        <path
          d="M7.8 22.4C13.5 20.8 18.2 21.8 22.2 23.8C26.4 25.9 30.6 24.1 34.1 20.1"
          stroke="rgba(244, 239, 229, 0.075)"
          strokeWidth="0.55"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        <g fill="rgba(244, 239, 229, 0.48)">
          <circle cx="8.2" cy="10.4" r="0.55" />
          <circle cx="12.2" cy="8.6" r="0.42" />
          <circle cx="16.4" cy="10.2" r="0.58" />
          <circle cx="20.8" cy="8.4" r="0.44" />
          <circle cx="25.4" cy="10.1" r="0.5" />
          <circle cx="30.7" cy="12.4" r="0.48" />
          <circle cx="34.2" cy="15.7" r="0.38" />

          <circle cx="7.2" cy="16.9" r="0.38" />
          <circle cx="11.8" cy="17.6" r="0.58" />
          <circle cx="16.1" cy="16.3" r="0.42" />
          <circle cx="20.2" cy="18.3" r="0.48" />
          <circle cx="27.2" cy="17.1" r="0.62" />
          <circle cx="33.3" cy="18.8" r="0.42" />

          <circle cx="8.7" cy="23.8" r="0.5" />
          <circle cx="13.7" cy="24.7" r="0.42" />
          <circle cx="18.5" cy="23.2" r="0.46" />
          <circle cx="22.6" cy="25.1" r="0.58" />
          <circle cx="28.9" cy="24.4" r="0.5" />
          <circle cx="34.1" cy="24.7" r="0.34" />

          <circle cx="10.7" cy="31.1" r="0.42" />
          <circle cx="15.2" cy="29.7" r="0.5" />
          <circle cx="20.6" cy="30.6" r="0.44" />
          <circle cx="26.8" cy="31.3" r="0.58" />
          <circle cx="32.6" cy="29.7" r="0.36" />
        </g>

        <g fill="rgba(244, 239, 229, 0.22)">
          <circle cx="5.7" cy="27.8" r="0.28" />
          <circle cx="6.6" cy="7.4" r="0.26" />
          <circle cx="18.1" cy="34.3" r="0.3" />
          <circle cx="35.1" cy="32.6" r="0.26" />
          <circle cx="36.2" cy="9.1" r="0.24" />
        </g>

        <g fill="rgba(176, 141, 87, 0.95)">
          <circle cx="23.2" cy="18.1" r="1.12" />
          <circle cx="27.5" cy="14" r="0.86" />
          <circle cx="31.5" cy="11.2" r="0.68" />
        </g>

        <g stroke="rgba(176, 141, 87, 0.34)" strokeWidth="0.55">
          <circle cx="23.2" cy="18.1" r="2.35" />
          <circle cx="27.5" cy="14" r="1.85" />
        </g>
      </svg>

      <span className="absolute left-2 right-2 top-1.5 z-10 h-px bg-gradient-to-r from-transparent via-[#f4efe5]/18 to-transparent" />
      <span className="absolute inset-x-2 bottom-1.5 z-10 h-px bg-gradient-to-r from-transparent via-[#b08d57]/32 to-transparent" />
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
              ? "group relative inline-flex min-h-[2.75rem] w-fit items-center justify-self-end gap-2.5 overflow-hidden rounded-[1rem] border border-[#171614]/16 bg-[#f4efe5]/60 py-1.5 pl-3.5 pr-1.5 text-sm font-semibold text-[#5f5a52] shadow-[inset_0_1px_0_rgba(255,255,255,0.34)] backdrop-blur-[2px] transition duration-300 hover:-translate-y-px hover:border-[#171614]/30 hover:bg-[#efe6d7]/82 hover:text-[#171614] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
              : "group relative inline-flex min-h-[2.75rem] w-fit items-center justify-self-end gap-2.5 overflow-hidden rounded-[1rem] border border-[#171614]/90 bg-[#171614] py-1.5 pl-3.5 pr-1.5 text-sm font-semibold text-[#f4efe5] shadow-[0_10px_26px_rgba(23,22,20,0.13),inset_0_1px_0_rgba(244,239,229,0.12)] transition duration-300 hover:-translate-y-px hover:bg-[#211f1b] hover:shadow-[0_14px_34px_rgba(23,22,20,0.17),inset_0_1px_0_rgba(244,239,229,0.15)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
          }
        >
          {cta.outlined ? (
            <>
              <span className="relative z-10 tracking-[-0.01em]">
                {cta.label}
              </span>

              <span
                aria-hidden="true"
                className="relative grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-[0.78rem] border border-[#171614]/8 bg-[#171614]/[0.035] transition duration-300 group-hover:border-[#171614]/14 group-hover:bg-[#171614]"
              >
                <span className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
                  <span className="absolute inset-0 bg-[radial-gradient(circle_at_64%_68%,rgba(200,178,122,0.28)_0%,rgba(200,178,122,0.1)_34%,rgba(23,22,20,0)_72%)]" />
                </span>

                <span className="relative h-3.5 w-3.5 rounded-full border border-[#171614]/10 bg-[#171614]/[0.04] transition duration-300 group-hover:border-[#f4efe5]/18 group-hover:bg-[#f4efe5]/[0.08]">
                  <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8a6f3e]/85 transition duration-300 group-hover:bg-[#f4efe5]" />
                  <span className="absolute -right-0.5 top-0 h-1 w-1 rounded-full bg-[#171614]/28 transition duration-300 group-hover:bg-[#c8b27a]" />
                </span>
              </span>
            </>
          ) : (
            <>
              <span className="pointer-events-none absolute inset-0 opacity-75 transition duration-300 group-hover:opacity-100">
                <span className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(244,239,229,0.1)_0%,rgba(244,239,229,0.035)_28%,rgba(244,239,229,0)_56%)]" />
                <span className="absolute inset-0 bg-[radial-gradient(circle_at_86%_74%,rgba(200,178,122,0.2)_0%,rgba(138,111,62,0.09)_30%,rgba(23,22,20,0)_64%)]" />
              </span>

              <span className="relative z-10 tracking-[-0.01em]">
                {cta.label}
              </span>

              <span
                aria-hidden="true"
                className="relative grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-[0.78rem] border border-[#f4efe5]/10 bg-[#f4efe5]/[0.06] shadow-[inset_0_1px_0_rgba(244,239,229,0.12)] transition duration-300 group-hover:scale-[1.03] group-hover:bg-[#8a6f3e]/24"
              >
                <span className="absolute inset-0 bg-[radial-gradient(circle_at_67%_69%,rgba(200,178,122,0.36)_0%,rgba(200,178,122,0.12)_38%,rgba(244,239,229,0)_72%)]" />

                <span className="relative h-3.5 w-3.5 rounded-full border border-[#f4efe5]/18 bg-[#f4efe5]/[0.08] transition duration-300 group-hover:scale-105">
                  <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c8b27a] shadow-[0_0_14px_rgba(200,178,122,0.34)] transition duration-300 group-hover:bg-[#f4efe5]" />
                  <span className="absolute -right-0.5 top-0 h-1 w-1 rounded-full bg-[#f4efe5]/70 transition duration-300 group-hover:bg-[#c8b27a]" />
                  <span className="absolute bottom-0 left-0 h-1 w-1 rounded-full bg-[#c8b27a]/70 transition duration-300 group-hover:bg-[#f4efe5]/80" />
                </span>
              </span>
            </>
          )}
        </TransitionLink>
      </div>
    </header>
  );
}