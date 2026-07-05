"use client";

import { gsap, useGSAP } from "@/lib/gsap";

function scrollTriggerFor(trigger) {
  return {
    trigger,
    start: "top 78%",
    toggleActions: "play none none none",
  };
}

function earlyScrollTriggerFor(trigger) {
  return {
    trigger,
    start: "top 88%",
    toggleActions: "play none none none",
  };
}

function hasTargets(targets) {
  if (!targets) {
    return false;
  }

  if (typeof targets.length === "number") {
    return targets.length > 0;
  }

  return true;
}

function setIfPresent(targets, vars) {
  if (hasTargets(targets)) {
    gsap.set(targets, vars);
  }
}

function toIfPresent(timeline, targets, vars, position) {
  if (hasTargets(targets)) {
    timeline.to(targets, vars, position);
  }

  return timeline;
}

function animateSelectedWork(section) {
  const slabs = Array.from(section.querySelectorAll("[data-slab]"));
  const introReveals = Array.from(
    section.querySelectorAll("[data-reveal]"),
  ).filter((element) => !element.closest("[data-slab]"));
  const additionalRows = Array.from(
    section.querySelectorAll("[data-row]"),
  ).filter((element) => !element.closest("[data-slab]"));
  const additionalRowsTrigger = additionalRows[0]?.parentElement;

  if (introReveals.length) {
    gsap.set(introReveals, { autoAlpha: 0, y: 16 });

    gsap.timeline({ scrollTrigger: scrollTriggerFor(section) }).to(
      introReveals,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.06,
      },
    );
  }

  slabs.forEach((slab) => {
    const ledgerRows = Array.from(slab.children).filter((element) =>
      element.matches("[data-row]"),
    );

    if (ledgerRows.length > 1) {
      const lines = slab.querySelectorAll("[data-line]");

      setIfPresent(lines, { autoAlpha: 0 });
      setIfPresent(ledgerRows, { autoAlpha: 0, y: 16 });

      const timeline = gsap.timeline({
        scrollTrigger: earlyScrollTriggerFor(slab),
      });

      if (lines.length) {
        timeline.to(lines, {
          autoAlpha: 1,
          duration: 0.45,
          ease: "power3.out",
        });
      }

      timeline.to(
        ledgerRows,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.62,
          ease: "power3.out",
          stagger: 0.065,
        },
        lines.length ? "-=0.15" : 0,
      );

      return;
    }

    const lines = slab.querySelectorAll("[data-line]");
    const titles = slab.querySelectorAll("[data-title-mask]");
    const reveals = slab.querySelectorAll("[data-reveal]");
    const rows = slab.querySelectorAll("[data-row]");

    setIfPresent(slab, { autoAlpha: 0, y: 28 });
    setIfPresent(lines, { autoAlpha: 0 });
    setIfPresent(titles, { autoAlpha: 0, y: 32 });
    setIfPresent(reveals, { autoAlpha: 0, y: 14 });
    setIfPresent(rows, { autoAlpha: 0, y: 10 });

    const timeline = gsap.timeline({
      scrollTrigger: scrollTriggerFor(slab),
    });

    timeline.to(slab, {
      autoAlpha: 1,
      y: 0,
      duration: 0.85,
      ease: "power3.out",
    });

    if (lines.length) {
      timeline.to(
        lines,
        {
          autoAlpha: 1,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.35",
      );
    }

    if (titles.length) {
      timeline.to(
        titles,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "expo.out",
        },
        "-=0.55",
      );
    }

    if (reveals.length) {
      timeline.to(
        reveals,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.05,
        },
        "-=0.45",
      );
    }

    if (rows.length) {
      timeline.to(
        rows,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          ease: "power3.out",
          stagger: 0.045,
        },
        "-=0.3",
      );
    }
  });

  if (additionalRows.length && additionalRowsTrigger) {
    setIfPresent(additionalRows, { autoAlpha: 0, y: 12 });

    gsap.to(additionalRows, {
      autoAlpha: 1,
      y: 0,
      duration: 0.6,
      ease: "power3.out",
      stagger: 0.06,
      scrollTrigger: scrollTriggerFor(additionalRowsTrigger),
    });
  }
}

function animateCapabilities(section) {
  const reveals = section.querySelectorAll("[data-reveal]");
  const lines = section.querySelectorAll("[data-line]");
  const rows = section.querySelectorAll("[data-row]");

  setIfPresent(reveals, { autoAlpha: 0, y: 16 });
  setIfPresent(lines, { autoAlpha: 0 });
  setIfPresent(rows, { autoAlpha: 0, y: 14 });

  const timeline = gsap.timeline({
    scrollTrigger: scrollTriggerFor(section),
  });

  toIfPresent(timeline, reveals, {
    autoAlpha: 1,
    y: 0,
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.06,
  });
  toIfPresent(
    timeline,
    lines,
    {
      autoAlpha: 1,
      duration: 0.5,
      ease: "power3.out",
    },
    "-=0.15",
  );
  toIfPresent(
    timeline,
    rows,
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.6,
      ease: "power3.out",
      stagger: 0.07,
    },
    "-=0.2",
  );
}

