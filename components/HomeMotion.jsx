"use client";

import { gsap, useGSAP } from "@/lib/gsap";

// Preserve the original entrance and scroll choreography without making motion
// a prerequisite for reading. No opacity masks or hidden offscreen content.
export default function HomeMotion() {
  useGSAP(() => {
    const root = document.querySelector("[data-motion-root]");
    if (!root) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = root.querySelector('[data-section="hero"]');
      if (!hero) return;

      const entrance = gsap.timeline();
      entrance
        .from(hero.querySelectorAll("[data-rail-line]"), {
          scaleY: 0, transformOrigin: "top", duration: 0.95,
          ease: "power3.out", stagger: 0.04, clearProps: "transform",
        }, 0)
        .from(hero.querySelectorAll("h1 > span"), {
          yPercent: 24, duration: 0.95, ease: "expo.out",
          stagger: 0.15, clearProps: "transform",
        }, 0.2)
        .from(hero.querySelector("[data-hero-copy]"), {
          y: 12, duration: 0.6, ease: "power3.out", clearProps: "transform",
        }, 0.8);

      root.querySelectorAll("[data-motion-section]").forEach((section) => {
        const targets = section.querySelectorAll("[data-motion-reveal]");
        if (!targets.length) return;

        gsap.from(targets, {
          y: 28, duration: 0.85, ease: "power3.out", stagger: 0.06,
          clearProps: "transform",
          scrollTrigger: { trigger: section, start: "top 88%", once: true },
        });
      });

      const contact = root.querySelector('[data-section="contact"]');
      if (contact) {
        gsap.from(contact.querySelectorAll("[data-title-mask], [data-reveal]"), {
          y: 28, duration: 0.85, ease: "expo.out", stagger: 0.06,
          clearProps: "transform",
          scrollTrigger: { trigger: contact, start: "top 88%", once: true },
        });
      }
    });
    return () => media.revert();
  }, []);
  return null;
}
