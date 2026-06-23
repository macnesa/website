"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { DoubleSide } from "three";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const DESKTOP_QUERY = "(min-width: 768px)";

function useMotionPreferences() {
  const [preferences, setPreferences] = useState(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
    const desktop = window.matchMedia(DESKTOP_QUERY);

    const updatePreferences = () => {
      setPreferences({
        desktop: desktop.matches,
        reducedMotion: reducedMotion.matches,
      });
    };

    updatePreferences();
    reducedMotion.addEventListener("change", updatePreferences);
    desktop.addEventListener("change", updatePreferences);

    return () => {
      reducedMotion.removeEventListener("change", updatePreferences);
      desktop.removeEventListener("change", updatePreferences);
    };
  }, []);

  return preferences;
}

const DESKTOP_SEGMENTS = [
  [0.35, 0.15, 0.93, 0.15],
  [0.66, 0.25, 0.93, 0.25],
  [0.35, 0.34, 0.66, 0.34],
  [0.62, 0.43, 0.93, 0.43],
  [0.48, 0.51, 0.93, 0.51],
  [0.66, 0.6, 0.93, 0.6],
  [0.82, 0.43, 0.82, 0.47],
];

const MOBILE_SEGMENTS = [
  [0.35, 0.15, 0.93, 0.15],
  [0.66, 0.27, 0.93, 0.27],
  [0.35, 0.39, 0.66, 0.39],
];

const DESKTOP_REVEAL_ORDER = [1, 3, 0, 2, 4, 5, 6];
const MOBILE_REVEAL_ORDER = [1, 0, 2];
const LINE_REVEAL_DURATION = 1.55;
const LINE_REVEAL_STAGGER = 0.1;
const TRACER_ROUTE = [
  [0.4, 0.15],
  [0.62, 0.15],
  [0.62, 0.25],
  [0.48, 0.25],
  [0.48, 0.34],
  [0.62, 0.34],
  [0.62, 0.43],
  [0.66, 0.43],
];
const TRACER_BANDS = [
  { from: 0.16, to: 0.1, opacity: 0.14 },
  { from: 0.1, to: 0.045, opacity: 0.3 },
  { from: 0.045, to: 0, opacity: 0.58 },
];
const TRACER_DURATION = 8;
const TRACER_PAUSE = 1.25;
const TRACER_START_DELAY = 1.8;
const TRACER_LINE_WIDTH = 0.015;
const MAX_TRACER_SEGMENTS = 4;

function smoothstep(value) {
  const clamped = Math.min(Math.max(value, 0), 1);

  return clamped * clamped * (3 - 2 * clamped);
}

function writePathInterval(
  positions,
  route,
  startDistance,
  endDistance,
  lineWidth,
) {
  const boundedStart = Math.max(startDistance, 0);
  const boundedEnd = Math.min(endDistance, route.totalLength);
  const fallback = route.segments[0];
  let writeOffset = 0;
  let lastX = fallback.startX;
  let lastY = fallback.startY;

  if (boundedEnd > boundedStart) {
    for (const segment of route.segments) {
      const overlapStart = Math.max(boundedStart, segment.startDistance);
      const overlapEnd = Math.min(boundedEnd, segment.endDistance);

      if (overlapEnd <= overlapStart) {
        continue;
      }

      const startProgress =
        (overlapStart - segment.startDistance) / segment.length;
      const endProgress =
        (overlapEnd - segment.startDistance) / segment.length;
      const startX =
        segment.startX + (segment.endX - segment.startX) * startProgress;
      const startY =
        segment.startY + (segment.endY - segment.startY) * startProgress;
      const endX =
        segment.startX + (segment.endX - segment.startX) * endProgress;
      const endY =
        segment.startY + (segment.endY - segment.startY) * endProgress;
      const directionX = (segment.endX - segment.startX) / segment.length;
      const directionY = (segment.endY - segment.startY) / segment.length;
      const normalX = -directionY * lineWidth * 0.5;
      const normalY = directionX * lineWidth * 0.5;

      positions[writeOffset] = startX + normalX;
      positions[writeOffset + 1] = startY + normalY;
      positions[writeOffset + 2] = 0;
      positions[writeOffset + 3] = startX - normalX;
      positions[writeOffset + 4] = startY - normalY;
      positions[writeOffset + 5] = 0;
      positions[writeOffset + 6] = endX + normalX;
      positions[writeOffset + 7] = endY + normalY;
      positions[writeOffset + 8] = 0;
      positions[writeOffset + 9] = endX + normalX;
      positions[writeOffset + 10] = endY + normalY;
      positions[writeOffset + 11] = 0;
      positions[writeOffset + 12] = startX - normalX;
      positions[writeOffset + 13] = startY - normalY;
      positions[writeOffset + 14] = 0;
      positions[writeOffset + 15] = endX - normalX;
      positions[writeOffset + 16] = endY - normalY;
      positions[writeOffset + 17] = 0;

      lastX = endX;
      lastY = endY;
      writeOffset += 18;

      if (writeOffset >= positions.length) {
        break;
      }
    }
  }

  while (writeOffset < positions.length) {
    positions[writeOffset] = lastX;
    positions[writeOffset + 1] = lastY;
    positions[writeOffset + 2] = 0;
    writeOffset += 3;
  }
}

