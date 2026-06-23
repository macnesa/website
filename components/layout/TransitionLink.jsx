"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePageTransition } from "@/components/layout/PageTransition";

function isModifiedEvent(event) {
  return (
    event.metaKey ||
    event.altKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.button !== 0
  );
}

function getHrefString(href) {
  if (typeof href === "string") {
    return href;
  }

  if (href?.pathname) {
    return href.pathname;
  }

  return "";
}

function isExternalHref(href) {
  return /^(https?:|mailto:|tel:)/.test(href);
}

function getPathnameFromHref(href) {
  if (!href) {
    return "";
  }

  try {
    return new URL(href, window.location.origin).pathname;
  } catch {
    return href.split("#")[0].split("?")[0];
  }
}

export default function TransitionLink({
  href,
  onClick,
  target,
  download,
  children,
  ...props
}) {
  const pathname = usePathname();
  const transition = usePageTransition();
  const hrefString = getHrefString(href);

  function handleClick(event) {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      !transition ||
      !hrefString ||
      target === "_blank" ||
      download ||
      isModifiedEvent(event) ||
      isExternalHref(hrefString) ||
      hrefString.startsWith("#")
    ) {
      return;
    }

    const targetPathname = getPathnameFromHref(hrefString);
    const isSamePageHash =
      hrefString.includes("#") && targetPathname === pathname;

    if (targetPathname === pathname || isSamePageHash) {
      return;
    }

    event.preventDefault();
    transition.navigate(hrefString);
  }

  if (isExternalHref(hrefString)) {
    return (
      <a
        href={hrefString}
        onClick={onClick}
        target={target}
        download={download}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      target={target}
      download={download}
      {...props}
    >
      {children}
    </Link>
  );
}
