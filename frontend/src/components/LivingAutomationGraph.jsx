import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './LivingAutomationGraph.css';

/* ============================================================================
 * ZELO — LIVING AUTOMATION GRAPH (/demo)
 * Persistent, scroll-responsive procedural 3D computational ecosystem.
 *
 * Visual language (distinct from /services NeuralInfrastructure):
 *   - Procedural flowing 3D computational ribbons (twisted sculpted manifolds)
 *   - Self-organising computational filaments (morphing fragmented -> coordinated)
 *   - Sculptural transformation regions (where streams converge & branch)
 *   - Translucent layered computational surfaces for spatial depth
 *   - Data transformation streams (particles shifting from scattered -> unified)
 *
 * Six persistent scroll-linked states via GSAP ScrollTrigger:
 *   1. .gl-hero     — System Formation
 *   2. #impact      — Information Processing (subtle response to calculator)
 *   3. #workflow    — Fragmented Manual -> Intelligent Orchestration
 *   4. #builder     — Workflow Construction (progressive branch formation)
 *   5. .gl-approach — Identify -> Engineer -> Improve
 *   6. .gl-final    — Fully Coordinated Ecosystem (restrained unified pulse)
 * ============================================================================ */

gsap.registerPlugin(ScrollTrigger);

function createRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function getIsLight() {
  if (typeof document === 'undefined') return false;
  return document.documentElement.dataset.theme === 'light';
}

function hasWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const c = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl')),
    );
  } catch {
    return false;
  }
}

/* ----------------------------------------------------------------------------
 * GLSL — Procedural Flowing Computational Ribbons
 * ---------------------------------------------------------------------------- */
const RIBBON_VERT = /* glsl */ `
  attribute vec3 aFragOffset;
  attribute float aRibbonGroup;
  attribute float aOrder;
  attribute float aAccent;

  uniform float uTime;
  uniform float uAwaken;
  uniform float uProcess;
  uniform float uOrchestrate;
  uniform float uConstruct;
  uniform float uEngineer;
  uniform float uImprove;
  uniform float uUnified;

  varying vec2 vUv;
  varying float vGroup;
  varying float vOrder;
  varying float vAccent;
  varying float vDist;
  varying float vFresnel;

  void main() {
    vUv = uv;
    vGroup = aRibbonGroup;
    vOrder = aOrder;
    vAccent = aAccent;

    // Smoothly morph ribbon displacement from fragmented manual state to coordinated state
    float fragFactor = 1.0 - smoothstep(0.05, 0.92, uOrchestrate);
    vec3 pos = position + aFragOffset * fragFactor;

    // Organic, restrained procedural undulation (slower on larger ribbons)
    float wavePhase = uv.x * 5.2 - uTime * (0.28 + uProcess * 0.14);
    float amp = mix(0.26, 0.11, uImprove * 0.6 + uUnified * 0.4);
    pos.y += sin(wavePhase + aOrder * 2.4) * amp * (0.35 + 0.65 * sin(uv.x * 3.14159));
    pos.z += cos(wavePhase * 0.75 + aOrder * 1.7) * amp * 0.65;

    // Builder ribbons emerge from compressed state into full spatial arc
    if (aRibbonGroup > 2.5 && aRibbonGroup < 3.5) {
      float emerg = clamp((uConstruct - aOrder * 0.25) / 0.45, 0.0, 1.0);
      pos.y -= (1.0 - emerg) * 3.6;
    }

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vDist = -mv.z;

    vec3 viewDir = normalize(-mv.xyz);
    vec3 nrm = normalize(normalMatrix * normal);
    vFresnel = pow(1.0 - abs(dot(viewDir, nrm)), 1.65);

    gl_Position = projectionMatrix * mv;
  }
`;

const RIBBON_FRAG = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uLightMode;
  uniform float uAwaken;
  uniform float uProcess;
  uniform float uOrchestrate;
  uniform float uConstruct;
  uniform float uIdentify;
  uniform float uEngineer;
  uniform float uImprove;
  uniform float uUnified;
  uniform vec3 uColorBlue;
  uniform vec3 uColorCyan;
  uniform vec3 uColorOrange;
  uniform vec3 uColorNavy;

  varying vec2 vUv;
  varying float vGroup;
  varying float vOrder;
  varying float vAccent;
  varying float vDist;
  varying float vFresnel;

  void main() {
    float reveal = 1.0;
    float energy = 0.35;

    if (vGroup < 0.5) {
      // Primary system formation ribbons
      reveal = smoothstep(0.0, 0.85, uAwaken + 0.22 - vUv.x * 0.25);
      energy = mix(0.32, 0.78, max(uAwaken * 0.5, uUnified));
    } else if (vGroup < 1.5) {
      // Processing ribbons
      reveal = 0.3 + 0.7 * smoothstep(0.0, 0.7, uProcess + uUnified * 0.5);
      energy = mix(0.22, 0.88, max(uProcess, uUnified * 0.8));
    } else if (vGroup < 2.5) {
      // Fragmented -> Orchestrated transformation ribbons
      float draw = 1.0 - smoothstep(max(0.0, uOrchestrate - 0.12), uOrchestrate + 0.02, vUv.x);
      reveal = mix(0.28, 1.0, uOrchestrate) * max(0.32, draw);
      energy = mix(0.18, 0.9, uOrchestrate);
    } else if (vGroup < 3.5) {
      // Constructed workflow branch ribbons
      float segP = clamp((uConstruct - vOrder * 0.22) / 0.35, 0.0, 1.0);
      reveal = 1.0 - smoothstep(max(0.0, segP - 0.1), segP + 0.01, vUv.x);
      energy = mix(0.15, 0.92, segP);
    } else {
      // Upper refinement ribbons (Identify -> Engineer -> Improve)
      float stage = clamp(uIdentify * 0.35 + uEngineer * 0.45 + uImprove * 0.45 + uUnified * 0.4, 0.0, 1.0);
      reveal = smoothstep(0.0, 0.7, stage - vOrder * 0.2);
      energy = mix(0.2, 0.86, stage);
    }

    if (reveal < 0.01) discard;

    // Tapered ribbon edge + longitudinal computational striations
    float edgeFade = sin(vUv.y * 3.14159265);
    float endFade = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x));
    float strata = 0.5 + 0.5 * sin(vUv.y * 28.0);
    float flow = fract(vUv.x * 1.4 - uTime * (0.14 + energy * 0.16) + vOrder * 0.37);
    float pulse = pow(max(0.0001, 1.0 - abs(flow - 0.5) * 4.0), 2.8);
    float unifiedPulse = uUnified > 0.15
      ? pow(max(0.0001, 1.0 - abs(fract(vUv.x - uTime * 0.18) - 0.5) * 3.6), 2.4) * uUnified * 0.38
      : 0.0;

    vec3 baseDark = mix(uColorBlue, uColorCyan, clamp(vFresnel * 0.65 + pulse * 0.55, 0.0, 1.0));
    vec3 baseLight = mix(uColorNavy, uColorBlue, clamp(vFresnel * 0.5 + pulse * 0.45, 0.0, 1.0));
    vec3 col = mix(baseDark, baseLight, uLightMode);
    col = mix(col, uColorOrange, vAccent * (0.35 + 0.5 * pulse) * energy);

    if (uLightMode < 0.5) {
      col += vec3(0.35, 0.75, 0.96) * (pulse + unifiedPulse) * energy * 0.28 * (1.0 - vAccent * 0.4);
    }

    float bodyAlpha = (0.075 + strata * 0.045 + vFresnel * 0.18 + (pulse + unifiedPulse) * 0.26) * energy;
    float alpha = clamp(bodyAlpha * edgeFade * endFade * reveal, 0.0, 0.72);
    float distFade = 1.0 - smoothstep(30.0, 82.0, vDist);
    alpha *= (0.25 + 0.75 * distFade);
    if (uLightMode > 0.5) alpha *= 0.78;

    gl_FragColor = vec4(col, alpha);
  }