function SignalLines({ mobile }) {
  const positionAttributeRef = useRef(null);
  const revealStartRef = useRef(null);
  const { width, height } = useThree((state) => state.viewport);
  const invalidate = useThree((state) => state.invalidate);

  const finalPositions = useMemo(() => {
    const segments = mobile ? MOBILE_SEGMENTS : DESKTOP_SEGMENTS;
    const values = new Float32Array(segments.length * 6);

    segments.forEach((segment, index) => {
      const offset = index * 6;

      values[offset] = (segment[0] - 0.5) * width;
      values[offset + 1] = (0.5 - segment[1]) * height;
      values[offset + 2] = 0;
      values[offset + 3] = (segment[2] - 0.5) * width;
      values[offset + 4] = (0.5 - segment[3]) * height;
      values[offset + 5] = 0;
    });

    return values;
  }, [height, mobile, width]);

  const initialPositions = useMemo(() => {
    const values = new Float32Array(finalPositions.length);

    for (let offset = 0; offset < finalPositions.length; offset += 6) {
      values[offset] = finalPositions[offset];
      values[offset + 1] = finalPositions[offset + 1];
      values[offset + 2] = finalPositions[offset + 2];
      values[offset + 3] = finalPositions[offset];
      values[offset + 4] = finalPositions[offset + 1];
      values[offset + 5] = finalPositions[offset + 2];
    }

    return values;
  }, [finalPositions]);

  useFrame((state) => {
    const positionAttribute = positionAttributeRef.current;

    if (!positionAttribute) {
      return;
    }

    if (revealStartRef.current === null) {
      revealStartRef.current = state.clock.elapsedTime;
    }

    const positions = positionAttribute.array;
    const revealOrder = mobile ? MOBILE_REVEAL_ORDER : DESKTOP_REVEAL_ORDER;
    const elapsed = state.clock.elapsedTime - revealStartRef.current;
    const totalDuration =
      LINE_REVEAL_DURATION + (revealOrder.length - 1) * LINE_REVEAL_STAGGER;

    revealOrder.forEach((segmentIndex, orderIndex) => {
      const offset = segmentIndex * 6;
      const localProgress = Math.min(
        Math.max(
          (elapsed - orderIndex * LINE_REVEAL_STAGGER) /
            LINE_REVEAL_DURATION,
          0,
        ),
        1,
      );
      const easedProgress = 1 - Math.pow(1 - localProgress, 3);

      positions[offset] = finalPositions[offset];
      positions[offset + 1] = finalPositions[offset + 1];
      positions[offset + 2] = finalPositions[offset + 2];
      positions[offset + 3] =
        finalPositions[offset] +
        (finalPositions[offset + 3] - finalPositions[offset]) * easedProgress;
      positions[offset + 4] =
        finalPositions[offset + 1] +
        (finalPositions[offset + 4] - finalPositions[offset + 1]) *
          easedProgress;
      positions[offset + 5] = finalPositions[offset + 5];
    });

    positionAttribute.needsUpdate = true;

    if (elapsed < totalDuration) {
      invalidate();
    }
  });

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute
          ref={positionAttributeRef}
          attach="attributes-position"
          args={[initialPositions, 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial
        color="#171614"
        transparent
        opacity={0.16}
        depthWrite={false}
      />
    </lineSegments>
  );
}

function ArchitecturalTracer() {
  const positionAttributeRefs = useRef([]);
  const materialRefs = useRef([]);
  const startTimeRef = useRef(null);
  const pauseTimeoutRef = useRef(null);
  const { width, height } = useThree((state) => state.viewport);
  const invalidate = useThree((state) => state.invalidate);

  const route = useMemo(() => {
    const points = TRACER_ROUTE.map(([x, y]) => ({
      x: (x - 0.5) * width,
      y: (0.5 - y) * height,
    }));
    const segments = [];
    let totalLength = 0;

    for (let index = 0; index < points.length - 1; index += 1) {
      const start = points[index];
      const end = points[index + 1];
      const length = Math.hypot(end.x - start.x, end.y - start.y);

      segments.push({
        startX: start.x,
        startY: start.y,
        endX: end.x,
        endY: end.y,
        length,
        startDistance: totalLength,
        endDistance: totalLength + length,
      });
      totalLength += length;
    }

    return { segments, totalLength };
  }, [height, width]);

  const positionBuffers = useMemo(
    () =>
      TRACER_BANDS.map(
        () => new Float32Array(MAX_TRACER_SEGMENTS * 6 * 3),
      ),
    [],
  );

  useEffect(
    () => () => {
      if (pauseTimeoutRef.current !== null) {
        window.clearTimeout(pauseTimeoutRef.current);
      }
    },
    [],
  );

  useFrame((state) => {
    if (startTimeRef.current === null) {
      startTimeRef.current = state.clock.elapsedTime;
    }

    const elapsed = state.clock.elapsedTime - startTimeRef.current;

    if (elapsed < TRACER_START_DELAY) {
      invalidate();
      return;
    }

    const cycleDuration = TRACER_DURATION + TRACER_PAUSE;
    const cycleElapsed = (elapsed - TRACER_START_DELAY) % cycleDuration;

    if (cycleElapsed >= TRACER_DURATION) {
      TRACER_BANDS.forEach((_, index) => {
        const material = materialRefs.current[index];

        if (material) {
          material.opacity = 0;
        }
      });

      if (pauseTimeoutRef.current === null) {
        const remainingPause = cycleDuration - cycleElapsed;

        pauseTimeoutRef.current = window.setTimeout(() => {
          pauseTimeoutRef.current = null;
          invalidate();
        }, remainingPause * 1000);
      }

      return;
    }

    const progress = cycleElapsed / TRACER_DURATION;
    const headDistance = progress * route.totalLength;
    const visibility =
      smoothstep(progress / 0.06) * smoothstep((1 - progress) / 0.08);

    TRACER_BANDS.forEach((band, index) => {
      const positionAttribute = positionAttributeRefs.current[index];
      const material = materialRefs.current[index];

      if (!positionAttribute || !material) {
        return;
      }

      writePathInterval(
        positionAttribute.array,
        route,
        headDistance - band.from * route.totalLength,
        headDistance - band.to * route.totalLength,
        TRACER_LINE_WIDTH,
      );
      positionAttribute.needsUpdate = true;
      material.opacity = band.opacity * visibility;
    });

    invalidate();
  });

  return TRACER_BANDS.map((band, index) => (
    <mesh key={band.opacity} renderOrder={2}>
      <bufferGeometry>
        <bufferAttribute
          ref={(attribute) => {
            positionAttributeRefs.current[index] = attribute;
          }}
          attach="attributes-position"
          args={[positionBuffers[index], 3]}
        />
      </bufferGeometry>
      <meshBasicMaterial
        ref={(material) => {
          materialRefs.current[index] = material;
        }}
        color="#8a6f3e"
        depthTest={false}
        depthWrite={false}
        opacity={0}
        side={DoubleSide}
        transparent
      />
    </mesh>
  ));
}

export default function HeroSignalField() {
  const preferences = useMotionPreferences();

  if (!preferences || preferences.reducedMotion) {
    return null;
  }

  const isMobile = !preferences.desktop;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    >
      <Canvas
        aria-hidden="true"
        camera={{ position: [0, 0, 5], zoom: 100, near: 0.1, far: 20 }}
        dpr={[1, 1.5]}
        frameloop="demand"
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        orthographic
        style={{ background: "transparent", pointerEvents: "none" }}
      >
        <SignalLines mobile={isMobile} />
        {!isMobile && <ArchitecturalTracer />}
      </Canvas>
    </div>
  );
}