function animateBackground(section) {
  const headings = section.querySelectorAll("h2[data-reveal]");
  const paragraphs = section.querySelectorAll("p[data-reveal]");
  const rows = section.querySelectorAll("[data-row]");

  setIfPresent(headings, { autoAlpha: 0, y: 18 });
  setIfPresent(paragraphs, { autoAlpha: 0, y: 16 });
  setIfPresent(rows, { autoAlpha: 0, y: 10 });

  const timeline = gsap.timeline({
    scrollTrigger: scrollTriggerFor(section),
  });

  toIfPresent(timeline, headings, {
    autoAlpha: 1,
    y: 0,
    duration: 0.7,
    ease: "power3.out",
  });
  toIfPresent(
    timeline,
    paragraphs,
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
      stagger: 0.07,
    },
    "-=0.2",
  );
  toIfPresent(
    timeline,
    rows,
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.55,
      ease: "power3.out",
      stagger: 0.055,
    },
    "-=0.25",
  );
}

function animateContact(section) {
  const titles = section.querySelectorAll("[data-title-mask]");
  const reveals = section.querySelectorAll("[data-reveal]");
  const rows = section.querySelectorAll("[data-row]");

  setIfPresent(titles, { autoAlpha: 0, y: 28 });
  setIfPresent(reveals, { autoAlpha: 0, y: 16 });
  setIfPresent(rows, { autoAlpha: 0, y: 10 });

  const timeline = gsap.timeline({
    scrollTrigger: scrollTriggerFor(section),
  });

  toIfPresent(timeline, titles, {
    autoAlpha: 1,
    y: 0,
    duration: 0.85,
    ease: "expo.out",
  });
  toIfPresent(
    timeline,
    reveals,
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
      stagger: 0.06,
    },
    "-=0.35",
  );
  toIfPresent(
    timeline,
    rows,
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.55,
      ease: "power3.out",
      stagger: 0.05,
    },
    "-=0.25",
  );
}

function animateHero(hero) {
  const rails = hero.querySelectorAll("[data-rail-line]");
  const eyebrow = hero.querySelector("[data-hero-eyebrow]");
  const titleLines = hero.querySelectorAll("[data-hero-title-line]");
  const copy = hero.querySelector("[data-hero-copy]");
  const cta = hero.querySelector("[data-hero-cta]");
  const line = hero.querySelector("[data-line]");
  const marks = hero.querySelectorAll("[data-hero-mark]");

  setIfPresent(rails, {
    autoAlpha: 0,
    scaleY: 0,
    transformOrigin: "top",
  });
  setIfPresent(eyebrow, { autoAlpha: 0, y: 10 });
  setIfPresent(titleLines, {
    autoAlpha: 1,
    yPercent: 24,
    clipPath: "inset(0% 0% 100% 0%)",
  });
  setIfPresent(copy, {
    autoAlpha: 0,
    y: 12,
    clipPath: "inset(0% 0% 24% 0%)",
  });
  setIfPresent(cta, { autoAlpha: 0, y: 8 });
  setIfPresent(line, {
    autoAlpha: 0,
    scaleX: 0,
    transformOrigin: "left center",
  });
  setIfPresent(marks, { autoAlpha: 0, y: 8 });

  const timeline = gsap.timeline({ delay: 0.1 });

  toIfPresent(timeline, rails, {
    autoAlpha: 1,
    scaleY: 1,
    duration: 0.95,
    ease: "power3.out",
    stagger: 0.04,
  });
  toIfPresent(
    timeline,
    eyebrow,
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.55,
      ease: "power3.out",
    },
    0.12,
  );
  toIfPresent(
    timeline,
    titleLines,
    {
      yPercent: 0,
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 0.95,
      ease: "expo.out",
      stagger: 0.15,
    },
    0.2,
  );
  toIfPresent(
    timeline,
    copy,
    {
      autoAlpha: 1,
      y: 0,
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 0.6,
      ease: "power3.out",
    },
    0.8,
  );
  toIfPresent(
    timeline,
    line,
    {
      autoAlpha: 1,
      scaleX: 1,
      duration: 0.65,
      ease: "power3.out",
    },
    1.05,
  );
  toIfPresent(
    timeline,
    marks,
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.45,
      ease: "power3.out",
      stagger: 0.08,
    },
    1.15,
  );
  toIfPresent(
    timeline,
    cta,
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.5,
      ease: "power3.out",
    },
    1.5,
  );
}

export default function HomeMotion() {
  useGSAP(() => {
    const root = document.querySelector("[data-motion-root]");
    const hero = root?.querySelector('[data-section="hero"]');
    const work = root?.querySelector('[data-section="work"]');
    const capabilities = root?.querySelector(
      '[data-section="capabilities"]',
    );
    const background = root?.querySelector('[data-section="background"]');
    const contact = root?.querySelector('[data-section="contact"]');

    if (!hero) {
      return;
    }

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      animateHero(hero);

      if (work) {
        animateSelectedWork(work);
      }

      if (capabilities) {
        animateCapabilities(capabilities);
      }

      if (background) {
        animateBackground(background);
      }

      if (contact) {
        animateContact(contact);
      }
    });

    return () => media.revert();
  }, []);

  return null;
}