`;

/* ----------------------------------------------------------------------------
 * GLSL — Self-Organising Computational Filaments (Morphing Geometry)
 * ---------------------------------------------------------------------------- */
const FILAMENT_VERT = /* glsl */ `
  attribute vec3 aFragPos;
  attribute float aProgress;
  attribute float aGroup;
  attribute float aOrder;
  attribute float aPhase;
  attribute float aAccent;
  attribute float aRedundant;

  uniform float uTime;
  uniform float uOrchestrate;
  uniform float uEngineer;
  uniform float uImprove;
  uniform float uUnified;

  varying float vProgress;
  varying float vGroup;
  varying float vOrder;
  varying float vPhase;
  varying float vAccent;
  varying float vRedundant;
  varying float vDist;

  void main() {
    vProgress = aProgress;
    vGroup = aGroup;
    vOrder = aOrder;
    vPhase = aPhase;
    vAccent = aAccent;
    vRedundant = aRedundant;

    // Smooth curve reorganisation from fragmented manual routes to coordinated AI topology
    float org = smoothstep(0.04, 0.94, max(uOrchestrate, uEngineer * 0.85 + uUnified * 0.4));
    vec3 pos = mix(aFragPos, position, org);

    // Subtle living breath scaled down as system becomes more optimised
    float breathAmp = mix(0.18, 0.06, uImprove * 0.7 + uUnified * 0.3);
    pos.y += sin(uTime * 0.55 + aPhase * 6.2831 + aProgress * 4.0) * breathAmp;
    pos.x += cos(uTime * 0.42 + aPhase * 4.1 + aProgress * 3.0) * breathAmp * 0.55;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const FILAMENT_FRAG = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uLightMode;
  uniform float uAwaken;
  uniform float uProcess;
  uniform float uOrchestrate;
  uniform float uConstruct;
  uniform float uIdentify;
  uniform float uEngineer;
  uniform float uImprove;
  uniform float uUnified;
  uniform vec3 uColorBlue;
  uniform vec3 uColorCyan;
  uniform vec3 uColorOrange;
  uniform vec3 uColorNavy;

  varying float vProgress;
  varying float vGroup;
  varying float vOrder;
  varying float vPhase;
  varying float vAccent;
  varying float vRedundant;
  varying float vDist;

  void main() {
    float mask = 1.0;
    float weight = 0.35;
    float speed = 0.16;

    if (vGroup < 0.5) {
      // System formation filaments
      float reveal = clamp(uAwaken * 1.15 - vOrder * 0.35, 0.0, 1.0);
      mask = 1.0 - smoothstep(max(0.0, reveal - 0.08), reveal + 0.01, vProgress);
      weight = mix(0.24, 0.74, max(uAwaken * 0.55, uUnified));
      speed = 0.12 + uProcess * 0.1 + uUnified * 0.08;
    } else if (vGroup < 1.5) {
      // Processing filaments
      weight = mix(0.14, 0.85, max(uProcess, uUnified * 0.8));
      speed = 0.15 + uProcess * 0.22;
    } else if (vGroup < 2.5) {
      // Fragmented -> Intelligent transition filaments
      float fragDash = smoothstep(0.32, 0.58, fract(vProgress * 5.0 - uTime * 0.07 + vPhase));
      mask = mix(0.28 + 0.72 * fragDash, 1.0, uOrchestrate);
      weight = mix(0.16, 0.9, uOrchestrate);
      speed = mix(0.06, 0.28, uOrchestrate);
    } else if (vGroup < 3.5) {
      // Describe -> Design newly constructed branches
      float segP = clamp((uConstruct - vOrder * 0.55) / 0.38, 0.0, 1.0);
      mask = 1.0 - smoothstep(max(0.0, segP - 0.1), segP + 0.01, vProgress);
      weight = mix(0.18, 0.92, segP);
      speed = 0.24 + uUnified * 0.1;
    } else {
      // Identify -> Engineer -> Improve topology
      float idMask = clamp(uIdentify * 1.35 - vOrder * 0.4, 0.0, 1.0);
      float engMask = clamp(uEngineer * 1.25 - vOrder * 0.25, 0.0, 1.0);
      float comb = max(idMask * 0.75, max(engMask, uUnified));
      mask = 1.0 - smoothstep(max(0.0, comb - 0.1), comb + 0.01, vProgress);
      weight = mix(0.16, 0.88, max(comb, uImprove));
      speed = 0.18 + uImprove * 0.12 + uUnified * 0.08;
    }

    // Redundant pathways gradually disappear as AI orchestration & Improve take over
    if (vRedundant > 0.5) {
      float prune = clamp(uOrchestrate * 0.65 + uImprove * 0.55 + uUnified * 0.4, 0.0, 1.0);
      mask *= (1.0 - prune * 0.92);
    }

    if (mask < 0.015) discard;

    float flow = fract(vProgress - uTime * speed + vPhase);
    float pulse = pow(max(0.0001, 1.0 - abs(flow - 0.5) * 4.4), 2.6);
    float ecoWave = uUnified > 0.2
      ? pow(max(0.0001, 1.0 - abs(fract(vProgress - uTime * 0.2) - 0.5) * 3.8), 2.2) * uUnified * 0.42
      : 0.0;

    vec3 darkCol = mix(
      mix(uColorBlue, uColorCyan, clamp(pulse * 0.82 + weight * 0.28, 0.0, 1.0)),
      uColorOrange,
      vAccent * mix(0.7, 1.0, weight)
    );
    vec3 lightCol = mix(
      mix(uColorNavy, uColorBlue, clamp(pulse * 0.72 + weight * 0.26, 0.0, 1.0)),
      uColorOrange,
      vAccent * 0.85
    );

    vec3 col = mix(darkCol, lightCol, uLightMode);
    if (uLightMode < 0.5) {
      col += vec3(0.42, 0.78, 0.98) * (pulse + ecoWave) * weight * (1.0 - vAccent * 0.45) * 0.28;
    }

    float baseAlpha = mix(0.09, 0.48, weight);
    float alpha = clamp((baseAlpha + (pulse + ecoWave) * (0.22 + weight * 0.46)) * mask, 0.0, 0.88);
    float distFade = 1.0 - smoothstep(28.0, 78.0, vDist);
    alpha *= (0.24 + 0.76 * distFade);
    if (uLightMode > 0.5) alpha *= 0.84;

    gl_FragColor = vec4(col, alpha);
  }
`;

/* ----------------------------------------------------------------------------
 * GLSL — Translucent Layered Computational Surfaces
 * ---------------------------------------------------------------------------- */
const SURFACE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uOrchestrate;
  uniform float uImprove;
  varying vec2 vUv;
  varying float vElev;
  varying float vDist;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float chaos = mix(1.0, 0.38, clamp(uOrchestrate * 0.6 + uImprove * 0.4, 0.0, 1.0));
    float w1 = sin(pos.x * 0.16 + uTime * 0.22) * cos(pos.z * 0.14 - uTime * 0.18);
    float w2 = sin((pos.x + pos.z) * 0.28 - uTime * 0.3) * 0.45 * chaos;
    pos.y += (w1 * 1.15 + w2);
    vElev = w1 + w2;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const SURFACE_FRAG = /* glsl */ `
  precision highp float;
  uniform vec3 uColor;
  uniform vec3 uAccent;
  uniform float uOpacity;
  uniform float uLightMode;
  varying vec2 vUv;
  varying float vElev;
  varying float vDist;

  void main() {
    // Organic contour lines along elevation rather than a rigid circuit grid
    float contour = abs(fract(vElev * 2.2) - 0.5);
    float line = 1.0 - smoothstep(0.0, 0.06, contour);
    float radial = smoothstep(0.52, 0.1, length(vUv - 0.5));
    vec3 col = mix(uColor, uAccent, clamp(vElev * 0.35 + 0.5, 0.0, 1.0));
    float alpha = (0.018 + line * 0.055) * radial * uOpacity;
    float distFade = 1.0 - smoothstep(32.0, 86.0, vDist);
    alpha *= distFade;
    if (uLightMode > 0.5) alpha *= 0.82;
    gl_FragColor = vec4(col, alpha);
  }
`;

/* ----------------------------------------------------------------------------
 * Procedural Geometry Builders
 * ---------------------------------------------------------------------------- */
function buildSculptedRibbonGeometry(curve, segments, widthBase, twistTurns, rng) {
  const frames = curve.computeFrenetFrames(segments, false);
  const positions = [];
  const fragOffsets = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  const p = new THREE.Vector3();
  const n = new THREE.Vector3();
  const b = new THREE.Vector3();
  const side = new THREE.Vector3();
  const surfNorm = new THREE.Vector3();

  // Smooth low-frequency fragmented displacement along the curve
  const fragPhaseA = rng() * Math.PI * 2;
  const fragPhaseB = rng() * Math.PI * 2;

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    curve.getPointAt(t, p);
    n.copy(frames.normals[i]);
    b.copy(frames.binormals[i]);

    const twist = t * Math.PI * 2 * twistTurns;
    const cosT = Math.cos(twist);
    const sinT = Math.sin(twist);

    side.copy(n).multiplyScalar(cosT).addScaledVector(b, sinT).normalize();
    surfNorm.copy(b).multiplyScalar(cosT).addScaledVector(n, -sinT).normalize();

    const taper = Math.sin(t * Math.PI);
    const halfW = widthBase * (0.28 + 0.72 * Math.pow(taper, 0.55));

    const fx = Math.sin(t * 7.5 + fragPhaseA) * 2.1 * taper;
    const fy = Math.cos(t * 6.0 + fragPhaseB) * 1.4 * taper;
    const fz = Math.sin(t * 5.0 + fragPhaseA + 1.2) * 1.3 * taper;

    // Left & right ribbon vertices
    for (let s = -1; s <= 1; s += 2) {
      positions.push(
        p.x + side.x * halfW * s,
        p.y + side.y * halfW * s,
        p.z + side.z * halfW * s,
      );
      fragOffsets.push(fx, fy, fz);
      normals.push(surfNorm.x, surfNorm.y, surfNorm.z);
      uvs.push(t, s < 0 ? 0 : 1);
    }

    if (i < segments) {
      const idx = i * 2;
      indices.push(idx, idx + 1, idx + 2, idx + 1, idx + 3, idx + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('aFragOffset', new THREE.Float32BufferAttribute(fragOffsets, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

function buildPathMetrics(pts) {
  const lens = new Float32Array(Math.max(pts.length - 1, 0));
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = pts[i].distanceTo(pts[i + 1]);
    lens[i] = l;
    total += l;
  }
  return { lens, total };
}

function samplePathInto(pts, metrics, t, out) {
  if (pts.length === 0) return out.set(0, 0, 0);
  if (pts.length === 1) return out.copy(pts[0]);
  const { lens, total } = metrics;
  const target = Math.max(0, Math.min(1, t)) * total;
  let acc = 0;
  for (let i = 0; i < lens.length; i++) {
    if (acc + lens[i] >= target || i === lens.length - 1) {
      const f = lens[i] > 0.0001 ? (target - acc) / lens[i] : 0;
      return out.lerpVectors(pts[i], pts[i + 1], f);
    }
    acc += lens[i];
  }
  return out.copy(pts[pts.length - 1]);
}

const _tanA = new THREE.Vector3();
const _tanB = new THREE.Vector3();

function pathTangentInto(pts, metrics, t, out) {
  samplePathInto(pts, metrics, Math.max(0, t - 0.015), _tanA);
  samplePathInto(pts, metrics, Math.min(1, t + 0.015), _tanB);
  out.subVectors(_tanB, _tanA);
  return out.lengthSq() > 0.00001 ? out.normalize() : out.set(1, 0, 0);
}

const PALETTES = {
  dark: {
    bg: 0x040913,
    fogDensity: 0.016,
    blue: 0x2a7fff,
    cyan: 0x4ee0f4,
    orange: 0xff8138,
    navy: 0x163158,
    dim: 0x14263f,
    surface: 0x2b74c9,
    surfaceAccent: 0x4ad6eb,
    surfaceOpacity: 1.0,
    regionShell: 0x3b8ce0,
    moteColor: 0x9cd8f8,
    moteOpacity: 0.3,
    hemiSky: 0x8cb8ef,
    hemiGround: 0x07101d,
    hemiInt: 0.85,
    keyColor: 0xd8ebff,
    keyInt: 1.35,
    ptBlue: 0x42b4ff,
    ptOrange: 0xff8038,
    ptInt: 20,
    blending: THREE.AdditiveBlending,
    exposure: 1.04,
  },
  light: {
    bg: 0xf4f6f9,
    fogDensity: 0.013,
    blue: 0x1d56b8,
    cyan: 0x0c7b99,
    orange: 0xc95218,
    navy: 0x152c4d,
    dim: 0x7389a6,
    surface: 0x4974a8,
    surfaceAccent: 0x197b9e,
    surfaceOpacity: 0.85,
    regionShell: 0x295e9e,
    moteColor: 0x2c4e76,
    moteOpacity: 0.2,
    hemiSky: 0xffffff,
    hemiGround: 0xc4d0e0,
    hemiInt: 1.25,
    keyColor: 0xfff8ee,
    keyInt: 1.2,
    ptBlue: 0x3b80de,
    ptOrange: 0xe0682c,
    ptInt: 8,
    blending: THREE.NormalBlending,
    exposure: 0.98,
  },
};

export function LivingAutomationGraph({
  leads = 500,
  uplift = 2,
  automation = 40,
  workflowStep = -1,
  blueprintReady = false,
}) {
  const rootRef = useRef(null);
  const hostRef = useRef(null);
  const signalsRef = useRef({ leads, uplift, automation, workflowStep, blueprintReady });
  const staticRenderRef = useRef(null);

  useEffect(() => {
    signalsRef.current = { leads, uplift, automation, workflowStep, blueprintReady };
    staticRenderRef.current?.();
  }, [leads, uplift, automation, workflowStep, blueprintReady]);

  useEffect(() => {
    const root = rootRef.current;
    const host = hostRef.current;
    if (!root || !host || typeof window === 'undefined') return undefined;

    if (!hasWebGL()) {
      root.classList.add('is-fallback');
      return undefined;
    }

    let disposed = false;
    let initRafId = 0;
    let rafId = 0;
    let cleanupFns = [];

    initRafId = window.requestAnimationFrame(() => {
      if (disposed) return;

      const rng = createRng(91242026);
      const vw = window.innerWidth;
      const isMobile = vw < 768;
      const isTablet = vw >= 768 && vw < 1100;
      const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      const isReduced = () => reducedQuery.matches;
      const maxDpr = isMobile ? 1.25 : isTablet ? 1.5 : 1.75;

      let isLight = getIsLight();
      let pal = isLight ? PALETTES.light : PALETTES.dark;

      // ----------------------------------------------------------------
      // Renderer / Scene / Camera
      // ----------------------------------------------------------------
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: !isMobile,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
        });
      } catch {
        root.classList.add('is-fallback');
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
      renderer.setSize(host.clientWidth || window.innerWidth, host.clientHeight || window.innerHeight);
      renderer.setClearColor(pal.bg, 1);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = pal.exposure;
      renderer.domElement.className = 'lag-canvas';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const fog = new THREE.FogExp2(pal.bg, pal.fogDensity);
      scene.fog = fog;
      scene.background = new THREE.Color(pal.bg);

      const camera = new THREE.PerspectiveCamera(
        isMobile ? 54 : 42,
        (host.clientWidth || window.innerWidth) / Math.max(host.clientHeight || window.innerHeight, 1),
        0.5,
        160,
      );
      camera.position.set(12, 7.5, 28);

      const geometries = [];
      const materials = [];
      const trackGeo = (g) => {
        geometries.push(g);
        return g;
      };
      const trackMat = (m) => {
        materials.push(m);
        return m;
      };

      // Lighting for depth & subtle specular highlights on transformation manifolds
      const hemi = new THREE.HemisphereLight(pal.hemiSky, pal.hemiGround, pal.hemiInt);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(pal.keyColor, pal.keyInt);
      keyLight.position.set(18, 28, 22);
      scene.add(keyLight);

      const ptBlue = new THREE.PointLight(pal.ptBlue, pal.ptInt, 52, 1.45);
      ptBlue.position.set(-8, 3, -6);
      scene.add(ptBlue);

      const ptOrange = new THREE.PointLight(pal.ptOrange, pal.ptInt * 0.65, 40, 1.5);
      ptOrange.position.set(9, 1, -12);
      scene.add(ptOrange);

      // Shared uniform block for ribbons & filaments
      const sharedUniforms = {
        uTime: { value: 0 },
        uLightMode: { value: isLight ? 1 : 0 },
        uAwaken: { value: 0.45 },
        uProcess: { value: 0.08 },
        uOrchestrate: { value: 0.05 },
        uConstruct: { value: 0.0 },
        uIdentify: { value: 0.0 },
        uEngineer: { value: 0.0 },
        uImprove: { value: 0.0 },
        uUnified: { value: 0.0 },
        uColorBlue: { value: new THREE.Color(pal.blue) },
        uColorCyan: { value: new THREE.Color(pal.cyan) },
        uColorOrange: { value: new THREE.Color(pal.orange) },
        uColorNavy: { value: new THREE.Color(pal.navy) },
      };

      // ----------------------------------------------------------------
      // 1. Translucent Layered Computational Surfaces
      // ----------------------------------------------------------------
      const surfGeo = trackGeo(new THREE.PlaneGeometry(74, 62, isMobile ? 28 : 48, isMobile ? 24 : 42));
      surfGeo.rotateX(-Math.PI * 0.44);

      const surfMat = trackMat(
        new THREE.ShaderMaterial({
          uniforms: {
            uTime: sharedUniforms.uTime,
            uOrchestrate: sharedUniforms.uOrchestrate,
            uImprove: sharedUniforms.uImprove,
            uLightMode: sharedUniforms.uLightMode,
            uColor: { value: new THREE.Color(pal.surface) },
            uAccent: { value: new THREE.Color(pal.surfaceAccent) },
            uOpacity: { value: pal.surfaceOpacity },
          },
          vertexShader: SURFACE_VERT,
          fragmentShader: SURFACE_FRAG,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: pal.blending,
        }),
      );

      const lowerSurface = new THREE.Mesh(surfGeo, surfMat);
      lowerSurface.position.set(0, -6.5, -14);
      scene.add(lowerSurface);

      const upperSurface = new THREE.Mesh(surfGeo, surfMat);
      upperSurface.position.set(0, 7.2, -24);
      upperSurface.rotation.z = 0.08;
      scene.add(upperSurface);

      // ----------------------------------------------------------------
      // 2. Procedural Flowing Computational Ribbons
      // ----------------------------------------------------------------
      const ribbonMat = trackMat(
        new THREE.ShaderMaterial({
          uniforms: sharedUniforms,
          vertexShader: RIBBON_VERT,
          fragmentShader: RIBBON_FRAG,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: pal.blending,
        }),
      );

      // Transformation Regions: 3 spatial convergence coordinates
      const regions = [
        { pos: new THREE.Vector3(-5.5, -1.2, -7.5), group: 1 }, // Intake / Processing
        { pos: new THREE.Vector3(0.0, 0.2, -13.5), group: 2 },  // Orchestration / Decision
        { pos: new THREE.Vector3(6.2, 2.4, -18.5), group: 4 },  // Engineering / Refinement
      ];

      const ribbonSpecs = [
        // Group 0: System Formation primary ribbons
        {
          pts: [
            new THREE.Vector3(-22, -4.5, 4),
            new THREE.Vector3(-12, -2.5, -2),
            regions[0].pos.clone(),
            regions[1].pos.clone(),
            new THREE.Vector3(14, 1.8, -21),
            new THREE.Vector3(24, 3.5, -28),
          ],
          w: 1.45,
          twist: 0.75,
          group: 0,
          order: 0.1,
          accent: 0,
        },
        {
          pts: [
            new THREE.Vector3(20, -5.2, 5),
            new THREE.Vector3(10, -2.2, -3),
            regions[0].pos.clone().add(new THREE.Vector3(1.4, -0.8, 0.5)),
            regions[1].pos.clone(),
            regions[2].pos.clone(),
            new THREE.Vector3(-12, 4.2, -26),
          ],
          w: 1.25,
          twist: -0.65,
          group: 0,
          order: 0.35,
          accent: 0,
        },
        // Group 1: Processing & Measurement ribbons
        {
          pts: [
            new THREE.Vector3(-18, 2.5, -4),
            new THREE.Vector3(-10, 0.4, -6),
            regions[0].pos.clone(),
            new THREE.Vector3(-2.5, -3.0, -11),
            regions[1].pos.clone(),
          ],
          w: 1.05,
          twist: 0.9,
          group: 1,
          order: 0.2,
          accent: 1,
        },
        // Group 2: Fragmented -> Coordinated workflow transformation ribbons
        {
          pts: [
            new THREE.Vector3(-16, -5.2, -10),
            new THREE.Vector3(-8, -3.6, -12),
            regions[1].pos.clone(),
            new THREE.Vector3(8, -1.8, -15),
            new THREE.Vector3(17, 0.4, -18),
          ],
          w: 1.15,
          twist: 1.1,
          group: 2,
          order: 0.4,
          accent: 0,
        },
        // Group 3: Describe -> Design constructed workflow branches
        {
          pts: [
            regions[0].pos.clone(),
            new THREE.Vector3(-3.2, 3.2, -9.5),
            new THREE.Vector3(2.2, 3.8, -11.5),
            regions[2].pos.clone(),
          ],
          w: 0.92,
          twist: 0.85,
          group: 3,
          order: 0.15,
          accent: 1,
        },
        // Group 4: Approach (Identify -> Engineer -> Improve) upper synthesis ribbons
        {
          pts: [
            new THREE.Vector3(-16, 4.8, -17),
            new THREE.Vector3(-6, 3.2, -16),
            regions[1].pos.clone(),
            regions[2].pos.clone(),
            new THREE.Vector3(18, 5.4, -24),
          ],
          w: 1.1,
          twist: -0.8,
          group: 4,
          order: 0.3,
          accent: 0,
        },
      ];

      const activeRibbons = isMobile ? ribbonSpecs.slice(0, 4) : ribbonSpecs;
      const ribbonSegs = isMobile ? 64 : isTablet ? 96 : 128;

      activeRibbons.forEach((spec) => {
        const curve = new THREE.CatmullRomCurve3(spec.pts);
        const geo = trackGeo(buildSculptedRibbonGeometry(curve, ribbonSegs, spec.w, spec.twist, rng));
        const vertCount = geo.attributes.position.count;
        geo.setAttribute('aRibbonGroup', new THREE.Float32BufferAttribute(new Float32Array(vertCount).fill(spec.group), 1));
        geo.setAttribute('aOrder', new THREE.Float32BufferAttribute(new Float32Array(vertCount).fill(spec.order), 1));
        geo.setAttribute('aAccent', new THREE.Float32BufferAttribute(new Float32Array(vertCount).fill(spec.accent), 1));
        const mesh = new THREE.Mesh(geo, ribbonMat);
        scene.add(mesh);
      });

      // ----------------------------------------------------------------
      // 3. Sculptural Transformation Regions (Layered Twisted Shells)
      // ----------------------------------------------------------------
      const regionShellMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: pal.regionShell,
          metalness: 0.45,
          roughness: 0.25,
          transparent: true,
          opacity: 0.22,
          wireframe: true,
          depthWrite: false,
        }),
      );
      const regionGeo = trackGeo(new THREE.TorusKnotGeometry(1.75, 0.32, isMobile ? 48 : 84, 10, 2, 3));
      const regionMeshes = regions.map((reg, idx) => {
        const m = new THREE.Mesh(regionGeo, regionShellMat);
        m.position.copy(reg.pos);
        m.scale.setScalar(0.85 + idx * 0.14);
        scene.add(m);
        return m;
      });

      // ----------------------------------------------------------------
      // 4. Self-Organising Computational Filaments + Data Stream Paths
      // ----------------------------------------------------------------
      const filamentPaths = []; // { pts, metrics, group, accent, order, phase }
      const filPos = [];
      const filFragPos = [];
      const filProgress = [];
      const filGroup = [];
      const filOrder = [];
      const filPhase = [];
      const filAccent = [];
      const filRedundant = [];

      const totalFilaments = isMobile ? 48 : isTablet ? 96 : 156;
      const segsPerFilament = isMobile ? 10 : 14;

      for (let f = 0; f < totalFilaments; f++) {
        const r = rng();
        const group = r < 0.22 ? 0 : r < 0.42 ? 1 : r < 0.68 ? 2 : r < 0.84 ? 3 : 4;
        const order = rng();
        const accent = rng() > 0.84 ? 1 : 0;
        const redundant = group === 2 && rng() > 0.55 ? 1 : 0;
        const phase = rng();

        // Coordinated (AI-organised) curve routing through transformation regions
        const regA = regions[group % regions.length].pos;
        const regB = regions[(group + 1) % regions.length].pos;

        const start = new THREE.Vector3(
          -18 + (rng() - 0.5) * 8,
          (rng() - 0.5) * 9,
          4 - rng() * 18,
        );
        const end = new THREE.Vector3(
          18 + (rng() - 0.5) * 8,
          (rng() - 0.5) * 9,
          -10 - rng() * 18,
        );

        const mid1 = regA.clone().add(new THREE.Vector3((rng() - 0.5) * 2.2, (rng() - 0.5) * 2.0, (rng() - 0.5) * 2.0));
        const mid2 = regB.clone().add(new THREE.Vector3((rng() - 0.5) * 2.2, (rng() - 0.5) * 2.0, (rng() - 0.5) * 2.0));

        const orgCurve = new THREE.CatmullRomCurve3([start, mid1, mid2, end]);

        // Fragmented (manual) curve with indirect detours & disconnected offsets
        const fragMid1 = start.clone().lerp(end, 0.32).add(new THREE.Vector3((rng() - 0.5) * 11, (rng() - 0.5) * 8, (rng() - 0.5) * 7));
        const fragMid2 = start.clone().lerp(end, 0.68).add(new THREE.Vector3((rng() - 0.5) * 11, (rng() - 0.5) * 8, (rng() - 0.5) * 7));
        const fragCurve = new THREE.CatmullRomCurve3([
          start.clone().add(new THREE.Vector3(0, (rng() - 0.5) * 3, 0)),
          fragMid1,
          fragMid2,
          end.clone().add(new THREE.Vector3(0, (rng() - 0.5) * 3, 0)),
        ]);

        const orgPts = orgCurve.getPoints(segsPerFilament);
        const fragPts = fragCurve.getPoints(segsPerFilament);

        // Store select paths for data stream particles
        if (f % 2 === 0) {
          filamentPaths.push({
            pts: orgPts,
            fragPts,
            metrics: buildPathMetrics(orgPts),
            fragMetrics: buildPathMetrics(fragPts),
            group,
            accent,
            order,
            phase,
            redundant,
          });
        }

        for (let s = 0; s < segsPerFilament; s++) {
          const t0 = s / segsPerFilament;
          const t1 = (s + 1) / segsPerFilament;
          const p0 = orgPts[s];
          const p1 = orgPts[s + 1];
          const fp0 = fragPts[s];
          const fp1 = fragPts[s + 1];

          filPos.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
          filFragPos.push(fp0.x, fp0.y, fp0.z, fp1.x, fp1.y, fp1.z);
          filProgress.push(t0, t1);
          filGroup.push(group, group);
          filOrder.push(order, order);
          filPhase.push(phase, phase);
          filAccent.push(accent, accent);
          filRedundant.push(redundant, redundant);
        }
      }

      const filamentGeo = trackGeo(new THREE.BufferGeometry());
      filamentGeo.setAttribute('position', new THREE.Float32BufferAttribute(filPos, 3));
      filamentGeo.setAttribute('aFragPos', new THREE.Float32BufferAttribute(filFragPos, 3));
      filamentGeo.setAttribute('aProgress', new THREE.Float32BufferAttribute(filProgress, 1));
      filamentGeo.setAttribute('aGroup', new THREE.Float32BufferAttribute(filGroup, 1));
      filamentGeo.setAttribute('aOrder', new THREE.Float32BufferAttribute(filOrder, 1));
      filamentGeo.setAttribute('aPhase', new THREE.Float32BufferAttribute(filPhase, 1));
      filamentGeo.setAttribute('aAccent', new THREE.Float32BufferAttribute(filAccent, 1));
      filamentGeo.setAttribute('aRedundant', new THREE.Float32BufferAttribute(filRedundant, 1));

      const filamentMat = trackMat(
        new THREE.ShaderMaterial({
          uniforms: sharedUniforms,
          vertexShader: FILAMENT_VERT,
          fragmentShader: FILAMENT_FRAG,
          transparent: true,
          depthWrite: false,
          blending: pal.blending,
        }),
      );
      const filaments = new THREE.LineSegments(filamentGeo, filamentMat);
      scene.add(filaments);

      // ----------------------------------------------------------------
      // 5. Data Transformation Streams + Atmospheric Motes
      // ----------------------------------------------------------------
      const particleCount = isMobile ? 54 : isTablet ? 104 : 168;
      const particleGeo = trackGeo(new THREE.BoxGeometry(0.09, 0.09, 0.56));
      const particleMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
      const particleMesh = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);

      const particles = Array.from({ length: particleCount }, (_, i) => {
        const pathIdx = i % filamentPaths.length;
        const fp = filamentPaths[pathIdx];
        return {
          pathIdx,
          group: fp.group,
          accent: fp.accent,
          redundant: fp.redundant,
          t: rng(),
          speed: 0.08 + rng() * 0.14,
        };
      });
      scene.add(particleMesh);

      const moteCount = isMobile ? 18 : isTablet ? 32 : 52;
      const motePos = new Float32Array(moteCount * 3);
      for (let i = 0; i < moteCount; i++) {
        motePos[i * 3] = (rng() - 0.5) * 46;
        motePos[i * 3 + 1] = -8 + rng() * 18;
        motePos[i * 3 + 2] = 4 - rng() * 34;
      }
      const moteGeo = trackGeo(new THREE.BufferGeometry());
      moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
      const moteMat = trackMat(
        new THREE.PointsMaterial({
          color: pal.moteColor,
          size: isMobile ? 0.15 : 0.12,
          transparent: true,
          opacity: pal.moteOpacity,
          depthWrite: false,
          blending: pal.blending,
        }),
      );
      const motes = new THREE.Points(moteGeo, moteMat);
      scene.add(motes);

      // ----------------------------------------------------------------
      // 6. Continuous Cinematic Camera Trajectory Across 6 States
      // ----------------------------------------------------------------
      const camCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(12.5, 7.5, 28.0),  // 01 Hero — System Formation
        new THREE.Vector3(-10.0, 4.2, 21.5), // 02 Simulator — Information Processing
        new THREE.Vector3(0.0, 2.2, 16.5),   // 03 Workflow — Fragmented -> Intelligent
        new THREE.Vector3(-5.5, 5.2, 14.0),  // 04 Builder — Workflow Construction
        new THREE.Vector3(9.5, 8.8, 18.5),   // 05 Approach — Identify -> Engineer -> Improve
        new THREE.Vector3(0.0, 6.8, 25.5),   // 06 Final CTA — Coordinated Ecosystem
      ]);

      const lookCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.5, -1.2, -9.0),
        new THREE.Vector3(-2.5, -0.8, -11.0),
        new THREE.Vector3(0.0, 0.2, -13.5),
        new THREE.Vector3(1.5, 1.8, -12.0),
        new THREE.Vector3(2.0, 1.4, -15.5),
        new THREE.Vector3(0.0, 0.4, -13.5),
      ]);

      // ----------------------------------------------------------------
      // 7. GSAP ScrollTrigger Section Hooks
      // ----------------------------------------------------------------
      const scrollState = {
        awaken: 0.42,
        process: 0.08,
        workflow: 0.0,
        construct: 0.0,
        approach: 0.0,
        unified: 0.0,
      };
      const triggers = [];
      const hook = (sel, fn) => {
        const el = document.querySelector(sel);
        if (!el) return;
        triggers.push(
          ScrollTrigger.create({
            trigger: el,
            start: 'top 84%',
            end: 'bottom 24%',
            onUpdate: (self) => fn(self.progress),
            onLeave: () => fn(1),
            onLeaveBack: () => fn(0),
          }),
        );
      };

      hook('.gl-hero', (p) => {
        scrollState.awaken = 0.42 + p * 0.58;
      });
      hook('#impact', (p) => {
        scrollState.process = p;
      });
      hook('#workflow', (p) => {
        scrollState.workflow = p;
      });
      hook('#builder', (p) => {
        scrollState.construct = p;
      });
      hook('.gl-approach', (p) => {
        scrollState.approach = p;
      });
      hook('.gl-final', (p) => {
        scrollState.unified = p;
      });

      let globalScroll = 0;
      const updateGlobalScroll = () => {
        const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        globalScroll = Math.max(0, Math.min(1, window.scrollY / max));
      };
      updateGlobalScroll();
      const onScroll = () => {
        updateGlobalScroll();
        if (isReduced()) renderFrame(0.016, true);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 420);

      // ----------------------------------------------------------------
      // Theme Synchronization
      // ----------------------------------------------------------------
      const applyTheme = () => {
        isLight = getIsLight();
        pal = isLight ? PALETTES.light : PALETTES.dark;

        fog.color.setHex(pal.bg);
        fog.density = pal.fogDensity;
        scene.background.setHex(pal.bg);
        renderer.setClearColor(pal.bg, 1);
        renderer.toneMappingExposure = pal.exposure;

        hemi.color.setHex(pal.hemiSky);
        hemi.groundColor.setHex(pal.hemiGround);
        hemi.intensity = pal.hemiInt;
        keyLight.color.setHex(pal.keyColor);
        keyLight.intensity = pal.keyInt;
        ptBlue.color.setHex(pal.ptBlue);
        ptBlue.intensity = pal.ptInt;
        ptOrange.color.setHex(pal.ptOrange);
        ptOrange.intensity = pal.ptInt * 0.65;

        sharedUniforms.uLightMode.value = isLight ? 1 : 0;
        sharedUniforms.uColorBlue.value.setHex(pal.blue);
        sharedUniforms.uColorCyan.value.setHex(pal.cyan);
        sharedUniforms.uColorOrange.value.setHex(pal.orange);
        sharedUniforms.uColorNavy.value.setHex(pal.navy);

        ribbonMat.blending = pal.blending;
        ribbonMat.needsUpdate = true;
        filamentMat.blending = pal.blending;
        filamentMat.needsUpdate = true;

        surfMat.uniforms.uColor.value.setHex(pal.surface);
        surfMat.uniforms.uAccent.value.setHex(pal.surfaceAccent);
        surfMat.uniforms.uOpacity.value = pal.surfaceOpacity;
        surfMat.blending = pal.blending;
        surfMat.needsUpdate = true;

        regionShellMat.color.setHex(pal.regionShell);
        moteMat.color.setHex(pal.moteColor);
        moteMat.opacity = pal.moteOpacity;
        moteMat.blending = pal.blending;
        moteMat.needsUpdate = true;
      };

      const themeObserver = new MutationObserver((muts) => {
        for (const m of muts) {
          if (m.attributeName === 'data-theme') {
            applyTheme();
            if (isReduced()) renderFrame(0.016, true);
          }
        }
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme'],
      });

      // Desktop-only subtle pointer parallax
      let px = 0;
      let py = 0;
      let spx = 0;
      let spy = 0;
      const onPointerMove = (e) => {
        if (isMobile || isReduced()) return;
        px = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
        py = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const onResize = () => {
        if (disposed) return;
        const w = host.clientWidth || window.innerWidth;
        const h = Math.max(host.clientHeight || window.innerHeight, 1);
        const nowMob = w < 768;
        camera.fov = nowMob ? 54 : 42;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, nowMob ? 1.25 : maxDpr));
        renderer.setSize(w, h);
        updateGlobalScroll();
        ScrollTrigger.refresh();
        if (isReduced()) renderFrame(0.016, true);
      };
      const resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(host);
      window.addEventListener('resize', onResize, { passive: true });

      const onContextLost = (e) => {
        e.preventDefault();
        root.classList.remove('is-ready');
        root.classList.add('is-fallback');
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };
      const onContextRestored = () => {
        root.classList.remove('is-fallback');
        root.classList.add('is-ready');
        applyTheme();
        if (!isReduced() && !document.hidden) startLoop();
        else renderFrame(0.016, true);
      };
      renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);
      renderer.domElement.addEventListener('webglcontextrestored', onContextRestored, false);

      const onVisibility = () => {
        if (document.hidden) {
          if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        } else if (!isReduced() && !disposed) {
          lastTime = performance.now();
          startLoop();
        }
      };
      document.addEventListener('visibilitychange', onVisibility);

      // ----------------------------------------------------------------
      // Frame Loop (zero per-frame allocations)
      // ----------------------------------------------------------------
      const camPos = new THREE.Vector3();
      const lookPos = new THREE.Vector3();
      const pktPos = new THREE.Vector3();
      const pktFragPos = new THREE.Vector3();
      const pktTan = new THREE.Vector3();
      const dummy = new THREE.Object3D();
      const quat = new THREE.Quaternion();
      const zAxis = new THREE.Vector3(0, 0, 1);

      const cBlue = new THREE.Color();
      const cCyan = new THREE.Color();
      const cOrange = new THREE.Color();
      const cDim = new THREE.Color();
      const cOut = new THREE.Color();

      let sAwaken = 0.42;
      let sProcess = 0.08;
      let sOrch = 0.05;
      let sConstruct = 0.0;
      let sIdentify = 0.0;
      let sEngineer = 0.0;
      let sImprove = 0.0;
      let sUnified = 0.0;
      let elapsed = 0;
      let lastTime = performance.now();

      function renderFrame(dt, snap = false) {
        const damp = snap ? 1 : 1 - Math.exp(-dt * 3.2);
        const fast = snap ? 1 : 1 - Math.exp(-dt * 5.4);

        const sig = signalsRef.current;
        const leadNorm = Math.max(0, Math.min(1, (sig.leads - 50) / 4950));
        const calcEnergy = Math.max(
          0,
          Math.min(1, (sig.automation / 90) * 0.45 + (sig.uplift / 10) * 0.3 + leadNorm * 0.25),
        );
        const wfBoost = sig.workflowStep >= 0 ? (sig.workflowStep + 1) / 5 : 0;

        const tAwaken = isReduced() ? 1 : Math.min(1, Math.max(scrollState.awaken, 0.42 + globalScroll * 2.2));
        const tProcess = Math.min(1, scrollState.process * 0.72 + calcEnergy * 0.4);
        const tOrch = Math.min(1, Math.max(wfBoost, scrollState.workflow * 1.15 - 0.06, globalScroll > 0.54 ? 0.96 : 0));
        const tConstruct = Math.min(1, Math.max(sig.blueprintReady ? 1 : 0, scrollState.construct * 1.16, globalScroll > 0.72 ? 1 : 0));

        // State 5: Identify -> Engineer -> Improve sub-states
        const appP = Math.max(scrollState.approach, scrollState.unified);
        const tIdentify = Math.min(1, appP / 0.36);
        const tEngineer = Math.max(0, Math.min(1, (appP - 0.28) / 0.4));
        const tImprove = Math.max(0, Math.min(1, (appP - 0.62) / 0.38));
        const tUnified = Math.max(scrollState.unified, globalScroll > 0.88 ? (globalScroll - 0.88) / 0.12 : 0);

        sAwaken += (tAwaken - sAwaken) * damp;
        sProcess += (tProcess - sProcess) * damp;
        sOrch += (tOrch - sOrch) * damp;
        sConstruct += (tConstruct - sConstruct) * damp;
        sIdentify += (tIdentify - sIdentify) * damp;
        sEngineer += (tEngineer - sEngineer) * damp;
        sImprove += (tImprove - sImprove) * damp;
        sUnified += (tUnified - sUnified) * damp;

        spx += (px - spx) * fast;
        spy += (py - spy) * fast;

        // Smooth camera travel & subtle environmental drift
        camCurve.getPointAt(globalScroll, camPos);
        lookCurve.getPointAt(globalScroll, lookPos);
        camPos.x += spx * 1.35 + (snap ? 0 : Math.sin(elapsed * 0.16) * 0.28);
        camPos.y += -spy * 0.75 + (snap ? 0 : Math.cos(elapsed * 0.2) * 0.2);
        camera.position.copy(camPos);
        camera.lookAt(lookPos);

        // Update shared shader uniforms
        sharedUniforms.uTime.value = elapsed;
        sharedUniforms.uAwaken.value = sAwaken;
        sharedUniforms.uProcess.value = sProcess;
        sharedUniforms.uOrchestrate.value = sOrch;
        sharedUniforms.uConstruct.value = sConstruct;
        sharedUniforms.uIdentify.value = sIdentify;
        sharedUniforms.uEngineer.value = sEngineer;
        sharedUniforms.uImprove.value = sImprove;
        sharedUniforms.uUnified.value = sUnified;

        // Slow structural transformation on the 3 convergence regions
        regionMeshes.forEach((rm, idx) => {
          rm.rotation.x = elapsed * (0.05 + idx * 0.015);
          rm.rotation.y = elapsed * (0.08 - idx * 0.02) + sOrch * 0.6;
          const active = idx === 0 ? sProcess : idx === 1 ? sOrch : Math.max(sConstruct, sEngineer);
          const sc = 0.78 + active * 0.34 + sUnified * 0.12;
          rm.scale.setScalar(sc);
        });

        // Subtle local light movement
        ptBlue.position.x = -8 + Math.sin(elapsed * 0.22) * 3.0;
        ptBlue.position.y = 2.5 + sEngineer * 3.0;
        ptOrange.position.x = 9 + Math.cos(elapsed * 0.18) * 2.5;
        ptOrange.position.z = -10 - sConstruct * 4.0;

        // Update data transformation stream particles along morphing filament paths
        cBlue.setHex(pal.blue);
        cCyan.setHex(pal.cyan);
        cOrange.setHex(pal.orange);
        cDim.setHex(pal.dim);

        const orgMorph = Math.max(sOrch, sEngineer * 0.85 + sUnified * 0.4);
        const prune = Math.min(1, sOrch * 0.65 + sImprove * 0.55 + sUnified * 0.4);

        for (let i = 0; i < particleCount; i++) {
          const p = particles[i];
          const fp = filamentPaths[p.pathIdx];

          let act = 0.24 + sAwaken * 0.45 + sUnified * 0.4;
          let speedMult = 0.65 + sProcess * 0.75 + sUnified * 0.25;

          if (fp.group === 1) {
            act = 0.18 + sProcess * 0.82;
            speedMult = 0.65 + sProcess * 0.95;
          } else if (fp.group === 2) {
            act = Math.max(0.14, sOrch);
            speedMult = 0.35 + sOrch * 1.05;
          } else if (fp.group === 3) {
            act = sConstruct;
            speedMult = 0.8 + sUnified * 0.25;
          } else if (fp.group === 4) {
            act = Math.max(sIdentify * 0.6, sEngineer, sImprove);
          }

          if (p.redundant) {
            act *= 1 - prune * 0.95;
          }

          if (!snap) {
            p.t = (p.t + p.speed * speedMult * dt) % 1;
          }

          samplePathInto(fp.pts, fp.metrics, p.t, pktPos);
          if (orgMorph < 0.99) {
            samplePathInto(fp.fragPts, fp.fragMetrics, p.t, pktFragPos);
            pktPos.lerpVectors(pktFragPos, pktPos, orgMorph);
          }
          pathTangentInto(fp.pts, fp.metrics, p.t, pktTan);
          quat.setFromUnitVectors(zAxis, pktTan);

          const scale = act < 0.1 ? 0.001 : 0.6 + act * 0.58;
          dummy.position.copy(pktPos);
          dummy.quaternion.copy(quat);
          dummy.scale.set(scale, scale, scale * (0.85 + sOrch * 0.45));
          dummy.updateMatrix();
          particleMesh.setMatrixAt(i, dummy.matrix);

          if (p.accent) {
            cOut.copy(cDim).lerp(cOrange, Math.min(1, act));
          } else {
            cOut.copy(cDim).lerp(act > 0.5 ? cCyan : cBlue, Math.min(1, act));
          }
          particleMesh.setColorAt(i, cOut);
        }
        particleMesh.instanceMatrix.needsUpdate = true;
        if (particleMesh.instanceColor) particleMesh.instanceColor.needsUpdate = true;

        // Very slow atmospheric mote drift
        motes.position.y = Math.sin(elapsed * 0.14) * 0.35;

        renderer.render(scene, camera);
      }

      const tick = (now) => {
        if (disposed || document.hidden) return;
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        elapsed += dt;
        renderFrame(dt, false);
        rafId = window.requestAnimationFrame(tick);
      };

      const startLoop = () => {
        if (rafId || disposed || isReduced()) return;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      };

      staticRenderRef.current = () => {
        if (disposed || !isReduced()) return;
        renderFrame(0.016, true);
      };

      const onReducedChange = () => {
        if (disposed) return;
        if (isReduced()) {
          if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
          renderFrame(0.016, true);
        } else if (!document.hidden) {
          startLoop();
        }
      };
      reducedQuery.addEventListener('change', onReducedChange);

      renderFrame(0.016, true);
      root.classList.add('is-ready');
      if (!isReduced()) startLoop();

      cleanupFns.push(() => {
        staticRenderRef.current = null;
        window.clearTimeout(refreshTimer);
        if (rafId) window.cancelAnimationFrame(rafId);
        triggers.forEach((tr) => tr.kill());
        themeObserver.disconnect();
        resizeObserver.disconnect();
        reducedQuery.removeEventListener('change', onReducedChange);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVisibility);
        renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        renderer.dispose();
        if (renderer.domElement.parentNode === host) {
          host.removeChild(renderer.domElement);
        }
      });
    });

    return () => {
      disposed = true;
      if (initRafId) window.cancelAnimationFrame(initRafId);
      cleanupFns.forEach((fn) => fn());
      cleanupFns = [];
    };
  }, []);

  return (
    <div className="lag-root" ref={rootRef} aria-hidden="true">
      <div className="lag-fallback" />
      <div className="lag-canvas-host" ref={hostRef} />
      <div className="lag-scrim" />
    </div>
  );
}

export default LivingAutomationGraph;
