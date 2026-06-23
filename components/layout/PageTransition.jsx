"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "@/lib/gsap";

const TransitionContext = createContext(null);
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    const updatePreference = () => setReducedMotion(query.matches);

    updatePreference();
    query.addEventListener("change", updatePreference);

    return () => query.removeEventListener("change", updatePreference);
  }, []);

  return reducedMotion;
}

export function usePageTransition() {
  return useContext(TransitionContext);
}

export default function PageTransitionProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const overlayRef = useRef(null);
  const shadeRef = useRef(null);
  const cutLineRef = useRef(null);
  const isTransitioningRef = useRef(false);
  const pendingHrefRef = useRef(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const shade = shadeRef.current;
    const cutLine = cutLineRef.current;

    if (!overlay || !shade || !cutLine) {
      return;
    }

    gsap.set([overlay, shade], {
      autoAlpha: 0,
      clipPath: "inset(0% 0% 100% 0%)",
      pointerEvents: "none",
    });
    gsap.set(cutLine, { autoAlpha: 0, y: 0 });
  }, []);

  useEffect(() => {
    const overlay = overlayRef.current;
    const shade = shadeRef.current;
    const cutLine = cutLineRef.current;

    if (
      !overlay ||
      !shade ||
      !cutLine ||
      !pendingHrefRef.current ||
      reducedMotion
    ) {
      if (overlay && shade && cutLine) {
        gsap.set([overlay, shade], {
          autoAlpha: 0,
          clipPath: "inset(0% 0% 100% 0%)",
          pointerEvents: "none",
        });
        gsap.set(cutLine, { autoAlpha: 0, y: 0 });
      }

      isTransitioningRef.current = false;
      pendingHrefRef.current = null;
      return;
    }

    gsap.killTweensOf([overlay, shade, cutLine]);
    gsap.set([overlay, shade], {
      autoAlpha: 1,
      clipPath: "inset(0% 0% 0% 0%)",
      pointerEvents: "auto",
    });
    gsap.set(cutLine, { autoAlpha: 1, y: 0 });

    const timeline = gsap.timeline({
      onComplete: () => {
        gsap.set([overlay, shade], {
          autoAlpha: 0,
          clipPath: "inset(0% 0% 100% 0%)",
          pointerEvents: "none",
        });
        gsap.set(cutLine, { autoAlpha: 0, y: 0 });
        isTransitioningRef.current = false;
        pendingHrefRef.current = null;
      },
    });

    timeline
      .to(overlay, {
        clipPath: "inset(100% 0% 0% 0%)",
        duration: 0.62,
        ease: "power3.inOut",
      })
      .to(
        shade,
        {
          clipPath: "inset(100% 0% 0% 0%)",
          duration: 0.68,
          ease: "power3.inOut",
        },
        0.02,
      )
      .to(
        cutLine,
        {
          y: window.innerHeight,
          duration: 0.62,
          ease: "power3.inOut",
        },
        0,
      );
  }, [pathname, reducedMotion]);

  const navigate = useCallback(
    (href) => {
      if (reducedMotion) {
        router.push(href);
        return;
      }

      const overlay = overlayRef.current;
      const shade = shadeRef.current;
      const cutLine = cutLineRef.current;

      if (!overlay || !shade || !cutLine || isTransitioningRef.current) {
        return;
      }

      isTransitioningRef.current = true;
      pendingHrefRef.current = href;

      gsap.killTweensOf([overlay, shade, cutLine]);
      gsap.set(overlay, {
        autoAlpha: 1,
        clipPath: "inset(0% 0% 100% 0%)",
        pointerEvents: "auto",
      });
      gsap.set(shade, {
        autoAlpha: 1,
        clipPath: "inset(0% 0% 100% 0%)",
        pointerEvents: "auto",
      });
      gsap.set(cutLine, { autoAlpha: 1, y: 0 });

      const timeline = gsap.timeline({
        onComplete: () => {
          router.push(href);
        },
      });

      timeline
        .to(shade, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.48,
          ease: "power4.inOut",
        })
        .to(overlay, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.44,
          ease: "power4.inOut",
        }, 0.03)
        .to(
          cutLine,
          {
            y: window.innerHeight,
            duration: 0.44,
            ease: "power4.inOut",
          },
          0.03,
        );
    },
    [reducedMotion, router],
  );

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
      <div
        ref={shadeRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9998] bg-[#e8dcc8] opacity-0 will-change-[clip-path]"
        style={{ clipPath: "inset(0% 0% 100% 0%)" }}
      />
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9999] bg-[#f4efe5] opacity-0 will-change-[clip-path]"
        style={{ clipPath: "inset(0% 0% 100% 0%)" }}
      >
        <div
          ref={cutLineRef}
          className="absolute left-0 top-0 h-px w-full bg-[#8a6f3e]/60 opacity-0 will-change-transform"
        />
      </div>
    </TransitionContext.Provider>
  );
}
