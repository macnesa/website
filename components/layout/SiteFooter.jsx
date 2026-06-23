import TransitionLink from "@/components/layout/TransitionLink";
import { siteIdentity, siteLinks } from "@/lib/site";

export default function SiteFooter() {
  const contact = {
    eyebrow: "Contact",
    titleTop: "Let’s build",
    titleBottom: "the next site.",
    description:
      "Available for web roles, selected projects, frontend implementation, production support, and web operations.",
    email: siteIdentity.email,
  };

  const links = [
    {
      label: "Email",
      href: siteLinks.email,
      value: contact.email,
    },
  ];

  return (
    <footer
      id="contact"
      data-section="contact"
      className="relative overflow-hidden bg-[#121923] py-[clamp(76px,9vw,132px)] text-[#f4efe5]"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c8b27a]">
          {contact.eyebrow}
        </p>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_360px] lg:items-end">
          <h2
            data-title-mask=""
            className="text-[clamp(4rem,13.5vw,14rem)] font-semibold uppercase leading-[0.76] tracking-[-0.105em] text-[#f4efe5]"
          >
            <span className="block">{contact.titleTop}</span>
            <span className="block">{contact.titleBottom}</span>
          </h2>

          <div>
            <p
              data-reveal=""
              className="max-w-md text-pretty text-lg leading-8 text-[#c7bfae]"
            >
              {contact.description}
            </p>

            <a
              href={siteLinks.email}
              data-reveal=""
              className="mt-8 inline-flex min-h-24 min-w-24 items-center justify-center rounded-full bg-[#f4efe5] px-8 text-sm font-semibold text-[#121923] transition hover:scale-105 hover:bg-[#c8b27a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b27a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#121923]"
            >
              Email me
            </a>
          </div>
        </div>

        <div className="mt-[clamp(3rem,6vw,5rem)] border-t border-[#f4efe5]/[0.06]">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              data-row=""
              className="grid gap-3 border-b border-[#f4efe5]/[0.06] py-4 text-[#f4efe5] transition hover:border-[#c8b27a]/[0.07] hover:text-[#c8b27a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b27a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#121923] sm:grid-cols-[140px_1fr]"
            >
              <span className="text-[#c7bfae]">{link.label}</span>
              <span className="sm:justify-self-end">{link.value}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
