"use client";

import { useEffect, useRef } from "react";
import TransitionLink from "@/components/layout/TransitionLink";

const items = [
  { key: "home", label: "Home", href: "/" },
  { key: "work", label: "Work", href: "/work" },
  { key: "about", label: "About", href: "/about" },
  { key: "contact", label: "Contact", href: "/contact" },
];

export default function SiteNavigation({ active }) {
  const menuRef = useRef(null);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape" && menuRef.current?.open) {
        menuRef.current.open = false;
        menuRef.current.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  function links(mobile = false) {
    return items.map((item) => (
      <TransitionLink
        key={item.key}
        href={item.href}
        aria-current={item.key === active ? "page" : undefined}
        onClick={() => { if (menuRef.current) menuRef.current.open = false; }}
        className={`${mobile ? "block border-b border-[#171614]/10 py-4 text-2xl last:border-0" : "py-3 text-sm"} ${item.key === active ? "font-semibold text-[#171614]" : "text-[#625d55]"} rounded-sm transition-colors hover:text-[#8a6f3e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a6f3e]`}
      >
        {item.label}
      </TransitionLink>
    ));
  }

  return (
    <>
      <nav aria-label="Primary navigation" className="hidden items-center gap-9 md:flex">{links()}</nav>
      <details ref={menuRef} className="group md:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 rounded-sm px-1 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a6f3e] [&::-webkit-details-marker]:hidden">
          Menu
          <span aria-hidden="true" className="relative h-3 w-5">
            <span className="absolute left-0 top-0.5 h-px w-full bg-current transition-transform group-open:translate-y-1 group-open:rotate-45" />
            <span className="absolute bottom-0.5 left-0 h-px w-full bg-current transition-transform group-open:-translate-y-1 group-open:-rotate-45" />
          </span>
        </summary>
        <nav aria-label="Mobile navigation" className="absolute inset-x-0 top-full border-b border-[#171614]/15 bg-[#f4efe5] px-6 pb-5 shadow-[0_20px_28px_rgba(23,22,20,0.06)]">{links(true)}</nav>
      </details>
    </>
  );
}
