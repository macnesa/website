"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const CAMERA_Z = 150;
const CAMERA_FOV = 45;

const MAX_POINTS_DESKTOP = 78000;
const MAX_POINTS_TABLET = 44000;
const MAX_POINTS_MOBILE = 18000;

const DESKTOP_SPACING = 4.75;
const TABLET_SPACING = 6.05;
const MOBILE_SPACING = 8.05;

const COVERAGE = 1.13;
const MAX_DPR = 1.25;

/**
 * Smooth pressure scatter:
 * - More frequent, softer stamps
 * - Live continuous pressure around pointer
 * - Memory residue decays slowly
 * - No harsh radial bubble
 */
const SCATTER_STAMP_COUNT = 16;
const SCATTER_MIN_DISTANCE = 0.018;
const SCATTER_MIN_INTERVAL = 30;
const SCATTER_MEMORY_DECAY_PER_SECOND = 0.992;
const SCATTER_BASE_RADIUS = 0.17;
const SCATTER_MAX_RADIUS = 0.285;

const vertexShader = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uPointSize;
  uniform float uCameraZ;
  uniform float uAspect;
  uniform vec2 uPlaneSize;

  uniform vec2 uMouse;
  uniform vec2 uMouseVelocity;
  uniform float uMouseActive;

  uniform vec2 uTrailMouse0;
  uniform vec2 uTrailMouse1;
  uniform vec2 uTrailMouse2;
  uniform vec2 uTrailMouse3;

  uniform vec2 uTrailVelocity0;
  uniform vec2 uTrailVelocity1;
  uniform vec2 uTrailVelocity2;
  uniform vec2 uTrailVelocity3;

  uniform float uTrailStrength0;
  uniform float uTrailStrength1;
  uniform float uTrailStrength2;
  uniform float uTrailStrength3;

  uniform vec2 uScatterPoint[16];
  uniform vec2 uScatterVelocity[16];
  uniform float uScatterStrength[16];
  uniform float uScatterRadius[16];
  uniform float uScatterSeed[16];

  varying vec2 vUv;
  varying vec3 vPos;
  varying float vWaveCore;
  varying float vWaveHalo;
  varying float vWake;
  varying float vSignalMass;
  varying float vFieldMass;
  varying float vHover;
  varying float vDepth;
  varying float vBottomWeight;
  varying float vScatter;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float softNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));

    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(a, b, u.x) +
      (c - a) * u.y * (1.0 - u.x) +
      (d - b) * u.x * u.y;
  }

  float gaussianFalloff(float dist, float radius, float softness) {
    float normalized = dist / max(radius, 0.0001);
    return exp(-normalized * normalized * softness);
  }

  float cometHover(
    vec2 baseScreen,
    vec2 mousePoint,
    vec2 velocityRaw,
    float strength,
    float copyZone,
    float bottomWeight,
    float ageBias
  ) {
    vec2 delta = vec2(
      (baseScreen.x - mousePoint.x) * uAspect,
      baseScreen.y - mousePoint.y
    );

    vec2 velocity = vec2(velocityRaw.x * uAspect, velocityRaw.y);
    float velocitySpeed = length(velocity);
    float speed01 = smoothstep(0.004, 0.085, velocitySpeed);

    vec2 fallbackDir = normalize(vec2(0.96, -0.05));
    vec2 moveDir = normalize(mix(fallbackDir, velocity, speed01) + vec2(0.0001));

    float along = dot(delta, moveDir);
    float side = length(delta - moveDir * along);

    float ahead = max(along, 0.0);
    float behind = max(-along, 0.0);

    float localNoise = softNoise(vec2(
      delta.x * 18.0 + ageBias * 7.0,
      delta.y * 18.0 + uTime * 0.34 + ageBias * 5.0
    ));

    float grain = 0.62 + 0.38 * localNoise;

    float tailLength = mix(0.08, 0.34, speed01);
    tailLength *= mix(1.0, 1.28, ageBias);

    float sideSharpness = mix(24.0, 12.5, speed01);
    sideSharpness *= mix(1.0, 0.84, ageBias);

    float head =
      exp(-length(delta) * 23.0) *
      (0.14 + speed01 * 0.22);

    float front =
      exp(-side * 26.0) *
      (1.0 - smoothstep(0.018, 0.11, ahead)) *
      (1.0 - smoothstep(0.024, 0.09, behind)) *
      (0.18 + speed01 * 0.14);

    float tail =
      exp(-side * sideSharpness) *
      (1.0 - smoothstep(tailLength * 0.18, tailLength, behind)) *
      smoothstep(0.0, 0.04, behind) *
      (0.34 + speed01 * 0.42);

    float hover = head + front + tail * grain;

    float copySafe = 1.0 - copyZone * 0.58;
    float bottomResponse = mix(0.56, 1.12, bottomWeight);

    hover *= strength;
    hover *= copySafe;
    hover *= bottomResponse;
    hover *= mix(1.0, 0.76, ageBias);

    return clamp(hover, 0.0, 1.0);
  }

  vec3 livePointerPressure(
    vec2 baseScreen,
    vec2 mousePoint,
    vec2 velocityRaw,
    float pointerActive,
    float copyZone,
    float bottomWeight,
    float particleSeed
  ) {
    if (pointerActive <= 0.0001) {
      return vec3(0.0);
    }

    vec2 delta = vec2(
      (baseScreen.x - mousePoint.x) * uAspect,
      baseScreen.y - mousePoint.y
    );

    vec2 velocity = vec2(velocityRaw.x * uAspect, velocityRaw.y);
    float velocitySpeed = length(velocity);
    float speed01 = smoothstep(0.004, 0.08, velocitySpeed);

    vec2 fallbackDir = normalize(vec2(0.9, -0.08));
    vec2 velocityDir = normalize(mix(fallbackDir, velocity, speed01) + vec2(0.0001));
    vec2 tangentDir = vec2(-velocityDir.y, velocityDir.x);

    float along = dot(delta, velocityDir);
    float side = dot(delta, tangentDir);

    float noiseA = softNoise(vec2(
      delta.x * 10.0 + particleSeed * 4.0,
      delta.y * 10.0 + particleSeed * 7.0
    ));

    float noiseB = softNoise(vec2(
      along * 8.0 + particleSeed * 2.2,
      side * 8.0 + particleSeed * 5.7
    ));

    float liveRadius =
      0.105 +
      speed01 * 0.05 +
      bottomWeight * 0.035;

    float warpedDist = length(vec2(
      along * mix(0.72, 0.56, speed01),
      side * mix(1.22, 1.48, speed01)
    ));

    float falloff = gaussianFalloff(warpedDist, liveRadius, 2.15);

    float centerSoftener =
      smoothstep(0.012, 0.065, length(delta));

    float brokenEdge =
      0.72 +
      noiseA * 0.18 +
      noiseB * 0.1;

    vec2 radialDir = normalize(delta + vec2(0.0001));

    vec2 fracturedDir = normalize(
      radialDir * 0.78 +
      velocityDir * (0.08 + speed01 * 0.13) +
      tangentDir * ((noiseA - 0.5) * 0.34 + (noiseB - 0.5) * 0.16)
    );

    float outwardGuard = smoothstep(-0.18, 0.66, dot(fracturedDir, radialDir));
    vec2 pressureDir = normalize(mix(radialDir, fracturedDir, outwardGuard));

    float copySafe = 1.0 - copyZone * 0.66;
    float bottomResponse = mix(0.55, 1.16, bottomWeight);

    float pressure =
      falloff *
      centerSoftener *
      brokenEdge *
      pointerActive *
      bottomResponse *
      copySafe;

    pressure = clamp(pressure, 0.0, 1.0);

    vec2 force =
      pressureDir *
      pressure *
      (0.34 + speed01 * 0.34 + bottomWeight * 0.16);

    return vec3(force, pressure);
  }

  vec3 memoryScatterStamp(
    vec2 baseScreen,
    vec2 stampPoint,
    vec2 stampVelocityRaw,
    float stampStrength,
    float stampRadius,
    float stampSeed,
    float copyZone,
    float bottomWeight,
    float particleSeed
  ) {
    if (stampStrength <= 0.0001) {
      return vec3(0.0);
    }

    vec2 delta = vec2(
      (baseScreen.x - stampPoint.x) * uAspect,
      baseScreen.y - stampPoint.y
    );

    vec2 velocity = vec2(stampVelocityRaw.x * uAspect, stampVelocityRaw.y);
    float velocitySpeed = length(velocity);
    float speed01 = smoothstep(0.004, 0.09, velocitySpeed);

    vec2 fallbackDir = normalize(vec2(0.96, -0.06));
    vec2 velocityDir = normalize(mix(fallbackDir, velocity, speed01) + vec2(0.0001));
    vec2 tangentDir = vec2(-velocityDir.y, velocityDir.x);

    float along = dot(delta, velocityDir);
    float side = dot(delta, tangentDir);

    /*
      Memory noise is mostly static.
      This removes jitter while keeping organic fracture.
    */
    float warpA = softNoise(vec2(
      delta.x * 9.5 + stampSeed * 7.1 + particleSeed * 0.9,
      delta.y * 9.5 + stampSeed * 4.3
    ));

    float warpB = softNoise(vec2(
      side * 7.5 + stampSeed * 2.7,
      along * 7.5 + stampSeed * 8.9 + particleSeed * 0.7
    ));

    float slowBreath =
      0.96 +
      0.04 * sin(uTime * 0.035 + stampSeed * 6.283185 + particleSeed);

    float horizontalStretch = mix(0.72, 0.58, speed01);
    float verticalTension = mix(1.18, 1.44, speed01);

    float warpedDist = length(vec2(
      along * horizontalStretch,
      side * verticalTension
    ));

    float brokenRadius =
      stampRadius *
      (0.9 + warpA * 0.22 + bottomWeight * 0.07) *
      slowBreath;

    /*
      Gaussian falloff instead of hard smoothstep impact.
      This is the main smoothing change.
    */
    float falloff = gaussianFalloff(warpedDist, brokenRadius, 2.35);

    /*
      Prevent center from becoming a hard pop.
    */
    float centerSoftener =
      smoothstep(0.016, 0.075, length(delta));

    float brokenEdge =
      0.64 +
      warpA * 0.24 +
      warpB * 0.12;

    vec2 radialDir = normalize(delta + vec2(0.0001));

    vec2 fracturedDir = normalize(
      radialDir * 0.76 +
      velocityDir * (0.08 + speed01 * 0.12) +
      tangentDir * ((warpA - 0.5) * 0.42 + (warpB - 0.5) * 0.18)
    );

    float outward = dot(fracturedDir, radialDir);
    float outwardGuard = smoothstep(-0.16, 0.64, outward);
    vec2 scatterDir = normalize(mix(radialDir, fracturedDir, outwardGuard));

    float directionalRupture =
      0.86 +
      0.14 * smoothstep(-0.55, 0.85, dot(radialDir, velocityDir));

    float bottomResponse = mix(0.55, 1.16, bottomWeight);
    float copySafe = 1.0 - copyZone * 0.66;

    float scatter =
      falloff *
      centerSoftener *
      brokenEdge *
      directionalRupture *
      stampStrength *
      bottomResponse *
      copySafe;

    scatter = clamp(scatter, 0.0, 1.0);

    /*
      Softer force.
      Previous version felt harsh because this was too high.
    */
    vec2 force =
      scatterDir *
      scatter *
      (0.28 + speed01 * 0.28 + bottomWeight * 0.16);

    return vec3(force, scatter);
  }

  void main() {
    vec3 pos = position;

    vec2 norm = position.xy / uPlaneSize + vec2(0.5);
    norm = clamp(norm, vec2(0.0), vec2(1.0));

    vec2 screenUv = vec2(norm.x, 1.0 - norm.y);
    vUv = norm;

    float bottomWeight = smoothstep(0.12, 0.98, screenUv.y);

    float seedA = hash21(position.xy * 0.17);
    float seedB = hash21(position.yx * 0.23 + 19.7);
    float seedC = hash21(position.xy * 0.071 + vec2(31.2, 11.9));
    float seedD = hash21(position.xy * 0.037 + vec2(6.9, 27.1));

    float cycle = fract(uTime / 10.1);
    float travel = mix(-0.16, 1.16, cycle);

    float activeWindow =
      smoothstep(0.024, 0.15, cycle) *
      (1.0 - smoothstep(0.87, 0.988, cycle));

    /*
      Main movement:
      horizontal broken wave descends from top to bottom.
    */
    float bendNoise =
      softNoise(vec2(
        screenUv.x * 3.2 + seedA * 1.7,
        screenUv.y * 2.4 + uTime * 0.03
      ));

    float bend =
      sin(screenUv.x * 4.9 + uTime * 0.13 + seedB * 6.283185) * 0.02 +
      sin(screenUv.x * 9.7 - uTime * 0.08 + seedC * 6.283185) * 0.008;

    bend += (bendNoise - 0.5) * 0.05;
    bend *= 0.76 + bottomWeight * 0.24;

    float waveCoord = screenUv.y + bend;
    float signedDist = waveCoord - travel;
    float bandDist = abs(signedDist);

    /*
      Copy / CTA protection.
    */
    vec2 copyDelta = (screenUv - vec2(0.76, 0.28)) / vec2(0.34, 0.3);
    float copyZone = 1.0 - smoothstep(0.42, 1.0, length(copyDelta));

    float copyCoreDamp = 1.0 - copyZone * 0.68;
    float copyHaloDamp = 1.0 - copyZone * 0.46;
    float copyMotionDamp = 1.0 - copyZone * 0.38;

    float waveCore =
      exp(-bandDist * 58.0) *
      activeWindow *
      copyCoreDamp;

    float waveHalo =
      exp(-bandDist * 9.4) *
      activeWindow *
      copyHaloDamp;

    float passedMask = 1.0 - smoothstep(-0.02, 0.04, signedDist);

    float wakeNoise =
      0.62 +
      0.38 * softNoise(vec2(
        screenUv.x * 9.0 + seedA * 2.0,
        waveCoord * 11.0 + uTime * 0.16 + seedD * 3.0
      ));

    float trailingWake =
      exp(-max(-signedDist, 0.0) * 7.8) *
      passedMask *
      activeWindow *
      wakeNoise *
      copyHaloDamp;

    float preshimmer =
      exp(-max(signedDist, 0.0) * 25.0) *
      smoothstep(0.0, 0.08, signedDist) *
      activeWindow *
      0.14 *
      copyHaloDamp;

    float settleField =
      bottomWeight *
      (0.05 + 0.03 * sin(uTime * 0.12 + screenUv.x * 4.0 + seedB * 3.0));

    float corridorNoise =
      0.74 +
      0.26 * softNoise(vec2(
        screenUv.x * 7.8 + waveCoord * 2.0,
        uTime * 0.22 + seedA * 4.0
      ));

    vec2 energyDelta = (screenUv - vec2(0.62, 0.72)) / vec2(0.4, 0.28);
    float lowerEnergyZone =
      1.0 - smoothstep(0.28, 1.0, length(energyDelta));

    float lowerBandZone =
      smoothstep(0.42, 0.76, screenUv.y) *
      (1.0 - smoothstep(0.98, 1.06, screenUv.y)) *
      smoothstep(0.16, 0.48, screenUv.x) *
      (1.0 - smoothstep(0.98, 1.16, screenUv.x));

    float signalZoneBoost =
      0.76 +
      lowerEnergyZone * 0.34 +
      lowerBandZone * 0.18 +
      bottomWeight * 0.22;

    float motionMass = clamp(
      waveCore * 0.9 +
      trailingWake * 0.52 +
      waveHalo * 0.22 +
      preshimmer * 0.18,
      0.0,
      1.0
    );

    motionMass *= corridorNoise;
    motionMass *= signalZoneBoost;
    motionMass *= copyMotionDamp;

    float visualMass = clamp(
      waveCore * 0.72 +
      trailingWake * 0.36 +
      waveHalo * 0.24 +
      settleField * 0.3,
      0.0,
      1.0
    );

    visualMass *= corridorNoise;
    visualMass *= signalZoneBoost;
    visualMass *= 1.0 - copyZone * 0.34;

    float depthMass = clamp(
      motionMass * 0.84 +
      trailingWake * 0.28 +
      bottomWeight * 0.2,
      0.0,
      1.0
    );

    float rightWeight = smoothstep(0.24, 1.0, norm.x);
    float centerWeight = 1.0 - smoothstep(0.94, 1.0, abs(norm.x - 0.58) * 1.4);
    float headlineRespect = mix(0.7, 1.0, smoothstep(0.08, 0.54, norm.x));

    float fieldMass = clamp(
      0.06 +
      rightWeight * 0.1 +
      centerWeight * 0.08 +
      bottomWeight * 0.34 +
      settleField * 0.4,
      0.0,
      1.0
    ) * headlineRespect;

    float structuralWave =
      sin(pos.x * 0.032 + uTime * 0.24 + seedA * 6.283185) * 1.0;

    float quietDepth =
      sin(pos.x * 0.014 - pos.y * 0.018 + uTime * 0.32 + seedB * 6.283185) *
      mix(0.7, 2.1, seedC);

    float microFlow =
      softNoise(vec2(
        pos.x * 0.024 + uTime * 0.03 + seedA,
        pos.y * 0.024 - uTime * 0.026 + seedB
      )) - 0.5;

    float microSide =
      softNoise(vec2(
        pos.y * 0.018 - uTime * 0.022 + seedC,
        pos.x * 0.018 + uTime * 0.028 + seedD
      )) - 0.5;

    vec4 baseClip = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    vec2 baseScreen = baseClip.xy / max(baseClip.w, 0.0001);

    /*
      Smooth live pressure.
      This fixes the choppy feel because it is continuous,
      not dependent on stamp creation.
    */
    vec3 livePressure = livePointerPressure(
      baseScreen,
      uMouse,
      uMouseVelocity,
      uMouseActive,
      copyZone,
      bottomWeight,
      seedA
    );

    /*
      Persistent scatter memory.
      Softer now: memory is residue, not the main impact.
    */
    vec2 memoryPush = vec2(0.0);
    float memoryMass = 0.0;

    for (int i = 0; i < 16; i++) {
      vec3 memoryResult = memoryScatterStamp(
        baseScreen,
        uScatterPoint[i],
        uScatterVelocity[i],
        uScatterStrength[i],
        uScatterRadius[i],
        uScatterSeed[i],
        copyZone,
        bottomWeight,
        seedB
      );

      memoryPush += memoryResult.xy;
      memoryMass += memoryResult.z * (1.0 - memoryMass * 0.4);
    }

    memoryMass = clamp(memoryMass, 0.0, 1.0);

    vec2 scatterPush = livePressure.xy + memoryPush;
    float scatterMass = clamp(livePressure.z * 0.58 + memoryMass * 0.72, 0.0, 1.0);

    vec2 velocity = vec2(uMouseVelocity.x * uAspect, uMouseVelocity.y);
    float velocitySpeed = length(velocity);
    float speed01 = smoothstep(0.006, 0.078, velocitySpeed);
    vec2 fallbackDir = normalize(vec2(0.96, -0.05));
    vec2 moveDir = normalize(mix(fallbackDir, velocity, speed01) + vec2(0.0001));

    /*
      Hover is now secondary. Scatter carries the interaction.
    */
    float hoverHead = cometHover(
      baseScreen,
      uMouse,
      uMouseVelocity,
      uMouseActive,
      copyZone,
      bottomWeight,
      0.0
    );

    float hoverTrail0 = cometHover(
      baseScreen,
      uTrailMouse0,
      uTrailVelocity0,
      uTrailStrength0,
      copyZone,
      bottomWeight,
      0.18
    );

    float hoverTrail1 = cometHover(
      baseScreen,
      uTrailMouse1,
      uTrailVelocity1,
      uTrailStrength1,
      copyZone,
      bottomWeight,
      0.38
    );

    float hoverTrail2 = cometHover(
      baseScreen,
      uTrailMouse2,
      uTrailVelocity2,
      uTrailStrength2,
      copyZone,
      bottomWeight,
      0.62
    );

    float hoverTrail3 = cometHover(
      baseScreen,
      uTrailMouse3,
      uTrailVelocity3,
      uTrailStrength3,
      copyZone,
      bottomWeight,
      0.86
    );

    float hover = clamp(
      hoverHead * 0.34 +
      hoverTrail0 * 0.24 +
      hoverTrail1 * 0.16 +
      hoverTrail2 * 0.1 +
      hoverTrail3 * 0.06,
      0.0,
      1.0
    );

    vec2 downDir = normalize(vec2(0.0, -1.0));
    vec2 sideDir = vec2(1.0, 0.0);

    vec2 signalPush =
      downDir *
      motionMass *
      (0.56 + waveCore * 0.34 + trailingWake * 0.16 + bottomWeight * 0.14);

    vec2 wakeShear =
      sideDir *
      microFlow *
      (waveHalo * 0.18 + trailingWake * 0.38);

    vec2 settlePull =
      downDir *
      fieldMass *
      bottomWeight *
      0.1;

    vec2 baseDrift =
      (sideDir * microSide * 0.14 + vec2(microFlow * 0.06, 0.0)) *
      (fieldMass * 0.46 + motionMass * 0.36);

    vec2 hoverPush =
      moveDir *
      hover *
      (0.36 + speed01 * 0.52);

    float zOffset = quietDepth;
    zOffset += structuralWave * motionMass * 0.34;
    zOffset += depthMass * (5.8 + bottomWeight * 5.4 + fieldMass * 3.8);
    zOffset += trailingWake * (0.8 + bottomWeight * 1.4);
    zOffset += hover * (0.62 + speed01 * 0.92);
    zOffset += scatterMass * (0.78 + bottomWeight * 1.55);

    pos.xy += signalPush;
    pos.xy += wakeShear;
    pos.xy += settlePull;
    pos.xy += baseDrift;
    pos.xy += hoverPush;
    pos.xy += scatterPush;

    pos.z += zOffset;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPosition = projectionMatrix * mvPosition;
    gl_Position = clipPosition;

    vPos = pos;
    vWaveCore = waveCore;
    vWaveHalo = waveHalo;
    vWake = trailingWake;
    vSignalMass = visualMass;
    vFieldMass = fieldMass;
    vHover = hover;
    vScatter = scatterMass;
    vDepth = clamp(abs(zOffset) / 14.0, 0.0, 1.0);
    vBottomWeight = bottomWeight;

    float viewDistance = max(58.0, -mvPosition.z);
    float distanceScale = clamp(uCameraZ / viewDistance, 0.9, 1.13);

    float pointBoost =
      1.0 +
      bottomWeight * 0.18 +
      fieldMass * 0.06 +
      waveHalo * 0.06 +
      waveCore * 0.22 +
      visualMass * 0.16 +
      trailingWake * 0.08 +
      hover * 0.018 +
      scatterMass * 0.08;

    gl_PointSize = uPointSize * uPixelRatio * pointBoost * distanceScale;
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform float uFade;
  uniform float uOverallOpacity;

  varying vec2 vUv;
  varying vec3 vPos;
  varying float vWaveCore;
  varying float vWaveHalo;
  varying float vWake;
  varying float vSignalMass;
  varying float vFieldMass;
  varying float vHover;
  varying float vDepth;
  varying float vBottomWeight;
  varying float vScatter;

  void main() {
    vec2 point = gl_PointCoord - vec2(0.5);
    float radius = length(point);

    float dotShape = 1.0 - smoothstep(0.12, 0.5, radius);

    float leftClear = mix(0.72, 1.0, smoothstep(0.06, 0.66, vUv.x));

    float edgeFade =
      smoothstep(0.0, 0.09, vUv.x) *
      smoothstep(0.0, 0.09, vUv.y) *
      (1.0 - smoothstep(0.91, 1.0, vUv.x)) *
      (1.0 - smoothstep(0.91, 1.0, vUv.y));

    float topCalm = 1.0 - smoothstep(0.78, 1.0, vUv.y) * 0.26;

    float breath =
      0.5 +
      0.5 * sin(uTime * 0.34 + vUv.x * 2.8 + vUv.y * 2.2);

    float micro =
      0.5 +
      0.5 * sin(uTime * 0.42 + vPos.x * 0.014 + vPos.y * 0.016);

    vec3 inkSoft = vec3(0.08, 0.074, 0.064);
    vec3 inkMid = vec3(0.128, 0.114, 0.092);
    vec3 inkHigh = vec3(0.182, 0.152, 0.104);
    vec3 brassMuted = vec3(0.476, 0.39, 0.236);
    vec3 warmBrown = vec3(0.416, 0.334, 0.242);

    vec3 color = mix(inkSoft, inkMid, vFieldMass);
    color = mix(color, inkHigh, vBottomWeight * 0.12 + vDepth * 0.08);
    color = mix(color, brassMuted, vSignalMass * 0.3 + vWaveCore * 0.18);
    color = mix(color, warmBrown, vWake * 0.12 + vHover * 0.12 + vBottomWeight * 0.08);
    color = mix(color, brassMuted, vScatter * 0.08);
    color = mix(color, inkHigh, vScatter * 0.08);

    vec2 screenUv = vec2(vUv.x, 1.0 - vUv.y);

    vec2 copyDelta = (screenUv - vec2(0.76, 0.28)) / vec2(0.34, 0.3);
    float copyZone = 1.0 - smoothstep(0.42, 1.0, length(copyDelta));

    float baseDamp = 1.0 - copyZone * 0.62;
    float signalDamp = 1.0 - copyZone * 0.52;
    float coreDamp = 1.0 - copyZone * 0.68;
    float hoverDamp = 1.0 - copyZone * 0.56;
    float wakeDamp = 1.0 - copyZone * 0.48;
    float scatterDamp = 1.0 - copyZone * 0.66;

    float baseAlpha =
      0.043 +
      vFieldMass * 0.04 +
      vBottomWeight * 0.028 +
      breath * 0.01 +
      micro * 0.004;

    float wakeAlpha = vWake * 0.056 * wakeDamp;

    float signalAlpha =
      vWaveHalo * 0.03 +
      vWaveCore * 0.15 * coreDamp +
      vSignalMass * 0.22 +
      vDepth * 0.026;

    float hoverAlpha = vHover * 0.022 * hoverDamp;

    float scatterAlpha =
      vScatter *
      (0.024 + vBottomWeight * 0.018) *
      scatterDamp;

    float alpha =
      baseAlpha * baseDamp +
      signalAlpha * signalDamp +
      wakeAlpha +
      hoverAlpha +
      scatterAlpha;

    alpha *= edgeFade;
    alpha *= leftClear;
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

    const update = () => {
      setPrefersReducedMotion(media.matches);
    };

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
  if (width < 640) return 1.52;
  if (width < 1024) return 1.84;
  return 2.08;
}

function getOverallOpacity(width) {
  if (width < 640) return 0.8;
  if (width < 1024) return 0.9;
  return 1.0;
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

function hashGrid(x, y) {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return value - Math.floor(value);
}

function createScatterStamps() {
  return Array.from({ length: SCATTER_STAMP_COUNT }, (_, index) => ({
    x: 9,
    y: 9,
    vx: 0,
    vy: 0,
    strength: 0,
    radius: SCATTER_BASE_RADIUS,
    seed: index * 19.17 + 3.41,
    age: 0,
  }));
}

function createScatterUniforms() {
  return {
    uScatterPoint: {
      value: Array.from(
        { length: SCATTER_STAMP_COUNT },
        () => new THREE.Vector2(9, 9),
      ),
    },
    uScatterVelocity: {
      value: Array.from(
        { length: SCATTER_STAMP_COUNT },
        () => new THREE.Vector2(0, 0),
      ),
    },
    uScatterStrength: {
      value: Array.from({ length: SCATTER_STAMP_COUNT }, () => 0),
    },
    uScatterRadius: {
      value: Array.from(
        { length: SCATTER_STAMP_COUNT },
        () => SCATTER_BASE_RADIUS,
      ),
    },
    uScatterSeed: {
      value: Array.from(
        { length: SCATTER_STAMP_COUNT },
        (_, index) => index * 19.17 + 3.41,
      ),
    },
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

  const cellX = world.width / Math.max(cols - 1, 1);
  const cellY = world.height / Math.max(rows - 1, 1);

  let index = 0;

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const colRatio = col / Math.max(cols - 1, 1);
      const rowRatio = row / Math.max(rows - 1, 1);

      const bottomBiased = 1 - Math.pow(1 - rowRatio, 1.65);
      const distributedRow = rowRatio * 0.42 + bottomBiased * 0.58;

      const edgeX = Math.min(colRatio, 1 - colRatio);
      const edgeY = Math.min(distributedRow, 1 - distributedRow);
      const edgeGuard = Math.min(1, Math.min(edgeX, edgeY) * 8);

      const jitterX =
        (hashGrid(col, row) - 0.5) * cellX * 0.2 * edgeGuard;
      const jitterY =
        (hashGrid(row + 17.13, col + 3.71) - 0.5) * cellY * 0.18 * edgeGuard;

      const x = (colRatio - 0.5) * world.width + jitterX;
      const y = (0.5 - distributedRow) * world.height + jitterY;

      positions[index] = x;
      positions[index + 1] = y;
      positions[index + 2] = 0;

      index += 3;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.computeBoundingSphere();

  return {
    geometry,
    world,
  };
}

function StaticSignalFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          opacity: 0.76,
          backgroundImage:
            "radial-gradient(circle at center, rgba(18, 16, 13, 0.17) 0, rgba(18, 16, 13, 0.17) 1px, transparent 1.45px)",
          backgroundSize: "15px 15px",
          WebkitMaskImage:
            "radial-gradient(ellipse at 68% 57%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.94) 50%, rgba(0,0,0,0.62) 80%, rgba(0,0,0,0) 98%)",
          maskImage:
            "radial-gradient(ellipse at 68% 57%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.94) 50%, rgba(0,0,0,0.62) 80%, rgba(0,0,0,0) 98%)",
        }}
      />
    </div>
  );
}

