"use client";

import { useMemo, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const MOBILE_QUERY = "(max-width: 767px)";
const PENDING_PREFERENCES = "pending";

function subscribeToPreferences(onChange) {
  const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
  const mobile = window.matchMedia(MOBILE_QUERY);

  reducedMotion.addEventListener("change", onChange);
  mobile.addEventListener("change", onChange);

  return () => {
    reducedMotion.removeEventListener("change", onChange);
    mobile.removeEventListener("change", onChange);
  };
}

function getPreferenceSnapshot() {
  const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
  const mobile = window.matchMedia(MOBILE_QUERY).matches;

  return `${Number(reducedMotion)}:${Number(mobile)}`;
}

function getServerPreferenceSnapshot() {
  return PENDING_PREFERENCES;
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

export default function HeroSignalField() {
  const preferences = useSyncExternalStore(
    subscribeToPreferences,
    getPreferenceSnapshot,
    getServerPreferenceSnapshot,
  );

  if (preferences === PENDING_PREFERENCES) {
    return null;
  }

  const [reducedMotion, mobile] = preferences.split(":");

  if (reducedMotion === "1") {
    return null;
  }

  const isMobile = mobile === "1";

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
      </Canvas>
    </div>
  );
}
