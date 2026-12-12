import TransitionLink from "@/components/layout/TransitionLink";
import SiteNavigation from "@/components/layout/SiteNavigation";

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
  return (
    <header className="sticky top-0 z-50 border-b border-[#171614]/[0.07] bg-[#f4efe5]/95 backdrop-blur-xl">
      <a href="#main-content" className="fixed left-4 top-4 z-[999] -translate-y-[160%] bg-[#171614] px-4 py-2 text-sm font-semibold text-[#f4efe5] focus:translate-y-0">Skip to content</a>
      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
        <TransitionLink href="/" aria-label="Go to homepage" className="flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a6f3e]">
          <HeaderStamp />
          <span className="text-[15px] font-semibold tracking-[-0.035em]">Macnesa</span>
        </TransitionLink>
        <SiteNavigation active={active} />
      </div>
    </header>
  );
}
