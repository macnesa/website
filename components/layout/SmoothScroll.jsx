"use client";

import { ReactLenis } from "lenis/react";
import { useEffect, useState } from "react";

const smoothScrollOptions = {
  duration: 1.05,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: "vertical",
  gestureOrientation: "vertical",
  smoothWheel: true,
  wheelMultiplier: 0.9,
  touchMultiplier: 1.2,
  infinite: false,
  anchors: true,
  autoRaf: true,
};

export default function SmoothScroll({ children }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  if (prefersReducedMotion !== false) {
    return children;
  }

  return (
    <ReactLenis root options={smoothScrollOptions}>
      {children}
    </ReactLenis>
  );
}
