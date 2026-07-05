"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const CAMERA_Z = 150;
const CAMERA_FOV = 45;
const COVERAGE = 1.08;
const MAX_DPR = 1.2;
const CYCLE_DURATION = 10.5;

const MAX_POINTS_DESKTOP = 22000;
const MAX_POINTS_TABLET = 12000;
const MAX_POINTS_MOBILE = 4200;

const DESKTOP_SPACING = 9;
const TABLET_SPACING = 13;
const MOBILE_SPACING = 18;

const vertexShader = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uPointSize;
  uniform float uCameraZ;
  uniform vec2 uPlaneSize;

  varying vec2 vUv;
  varying vec3 vPos;
  varying float vSignal;
  varying float vMass;
  varying float vSeed;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec3 pos = position;

    vec2 uv = position.xy / uPlaneSize + vec2(0.5);
    uv = clamp(uv, vec2(0.0), vec2(1.0));

    float seedA = hash21(position.xy * 0.11);
    float seedB = hash21(position.yx * 0.19 + 7.4);

    float rightMass = smoothstep(0.36, 1.0, uv.x);
    float lowerMass = 1.0 - smoothstep(0.5, 1.0, uv.y);
    float pocket = 1.0 - smoothstep(0.0, 0.48, distance(uv, vec2(0.78, 0.34)));
    float mass = clamp(rightMass * 0.48 + lowerMass * 0.22 + pocket * 0.42, 0.0, 1.0);

    float cycle = fract(uTime / ${CYCLE_DURATION.toFixed(1)});
    float travel = mix(-0.18, 1.18, cycle);
    float route = uv.x * 0.78 + (1.0 - uv.y) * 0.22;

    float core = exp(-abs(route - travel) * 26.0);
    float soft = exp(-abs(route - travel) * 7.4);
    float window = smoothstep(0.06, 0.2, cycle) * (1.0 - smoothstep(0.76, 0.98, cycle));
    float signal = (core * 0.54 + soft * 0.18) * window * mix(0.72, 1.0, seedA);

    float drift =
      sin(uTime * 0.18 + seedA * 6.283185) *
      cos(uTime * 0.12 + seedB * 6.283185);

    pos.z += drift * mix(0.8, 2.2, seedB);
    pos.z += signal * (5.0 + mass * 5.5);

    vec2 current = normalize(vec2(0.72, -0.28) + vec2(seedA - 0.5, seedB - 0.5) * 0.18);
    pos.xy += current * signal * 0.85;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPosition = projectionMatrix * mvPosition;
    gl_Position = clipPosition;

    vUv = uv;
    vPos = pos;
    vSignal = signal;
    vMass = mass;
    vSeed = seedA;

    float viewDistance = max(58.0, -mvPosition.z);
    float distanceScale = clamp(uCameraZ / viewDistance, 0.88, 1.08);
    gl_PointSize = uPointSize * uPixelRatio * (1.0 + signal * 0.18 + mass * 0.05) * distanceScale;
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform float uFade;
  uniform float uOverallOpacity;

  varying vec2 vUv;
  varying vec3 vPos;
  varying float vSignal;
  varying float vMass;
  varying float vSeed;

  void main() {
    vec2 point = gl_PointCoord - vec2(0.5);
    float radius = length(point);
    float dotShape = 1.0 - smoothstep(0.08, 0.5, radius);

    float edgeFade =
      smoothstep(0.0, 0.08, vUv.x) *
      smoothstep(0.0, 0.08, vUv.y) *
      (1.0 - smoothstep(0.94, 1.0, vUv.x)) *
      (1.0 - smoothstep(0.94, 1.0, vUv.y));

    float leftCalm = smoothstep(0.1, 0.82, vUv.x);
    float topCalm = 1.0 - smoothstep(0.66, 1.0, vUv.y) * 0.52;

    float breath = 0.5 + 0.5 * sin(uTime * 0.2 + vPos.x * 0.009 + vSeed * 4.0);

    vec3 base = vec3(0.94, 0.9, 0.82);
    vec3 dim = vec3(0.72, 0.68, 0.6);
    vec3 brass = vec3(0.784, 0.698, 0.478);

    vec3 color = mix(dim, base, vMass * 0.56);
    color = mix(color, brass, smoothstep(0.02, 0.76, vSignal) * 0.82);

    float alpha =
      0.12 +
      vMass * 0.24 +
      breath * 0.024 +
      vSignal * 0.82;

    alpha *= edgeFade;
    alpha *= leftCalm;
    alpha *= topCalm;
    alpha *= dotShape;
    alpha *= uFade;
    alpha *= uOverallOpacity;

    gl_FragColor = vec4(color, alpha);
  }
