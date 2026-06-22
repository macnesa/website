import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer
      data-section="footer"
      className="border-t border-[#171614]/10 bg-[#f4efe5] py-8 text-[#625d55]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-4 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>Business websites. Built to work.</p>
        <Link
          href="/"
          className="w-fit underline decoration-[#171614]/20 underline-offset-4 transition hover:text-[#171614] hover:decoration-[#171614]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e]"
        >
          Return home
        </Link>
      </div>
    </footer>
  );
}