export default function HeroSignalField() {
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
    let rectFrameId = 0;

    let resizeObserver = null;
    let intersectionObserver = null;

    let initialized = false;
    let disposed = false;
    let running = false;
    let isVisible = true;

    let rect = null;
    let elapsedTime = 0;
    let lastFrameTime = 0;

    let scatterWriteIndex = 0;
    let lastScatterX = 9;
    let lastScatterY = 9;
    let lastScatterTime = 0;

    const isCoarsePointer =
      window.matchMedia?.("(pointer: coarse)")?.matches ?? false;

    const mouse = {
      targetX: 0,
      targetY: 0,
      currentX: 0,
      currentY: 0,

      targetVX: 0,
      targetVY: 0,
      currentVX: 0,
      currentVY: 0,

      targetActive: 0,
      currentActive: 0,

      lastX: 0,
      lastY: 0,
      lastMoveTime: 0,
      hasLastMove: false,
    };

    const trail = [
      { x: 0, y: 0, vx: 0, vy: 0, strength: 0 },
      { x: 0, y: 0, vx: 0, vy: 0, strength: 0 },
      { x: 0, y: 0, vx: 0, vy: 0, strength: 0 },
      { x: 0, y: 0, vx: 0, vy: 0, strength: 0 },
    ];

    const scatterStamps = createScatterStamps();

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

    function updateRect() {
      if (renderer?.domElement) {
        rect = renderer.domElement.getBoundingClientRect();
      } else {
        rect = container.getBoundingClientRect();
      }
    }

    function requestRectUpdate() {
      if (disposed || rectFrameId) return;

      rectFrameId = requestAnimationFrame(() => {
        rectFrameId = 0;
        updateRect();
      });
    }

    function resetTrail(x, y) {
      for (let index = 0; index < trail.length; index += 1) {
        trail[index].x = x;
        trail[index].y = y;
        trail[index].vx = 0;
        trail[index].vy = 0;
        trail[index].strength = 0;
      }
    }

    function resetMouseHistory() {
      mouse.hasLastMove = false;
      mouse.lastMoveTime = 0;
      mouse.targetVX = 0;
      mouse.targetVY = 0;
    }

    function deactivateMouse() {
      mouse.targetActive = 0;
      mouse.targetVX = 0;
      mouse.targetVY = 0;
      resetMouseHistory();
    }

    function recordScatterStamp(x, y, vx, vy) {
      const now = performance.now();
      const dx = x - lastScatterX;
      const dy = y - lastScatterY;
      const distance = Math.hypot(dx, dy);

      if (
        lastScatterTime &&
        distance < SCATTER_MIN_DISTANCE &&
        now - lastScatterTime < SCATTER_MIN_INTERVAL
      ) {
        return;
      }

      const speed = Math.hypot(vx, vy);
      const speed01 = THREE.MathUtils.clamp((speed - 0.006) / 0.15, 0, 1);

      const screenY = (1 - y) * 0.5;
      const bottomResponse = THREE.MathUtils.clamp(screenY, 0, 1);

      const stamp = scatterStamps[scatterWriteIndex];

      stamp.x = x;
      stamp.y = y;
      stamp.vx = vx;
      stamp.vy = vy;
      stamp.age = 0;
      stamp.seed = hashGrid(now * 0.013 + scatterWriteIndex, speed * 11.7);

      /*
        Softer initial strength.
        Smoothness comes from more stamps + lower force.
      */
      stamp.strength = THREE.MathUtils.clamp(
        0.18 + speed01 * 0.34 + bottomResponse * 0.1,
        0,
        0.72,
      );

      stamp.radius = THREE.MathUtils.clamp(
        SCATTER_BASE_RADIUS + speed01 * 0.045 + bottomResponse * 0.04,
        SCATTER_BASE_RADIUS,
        SCATTER_MAX_RADIUS,
      );

      scatterWriteIndex = (scatterWriteIndex + 1) % SCATTER_STAMP_COUNT;
      lastScatterX = x;
      lastScatterY = y;
      lastScatterTime = now;
    }

    function activateMouse(x, y) {
      const now = performance.now();

      if (mouse.currentActive < 0.01) {
        mouse.currentX = x;
        mouse.currentY = y;
        mouse.targetVX = 0;
        mouse.targetVY = 0;
        mouse.currentVX = 0;
        mouse.currentVY = 0;
        resetTrail(x, y);
      }

      let nextVX = mouse.targetVX;
      let nextVY = mouse.targetVY;

      if (mouse.hasLastMove) {
        const deltaMs = Math.max(12, Math.min(80, now - mouse.lastMoveTime || 16));
        const frameNormalized = 16.67 / deltaMs;

        const vx = (x - mouse.lastX) * frameNormalized;
        const vy = (y - mouse.lastY) * frameNormalized;

        nextVX = THREE.MathUtils.clamp(vx, -0.18, 0.18);
        nextVY = THREE.MathUtils.clamp(vy, -0.18, 0.18);

        mouse.targetVX = nextVX;
        mouse.targetVY = nextVY;

        recordScatterStamp(x, y, nextVX, nextVY);
      } else {
        recordScatterStamp(x, y, 0, 0);
      }

      mouse.lastX = x;
      mouse.lastY = y;
      mouse.lastMoveTime = now;
      mouse.hasLastMove = true;

      mouse.targetX = x;
      mouse.targetY = y;
      mouse.targetActive = 1;
    }

    function applySizeUniforms() {
      if (!uniforms) return;

      uniforms.uPixelRatio.value = dpr;
      uniforms.uPointSize.value = getPointSize(width);
      uniforms.uOverallOpacity.value = getOverallOpacity(width);
      uniforms.uAspect.value = getAspect(width, height);

      if (grid) {
        uniforms.uPlaneSize.value.set(grid.world.width, grid.world.height);
      }
    }

    function applyTrailUniforms() {
      if (!uniforms) return;

      uniforms.uTrailMouse0.value.set(trail[0].x, trail[0].y);
      uniforms.uTrailMouse1.value.set(trail[1].x, trail[1].y);
      uniforms.uTrailMouse2.value.set(trail[2].x, trail[2].y);
      uniforms.uTrailMouse3.value.set(trail[3].x, trail[3].y);

      uniforms.uTrailVelocity0.value.set(trail[0].vx, trail[0].vy);
      uniforms.uTrailVelocity1.value.set(trail[1].vx, trail[1].vy);
      uniforms.uTrailVelocity2.value.set(trail[2].vx, trail[2].vy);
      uniforms.uTrailVelocity3.value.set(trail[3].vx, trail[3].vy);

      uniforms.uTrailStrength0.value = trail[0].strength;
      uniforms.uTrailStrength1.value = trail[1].strength;
      uniforms.uTrailStrength2.value = trail[2].strength;
      uniforms.uTrailStrength3.value = trail[3].strength;
    }

    function applyScatterUniforms() {
      if (!uniforms) return;

      for (let index = 0; index < SCATTER_STAMP_COUNT; index += 1) {
        const stamp = scatterStamps[index];

        uniforms.uScatterPoint.value[index].set(stamp.x, stamp.y);
        uniforms.uScatterVelocity.value[index].set(stamp.vx, stamp.vy);
        uniforms.uScatterStrength.value[index] = stamp.strength;
        uniforms.uScatterRadius.value[index] = stamp.radius;
        uniforms.uScatterSeed.value[index] = stamp.seed;
      }
    }

    function updateTrail(delta) {
      const followBases = [0.00004, 0.00022, 0.0012, 0.0068];
      const strengthMultipliers = [0.82, 0.68, 0.55, 0.43];

      for (let index = 0; index < trail.length; index += 1) {
        const source =
          index === 0
            ? {
                x: mouse.currentX,
                y: mouse.currentY,
                vx: mouse.currentVX,
                vy: mouse.currentVY,
                strength: mouse.currentActive,
              }
            : trail[index - 1];

        const ease = 1 - Math.pow(followBases[index], delta);
        const velocityEase = 1 - Math.pow(followBases[index] * 0.42, delta);

        trail[index].x += (source.x - trail[index].x) * ease;
        trail[index].y += (source.y - trail[index].y) * ease;
        trail[index].vx += (source.vx - trail[index].vx) * velocityEase;
        trail[index].vy += (source.vy - trail[index].vy) * velocityEase;

        const targetStrength = source.strength * strengthMultipliers[index];
        trail[index].strength += (targetStrength - trail[index].strength) * ease;

        if (trail[index].strength < 0.0008 && mouse.targetActive === 0) {
          trail[index].strength = 0;
          trail[index].vx = 0;
          trail[index].vy = 0;
        }
      }
    }

    function updateScatterStamps(delta) {
      const strengthDecay = Math.pow(SCATTER_MEMORY_DECAY_PER_SECOND, delta);
      const velocityDecay = Math.pow(0.68, delta);

      for (let index = 0; index < SCATTER_STAMP_COUNT; index += 1) {
        const stamp = scatterStamps[index];

        stamp.age += delta;
        stamp.strength *= strengthDecay;
        stamp.vx *= velocityDecay;
        stamp.vy *= velocityDecay;

        stamp.radius = Math.min(
          SCATTER_MAX_RADIUS,
          stamp.radius + delta * 0.0025 * (0.3 + stamp.strength),
        );

        if (stamp.strength < 0.0005) {
          stamp.strength = 0;
        }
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
        uAspect: { value: getAspect(width, height) },
        uPlaneSize: {
          value: new THREE.Vector2(grid.world.width, grid.world.height),
        },

        uMouse: { value: new THREE.Vector2(0, 0) },
        uMouseVelocity: { value: new THREE.Vector2(0, 0) },
        uMouseActive: { value: 0 },

        uTrailMouse0: { value: new THREE.Vector2(0, 0) },
        uTrailMouse1: { value: new THREE.Vector2(0, 0) },
        uTrailMouse2: { value: new THREE.Vector2(0, 0) },
        uTrailMouse3: { value: new THREE.Vector2(0, 0) },

        uTrailVelocity0: { value: new THREE.Vector2(0, 0) },
        uTrailVelocity1: { value: new THREE.Vector2(0, 0) },
        uTrailVelocity2: { value: new THREE.Vector2(0, 0) },
        uTrailVelocity3: { value: new THREE.Vector2(0, 0) },

        uTrailStrength0: { value: 0 },
        uTrailStrength1: { value: 0 },
        uTrailStrength2: { value: 0 },
        uTrailStrength3: { value: 0 },

        ...createScatterUniforms(),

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

      updateRect();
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
        updateRect();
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
      updateRect();
    }

    function requestResize() {
      if (disposed || resizeFrameId) return;

      resizeFrameId = requestAnimationFrame(() => {
        resizeFrameId = 0;
        resize();
      });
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

    function animate(now) {
      if (disposed || !running || !initialized) return;

      if (!lastFrameTime) {
        lastFrameTime = now;
      }

      const delta = Math.min(0.05, Math.max(0, (now - lastFrameTime) * 0.001));
      lastFrameTime = now;
      elapsedTime += delta;

      const fadeProgress = Math.min(1, elapsedTime / 0.72);

      const positionEase = 1 - Math.pow(0.0009, delta);
      const velocityEase = 1 - Math.pow(0.00006, delta);
      const activeEase = 1 - Math.pow(0.0014, delta);
      const velocityDecay = Math.pow(0.028, delta);

      mouse.targetVX *= velocityDecay;
      mouse.targetVY *= velocityDecay;

      if (Math.abs(mouse.targetVX) < 0.00001) mouse.targetVX = 0;
      if (Math.abs(mouse.targetVY) < 0.00001) mouse.targetVY = 0;

      mouse.currentX += (mouse.targetX - mouse.currentX) * positionEase;
      mouse.currentY += (mouse.targetY - mouse.currentY) * positionEase;

      mouse.currentVX += (mouse.targetVX - mouse.currentVX) * velocityEase;
      mouse.currentVY += (mouse.targetVY - mouse.currentVY) * velocityEase;

      mouse.currentActive +=
        (mouse.targetActive - mouse.currentActive) * activeEase;

      if (mouse.currentActive < 0.001 && mouse.targetActive === 0) {
        mouse.currentActive = 0;
        mouse.currentVX = 0;
        mouse.currentVY = 0;
      }

      updateTrail(delta);
      updateScatterStamps(delta);

      uniforms.uTime.value = elapsedTime;
      uniforms.uFade.value = easeOutCubic(fadeProgress);
      uniforms.uMouse.value.set(mouse.currentX, mouse.currentY);
      uniforms.uMouseVelocity.value.set(mouse.currentVX, mouse.currentVY);
      uniforms.uMouseActive.value = mouse.currentActive;

      applyTrailUniforms();
      applyScatterUniforms();

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    }

    function handlePointerMove(event) {
      if (disposed || isCoarsePointer || event.pointerType === "touch") {
        deactivateMouse();
        return;
      }

      if (!rect) updateRect();

      if (!rect?.width || !rect?.height) {
        deactivateMouse();
        return;
      }

      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (!inside) {
        deactivateMouse();
        return;
      }

      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);

      activateMouse(x, y);
    }

    function handlePointerEnd() {
      deactivateMouse();
    }

    function handleWindowBlur() {
      deactivateMouse();
    }

    function handleVisibilityChange() {
      deactivateMouse();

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

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerleave", handlePointerEnd);
    window.addEventListener("pointerup", handlePointerEnd);
    window.addEventListener("pointercancel", handlePointerEnd);
    window.addEventListener("blur", handleWindowBlur);
    window.addEventListener("scroll", requestRectUpdate, { passive: true });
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
        {
          root: null,
          threshold: 0,
        },
      );

      intersectionObserver.observe(container);
    }

    build();

    return () => {
      disposed = true;

      stop();

      if (resizeFrameId) cancelAnimationFrame(resizeFrameId);
      if (rectFrameId) cancelAnimationFrame(rectFrameId);

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerEnd);
      window.removeEventListener("pointerup", handlePointerEnd);
      window.removeEventListener("pointercancel", handlePointerEnd);
      window.removeEventListener("blur", handleWindowBlur);
      window.removeEventListener("scroll", requestRectUpdate);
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
    return <StaticSignalFallback />;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      <div
        ref={containerRef}
        className="absolute inset-0"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse at 68% 57%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.98) 54%, rgba(0,0,0,0.68) 82%, rgba(0,0,0,0) 99%)",
          maskImage:
            "radial-gradient(ellipse at 68% 57%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.98) 54%, rgba(0,0,0,0.68) 82%, rgba(0,0,0,0) 99%)",
        }}
      />
    </div>
  );
}