`;

function useMotionPreference() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(media.matches);

    update();

    if (media.addEventListener) {
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    }

    media.addListener(update);
    return () => media.removeListener(update);
  }, []);

  return prefersReducedMotion;
}

function easeOutCubic(value) {
  return 1 - Math.pow(1 - value, 3);
}

function getSpacing(width) {
  if (width < 640) return MOBILE_SPACING;
  if (width < 1024) return TABLET_SPACING;
  return DESKTOP_SPACING;
}

function getMaxPoints(width) {
  if (width < 640) return MAX_POINTS_MOBILE;
  if (width < 1024) return MAX_POINTS_TABLET;
  return MAX_POINTS_DESKTOP;
}

function getPointSize(width) {
  if (width < 640) return 2.1;
  if (width < 1024) return 2.35;
  return 2.72;
}

function getOverallOpacity(width) {
  if (width < 640) return 0.68;
  if (width < 1024) return 0.8;
  return 0.96;
}

function getDpr() {
  if (typeof window === "undefined") return 1;
  return Math.min(window.devicePixelRatio || 1, MAX_DPR);
}

function getAspect(width, height) {
  return width / Math.max(height, 1);
}

function getWorldSize(width, height) {
  const aspect = getAspect(width, height);
  const fovRad = THREE.MathUtils.degToRad(CAMERA_FOV);
  const viewHeight = 2 * Math.tan(fovRad / 2) * CAMERA_Z;
  const viewWidth = viewHeight * aspect;

  return {
    width: viewWidth * COVERAGE,
    height: viewHeight * COVERAGE,
  };
}

function createGridGeometry(width, height) {
  const spacing = getSpacing(width);
  const maxPoints = getMaxPoints(width);

  const rawCols = Math.max(12, Math.ceil((width * COVERAGE) / spacing));
  const rawRows = Math.max(10, Math.ceil((height * COVERAGE) / spacing));
  const rawCount = rawCols * rawRows;
  const densityScale =
    rawCount > maxPoints ? Math.sqrt(rawCount / maxPoints) : 1;

  const cols = Math.max(12, Math.floor(rawCols / densityScale));
  const rows = Math.max(10, Math.floor(rawRows / densityScale));
  const count = cols * rows;
  const world = getWorldSize(width, height);
  const positions = new Float32Array(count * 3);

  let index = 0;

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      positions[index] = (col / Math.max(cols - 1, 1) - 0.5) * world.width;
      positions[index + 1] =
        (0.5 - row / Math.max(rows - 1, 1)) * world.height;
      positions[index + 2] = 0;
      index += 3;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.computeBoundingSphere();

  return { geometry, world, count };
}

function StaticFooterSignalFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          opacity: 0.32,
          backgroundImage:
            "radial-gradient(circle at center, rgba(244,239,229,0.32) 0, rgba(244,239,229,0.32) 1px, transparent 1.45px)",
          backgroundSize: "18px 18px",
          WebkitMaskImage:
            "radial-gradient(ellipse at 78% 48%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.72) 38%, rgba(0,0,0,0.28) 66%, rgba(0,0,0,0) 88%)",
          maskImage:
            "radial-gradient(ellipse at 78% 48%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.72) 38%, rgba(0,0,0,0.28) 66%, rgba(0,0,0,0) 88%)",
        }}
      />
    </div>
  );
}

export default function FooterSignalField() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useMotionPreference();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion !== false || webglFailed) return undefined;

    const container = containerRef.current;
    if (!container) return undefined;

    let renderer = null;
    let scene = null;
    let camera = null;
    let material = null;
    let points = null;
    let uniforms = null;
    let grid = null;

    let width = 0;
    let height = 0;
    let dpr = getDpr();

    let frameId = 0;
    let resizeFrameId = 0;
    let resizeObserver = null;
    let intersectionObserver = null;

    let initialized = false;
    let disposed = false;
    let running = false;
    let isVisible = typeof IntersectionObserver === "undefined";
    let elapsedTime = 0;
    let lastFrameTime = 0;

    function failWebGL() {
      if (!disposed) {
        setWebglFailed(true);
      }
    }

    function getContainerSize() {
      return {
        width: Math.floor(container.clientWidth),
        height: Math.floor(container.clientHeight),
      };
    }

    function applySizeUniforms() {
      if (!uniforms) return;

      uniforms.uPixelRatio.value = dpr;
      uniforms.uPointSize.value = getPointSize(width);
      uniforms.uOverallOpacity.value = getOverallOpacity(width);

      if (grid) {
        uniforms.uPlaneSize.value.set(grid.world.width, grid.world.height);
      }
    }

    function start() {
      if (disposed || running || !initialized || !isVisible) return;

      running = true;
      lastFrameTime = 0;
      frameId = requestAnimationFrame(animate);
    }

    function stop() {
      if (!running) return;

      running = false;
      lastFrameTime = 0;

      if (frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    }

    function build() {
      if (disposed || initialized) return false;

      const size = getContainerSize();
      if (!size.width || !size.height) return false;

      width = size.width;
      height = size.height;
      dpr = getDpr();

      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: false,
          powerPreference: "high-performance",
          premultipliedAlpha: false,
        });
      } catch {
        failWebGL();
        return false;
      }

      const gl = renderer.getContext();
      if (!gl) {
        renderer.dispose();
        renderer = null;
        failWebGL();
        return false;
      }

      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      renderer.domElement.style.pointerEvents = "none";

      if ("outputColorSpace" in renderer && THREE.SRGBColorSpace) {
        renderer.outputColorSpace = THREE.SRGBColorSpace;
      }

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(
        CAMERA_FOV,
        width / Math.max(height, 1),
        0.1,
        1000,
      );
      camera.position.z = CAMERA_Z;

      grid = createGridGeometry(width, height);

      uniforms = {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
        uPointSize: { value: getPointSize(width) },
        uCameraZ: { value: CAMERA_Z },
        uPlaneSize: {
          value: new THREE.Vector2(grid.world.width, grid.world.height),
        },
        uFade: { value: 0 },
        uOverallOpacity: { value: getOverallOpacity(width) },
      };

      material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        toneMapped: false,
        blending: THREE.NormalBlending,
      });

      points = new THREE.Points(grid.geometry, material);
      points.frustumCulled = false;
      scene.add(points);
      container.appendChild(renderer.domElement);

      renderer.domElement.addEventListener(
        "webglcontextlost",
        handleContextLost,
        false,
      );

      initialized = true;
      elapsedTime = 0;
      lastFrameTime = 0;

      start();
      return true;
    }

    function resize() {
      if (disposed) return;

      if (!initialized) {
        build();
        return;
      }

      const size = getContainerSize();
      if (!size.width || !size.height) return;

      const nextDpr = getDpr();

      if (size.width === width && size.height === height && nextDpr === dpr) {
        return;
      }

      width = size.width;
      height = size.height;
      dpr = nextDpr;

      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);

      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();

      const nextGrid = createGridGeometry(width, height);
      const oldGeometry = points.geometry;
      points.geometry = nextGrid.geometry;
      oldGeometry.dispose();
      grid = nextGrid;

      applySizeUniforms();
    }

    function requestResize() {
      if (disposed || resizeFrameId) return;

      resizeFrameId = requestAnimationFrame(() => {
        resizeFrameId = 0;
        resize();
      });
    }

    function animate(now) {
      if (disposed || !running || !initialized) return;

      if (!lastFrameTime) {
        lastFrameTime = now;
      }

      const delta = Math.min(0.05, Math.max(0, (now - lastFrameTime) * 0.001));
      lastFrameTime = now;
      elapsedTime += delta;

      uniforms.uTime.value = elapsedTime;
      uniforms.uFade.value = easeOutCubic(Math.min(1, elapsedTime / 0.85));

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        stop();
        return;
      }

      if (isVisible) {
        start();
      }
    }

    function handleContextLost(event) {
      event.preventDefault();
      stop();
      failWebGL();
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(requestResize);
      resizeObserver.observe(container);
    } else {
      window.addEventListener("resize", requestResize);
    }

    if (typeof IntersectionObserver !== "undefined") {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;

          if (isVisible && !document.hidden) {
            start();
          } else {
            stop();
          }
        },
        { root: null, threshold: 0 },
      );

      intersectionObserver.observe(container);
    }

    build();

    return () => {
      disposed = true;
      stop();

      if (resizeFrameId) {
        cancelAnimationFrame(resizeFrameId);
      }

      document.removeEventListener("visibilitychange", handleVisibilityChange);

      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener("resize", requestResize);
      }

      if (intersectionObserver) {
        intersectionObserver.disconnect();
      }

      if (renderer?.domElement) {
        renderer.domElement.removeEventListener(
          "webglcontextlost",
          handleContextLost,
          false,
        );
      }

      if (scene && points) {
        scene.remove(points);
      }

      if (points?.geometry) {
        points.geometry.dispose();
      }

      if (material) {
        material.dispose();
      }

      if (renderer) {
        renderer.dispose();

        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }

      renderer = null;
      scene = null;
      camera = null;
      material = null;
      points = null;
      uniforms = null;
      grid = null;
    };
  }, [prefersReducedMotion, webglFailed]);

  if (prefersReducedMotion === null || prefersReducedMotion || webglFailed) {
    return <StaticFooterSignalFallback />;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div
        ref={containerRef}
        className="absolute inset-0"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse at 76% 48%, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.86) 42%, rgba(0,0,0,0.44) 70%, rgba(0,0,0,0) 92%)",
          maskImage:
            "radial-gradient(ellipse at 76% 48%, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.86) 42%, rgba(0,0,0,0.44) 70%, rgba(0,0,0,0) 92%)",
        }}
      />
    </div>
  );
}
