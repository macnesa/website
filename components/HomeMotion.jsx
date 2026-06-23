"use client";

import { gsap, useGSAP } from "@/lib/gsap";

function scrollTriggerFor(trigger) {
  return {
    trigger,
    start: "top 78%",
    toggleActions: "play none none none",
  };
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
    const lines = slab.querySelectorAll("[data-line]");
    const titles = slab.querySelectorAll("[data-title-mask]");
    const reveals = slab.querySelectorAll("[data-reveal]");
    const rows = slab.querySelectorAll("[data-row]");

    gsap.set(slab, { autoAlpha: 0, y: 28 });
    gsap.set(lines, { autoAlpha: 0 });
    gsap.set(titles, { autoAlpha: 0, y: 32 });
    gsap.set(reveals, { autoAlpha: 0, y: 14 });

    if (rows.length) {
      gsap.set(rows, { autoAlpha: 0, y: 10 });
    }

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
    gsap.set(additionalRows, { autoAlpha: 0, y: 12 });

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

  gsap.set(reveals, { autoAlpha: 0, y: 16 });
  gsap.set(lines, { autoAlpha: 0 });
  gsap.set(rows, { autoAlpha: 0, y: 14 });

  const timeline = gsap.timeline({
    scrollTrigger: scrollTriggerFor(section),
  });

  timeline
    .to(reveals, {
      autoAlpha: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
      stagger: 0.06,
    })
    .to(
      lines,
      {
        autoAlpha: 1,
        duration: 0.5,
        ease: "power3.out",
      },
      "-=0.15",
    )
    .to(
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

  gsap.set(headings, { autoAlpha: 0, y: 18 });
  gsap.set(paragraphs, { autoAlpha: 0, y: 16 });
  gsap.set(rows, { autoAlpha: 0, y: 10 });

  const timeline = gsap.timeline({
    scrollTrigger: scrollTriggerFor(section),
  });

  timeline
    .to(headings, {
      autoAlpha: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
    })
    .to(
      paragraphs,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.07,
      },
      "-=0.2",
    )
    .to(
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

  gsap.set(titles, { autoAlpha: 0, y: 28 });
  gsap.set(reveals, { autoAlpha: 0, y: 16 });
  gsap.set(rows, { autoAlpha: 0, y: 10 });

  const timeline = gsap.timeline({
    scrollTrigger: scrollTriggerFor(section),
  });

  timeline
    .to(titles, {
      autoAlpha: 1,
      y: 0,
      duration: 0.85,
      ease: "expo.out",
    })
    .to(
      reveals,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.06,
      },
      "-=0.35",
    )
    .to(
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

  gsap.set(rails, {
    autoAlpha: 0,
    scaleY: 0,
    transformOrigin: "top",
  });
  gsap.set(eyebrow, { autoAlpha: 0, y: 10 });
  gsap.set(titleLines, {
    autoAlpha: 1,
    yPercent: 24,
    clipPath: "inset(0% 0% 100% 0%)",
  });
  gsap.set(copy, {
    autoAlpha: 0,
    y: 12,
    clipPath: "inset(0% 0% 24% 0%)",
  });
  gsap.set(cta, { autoAlpha: 0, y: 8 });
  gsap.set(line, {
    autoAlpha: 0,
    scaleX: 0,
    transformOrigin: "left center",
  });
  gsap.set(marks, { autoAlpha: 0, y: 8 });

  const timeline = gsap.timeline({ delay: 0.1 });

  timeline
    .to(rails, {
      autoAlpha: 1,
      scaleY: 1,
      duration: 0.95,
      ease: "power3.out",
      stagger: 0.04,
    })
    .to(
      eyebrow,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
        ease: "power3.out",
      },
      0.12,
    )
    .to(
      titleLines,
      {
        yPercent: 0,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.95,
        ease: "expo.out",
        stagger: 0.15,
      },
      0.2,
    )
    .to(
      copy,
      {
        autoAlpha: 1,
        y: 0,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.6,
        ease: "power3.out",
      },
      0.8,
    )
    .to(
      line,
      {
        autoAlpha: 1,
        scaleX: 1,
        duration: 0.65,
        ease: "power3.out",
      },
      1.05,
    )
    .to(
      marks,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.45,
        ease: "power3.out",
        stagger: 0.08,
      },
      1.15,
    )
    .to(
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
