"use client";

import { useEffect, useRef } from "react";
import TransitionLink from "@/components/layout/TransitionLink";

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function lerp(current, target, amount) {
  return current + (target - current) * amount;
}

export default function ProjectRevealFrame({ project, frameClassName = "aspect-[4/3]", imageClassName = "" }) {
  const frameRef = useRef(null);
  const rafRef = useRef(null);
  const hoveringRef = useRef(false);

  const currentRef = useRef({
    x: 0,
    y: 0,
    radius: 0,
    opacity: 0,
  });

  const targetRef = useRef({
    x: 0,
    y: 0,
    radius: 0,
    opacity: 0,
  });

  const pointerRef = useRef({
    x: 0,
    y: 0,
    time: 0,
    velocity: 0,
  });

  const hasReveal =
    Boolean(project.revealImageUrl) && project.revealImageUrl !== project.imageUrl;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  function getFramePoint(event) {
    const frame = frameRef.current;
    if (!frame) return null;

    const rect = frame.getBoundingClientRect();

    return {
      rect,
      x: clamp(event.clientX - rect.left, 0, rect.width),
      y: clamp(event.clientY - rect.top, 0, rect.height),
    };
  }

  function writeFrameVars() {
    const frame = frameRef.current;
    if (!frame) return;

    const current = currentRef.current;

    frame.style.setProperty("--lens-x", `${current.x}px`);
    frame.style.setProperty("--lens-y", `${current.y}px`);
    frame.style.setProperty("--lens-radius", `${Math.max(current.radius, 0)}px`);
    frame.style.setProperty("--lens-opacity", `${current.opacity.toFixed(3)}`);
  }

  function animateLens() {
    const current = currentRef.current;
    const target = targetRef.current;

    current.x = lerp(current.x, target.x, 0.17);
    current.y = lerp(current.y, target.y, 0.17);
    current.radius = lerp(current.radius, target.radius, 0.14);
    current.opacity = lerp(
      current.opacity,
      target.opacity,
      target.opacity > current.opacity ? 0.2 : 0.16
    );

    if (Math.abs(target.x - current.x) < 0.04) current.x = target.x;
    if (Math.abs(target.y - current.y) < 0.04) current.y = target.y;
    if (Math.abs(target.radius - current.radius) < 0.08) {
      current.radius = target.radius;
    }
    if (Math.abs(target.opacity - current.opacity) < 0.008) {
      current.opacity = target.opacity;
    }

    writeFrameVars();

    const shouldContinue =
      hoveringRef.current ||
      current.opacity > 0.01 ||
      Math.abs(target.radius - current.radius) > 0.1 ||
      Math.abs(target.x - current.x) > 0.1 ||
      Math.abs(target.y - current.y) > 0.1;

    if (shouldContinue) {
      rafRef.current = requestAnimationFrame(animateLens);
    } else {
      current.opacity = 0;
      current.radius = 0;
      writeFrameVars();
      rafRef.current = null;
    }
  }

  function startAnimationLoop() {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(animateLens);
  }

  function handlePointerEnter(event) {
    if (!hasReveal || event.pointerType === "touch") return;

    const point = getFramePoint(event);
    if (!point) return;

    const { rect, x, y } = point;
    const now = performance.now();

    const baseRadius = clamp(rect.width * 0.14, 44, 64);

    hoveringRef.current = true;

    pointerRef.current = {
      x,
      y,
      time: now,
      velocity: 0,
    };

    currentRef.current = {
      x,
      y,
      radius: 0,
      opacity: 0,
    };

    targetRef.current = {
      x,
      y,
      radius: baseRadius,
      opacity: 1,
    };

    writeFrameVars();
    startAnimationLoop();
  }

  function handlePointerMove(event) {
    if (!hasReveal || event.pointerType === "touch") return;

    const point = getFramePoint(event);
    if (!point) return;

    const { rect, x, y } = point;
    const now = performance.now();

    const last = pointerRef.current;
    const dx = x - last.x;
    const dy = y - last.y;
    const dt = Math.max(now - last.time, 16);
    const distance = Math.sqrt(dx * dx + dy * dy);
    const rawVelocity = distance / dt;
    const velocity = lerp(last.velocity, rawVelocity, 0.2);

    const baseRadius = clamp(rect.width * 0.14, 44, 64);
    const maxRadius = clamp(rect.width * 0.32, 88, 132);
    const targetRadius = clamp(baseRadius + velocity * 82, baseRadius, maxRadius);

    pointerRef.current = {
      x,
      y,
      time: now,
      velocity,
    };

    targetRef.current = {
      x,
      y,
      radius: targetRadius,
      opacity: 1,
    };

    startAnimationLoop();
  }

  function handlePointerLeave() {
    if (!hasReveal) return;

    hoveringRef.current = false;

    targetRef.current = {
      ...targetRef.current,
      radius: 0,
      opacity: 0,
    };

    startAnimationLoop();
  }

  return (
    <TransitionLink
      href={project.href}
      aria-label={`Open ${project.title}`}
      className="block outline-none focus-visible:ring-2 focus-visible:ring-[#8a6f3e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
    >
      <div
        ref={frameRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`relative w-full overflow-hidden bg-[#171614] ${frameClassName}`}
        style={{
          "--lens-x": "50%",
          "--lens-y": "50%",
          "--lens-radius": "0px",
          "--lens-opacity": "0",
        }}
      >
        <img
          src={project.imageUrl}
          alt=""
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover ${imageClassName}`}
        />

        {hasReveal ? (
          <img
            src={project.revealImageUrl}
            alt=""
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover motion-reduce:hidden ${imageClassName}`}
            style={{
              opacity: "var(--lens-opacity)",
              clipPath:
                "circle(var(--lens-radius) at var(--lens-x) var(--lens-y))",
            }}
          />
        ) : null}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#171614]/[0.08]"
        />
      </div>
    </TransitionLink>
  );
}
