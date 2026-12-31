import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ComputationalEcosystem.css';

/* ============================================================================
 * ZELO — COMPUTATIONAL ECOSYSTEM (/demo)
 * Monumental terraced computational facility & modular orchestration hall.
 * Visually distinct from /services (NeuralInfrastructure PCB corridor).
 *
 * Five layers:
 *   A. Computational Architecture — Cantilevered multi-level slabs, structural
 *      load-bearing pylons, bridge girders & recessed facility louvers.
 *   B. Processing Modules — Multi-part machined chamber units (chassis,
 *      recessed illuminated core bay, overhanging heatsink hood) organized
 *      into functional arrays including an animated rising assembly sequence.
 *   C. Data Channels — Physical 3D rectangular transport conduits (translucent
 *      sleeves + GLSL animated energy core ribbons), NOT flat circuit lines.
 *   D. Information Movement — Elongated optical packets physically entering,
 *      traversing, and exiting processing modules + restrained convection motes.
 *   E. Atmospheric Depth — Theme-aware PBR lighting, specular metallic sheen,
 *      soft depth fog, volumetric light curtains & minimal state indicator.
 * ============================================================================ */

gsap.registerPlugin(ScrollTrigger);

const STATE_LABELS = [
  '01 // AWAKENING',
  '02 // PROCESSING',
  '03 // ORCHESTRATION',
  '04 // CONSTRUCTION',
  '05 // REFINEMENT',
  '06 // UNIFIED SYSTEM',
];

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
 * GLSL — Animated 3D Data Channel Energy Core Shader
 * Drives physical rectangular channel ribbons running between processing modules
 * Channel groups:
 *   0 = primary intake/backbone channels (Hero -> all)
 *   1 = measurement/analytics processing channels (#impact)
 *   2 = silo-to-orchestration transfer channels (#workflow)
 *   3 = newly engineered workflow assembly channels (#builder)
 *   4 = upper refinement & ecosystem cross-links (.gl-approach -> Final)
 * ---------------------------------------------------------------------------- */
const CHANNEL_VERT = /* glsl */ `
  attribute float aProgress;
  attribute float aGroup;
  attribute float aPhase;
  attribute float aAccent;
  attribute float aOrder;

  varying float vProgress;
  varying float vGroup;
  varying float vPhase;
  varying float vAccent;
  varying float vOrder;
  varying float vDist;

  void main() {
    vProgress = aProgress;
    vGroup = aGroup;
    vPhase = aPhase;
    vAccent = aAccent;
    vOrder = aOrder;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const CHANNEL_FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uLightMode;
  uniform float uAwaken;
  uniform float uProcess;
  uniform float uOrchestrate;
  uniform float uConstruct;
  uniform float uRefine;
  uniform float uUnified;
  uniform vec3 uColorBlue;
  uniform vec3 uColorCyan;
  uniform vec3 uColorOrange;
  uniform vec3 uColorNavy;

  varying float vProgress;
  varying float vGroup;
  varying float vPhase;
  varying float vAccent;
  varying float vOrder;
  varying float vDist;

  void main() {
    float mask = 1.0;
    float weight = 0.35;
    float speed = 0.16;

    if (vGroup < 0.5) {
      weight = mix(0.24, 0.72, max(uAwaken * 0.55, uUnified));
      speed = 0.12 + uProcess * 0.12 + uUnified * 0.08;
    } else if (vGroup < 1.5) {
      weight = mix(0.14, 0.85, max(uProcess, uUnified * 0.82));
      speed = 0.14 + uProcess * 0.24;
    } else if (vGroup < 2.5) {
      float fragDash = smoothstep(0.38, 0.58, fract(vProgress * 4.5 - uTime * 0.06));
      float draw = 1.0 - smoothstep(max(0.0, uOrchestrate - 0.08), uOrchestrate + 0.001, vProgress);
      mask = mix(0.26 * fragDash, 1.0, uOrchestrate) * max(0.24, draw);
      weight = mix(0.12, 0.9, uOrchestrate);
      speed = mix(0.05, 0.3, uOrchestrate);
    } else if (vGroup < 3.5) {
      float startT = vOrder * 0.16;
      float segP = clamp((uConstruct - startT) / 0.24, 0.0, 1.0);
      mask = 1.0 - smoothstep(max(0.0, segP - 0.1), segP + 0.001, vProgress);
      weight = mix(0.2, 0.92, segP);
      speed = 0.26 + uUnified * 0.1;
    } else {
      float rev = clamp(uRefine * 1.3 - vOrder * 0.25, 0.0, 1.0);
      mask = 1.0 - smoothstep(max(0.0, rev - 0.08), rev + 0.001, vProgress);
      weight = mix(0.18, 0.86, max(uRefine, uUnified));
      speed = 0.18 + uUnified * 0.12;
    }

    if (mask < 0.01) discard;

    // Smooth coordinated traveling pulse
    float flow = fract(vProgress - uTime * speed + vPhase);
    float pulse = pow(max(0.0001, 1.0 - abs(flow - 0.5) * 4.2), 2.6);
    float ecoWave = uUnified > 0.2 ? pow(max(0.0001, 1.0 - abs(fract(vProgress - uTime * 0.22) - 0.5) * 3.8), 2.2) * uUnified * 0.45 : 0.0;

    vec3 darkCol = mix(
      mix(uColorBlue, uColorCyan, clamp(pulse * 0.82 + weight * 0.28, 0.0, 1.0)),
      uColorOrange,
      vAccent * mix(0.75, 1.0, weight)
    );
    vec3 lightCol = mix(
      mix(uColorNavy, uColorBlue, clamp(pulse * 0.72 + weight * 0.26, 0.0, 1.0)),
      uColorOrange,
      vAccent * 0.88
    );

    vec3 col = mix(darkCol, lightCol, uLightMode);
    if (uLightMode < 0.5) {
      col += vec3(0.45, 0.78, 0.98) * (pulse + ecoWave) * weight * (1.0 - vAccent * 0.45) * 0.32;
    }

    float baseAlpha = mix(0.12, 0.58, weight);
    float alpha = clamp((baseAlpha + (pulse + ecoWave) * (0.24 + weight * 0.48)) * mask, 0.0, 0.94);
    float distFade = 1.0 - smoothstep(28.0, 74.0, vDist);
    alpha *= (0.28 + 0.72 * distFade);
    if (uLightMode > 0.5) alpha *= 0.86;

    gl_FragColor = vec4(col, alpha);
  }
`;

/* ----------------------------------------------------------------------------
 * GLSL — Subtle Volumetric Atmospheric Curtain Shader
 * ---------------------------------------------------------------------------- */
const CURTAIN_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CURTAIN_FRAG = /* glsl */ `
  precision highp float;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float xF = sin(vUv.x * 3.14159265);
    float yF = pow(max(0.0001, 1.0 - vUv.y), 1.5) * smoothstep(0.0, 0.24, vUv.y);
    gl_FragColor = vec4(uColor, xF * xF * yF * uOpacity);
  }
`;

/* ----------------------------------------------------------------------------
 * Geometry Builder: Rectangular 3D Data Channel Strip / Sleeve Segments
 * ---------------------------------------------------------------------------- */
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

/* Stepped industrial routing between processing modules */
function routeConduit(a, b, lift = 0) {
  const midX = (a.x + b.x) * 0.5;
  const midZ = (a.z + b.z) * 0.5;
  if (Math.abs(a.y - b.y) > 1.2) {
    const yMid = Math.max(a.y, b.y) + lift;
    return [
      a.clone(),
      new THREE.Vector3(a.x, yMid, a.z),
      new THREE.Vector3(midX, yMid, midZ),
      new THREE.Vector3(b.x, yMid, b.z),
      b.clone(),
    ];
  }
  return [
    a.clone(),
    new THREE.Vector3(midX, a.y + lift, a.z),
    new THREE.Vector3(midX, b.y + lift, b.z),
    b.clone(),
  ];
}

/* Theme palettes — crisp industrial graphite/navy vs warm alabaster/slate */
const PALETTES = {
  dark: {
    bg: 0x050a14,
    fogDensity: 0.017,
    slab: 0x111a2a,
    chassis: 0x19253a,
    trim: 0x3e5270,
    glass: 0x3b6fa3,
    glassOpacity: 0.24,
    blue: 0x2d80ff,
    cyan: 0x52d6eb,
    orange: 0xff8138,
    navy: 0x142b4c,
    dim: 0x182b44,
    hemiSky: 0x8cb8ef,
    hemiGround: 0x09111f,
    hemiInt: 0.9,
    keyColor: 0xdbeaff,
    keyInt: 1.7,
    rimColor: 0x3b96f0,
    rimInt: 1.0,
    ptBlue: 0x45b8ff,
    ptOrange: 0xff8138,
    ptInt: 24,
    curtainBlue: 0x2e8ad6,
    curtainOrange: 0xff7b38,
    curtainOpacity: 0.085,
    moteColor: 0x9cd4f5,
    moteOpacity: 0.28,
    blending: THREE.AdditiveBlending,
    exposure: 1.04,
  },
  light: {
    bg: 0xf4f6f9,
    fogDensity: 0.014,
    slab: 0xd9e1ec,
    chassis: 0x263954,
    trim: 0x7b90ab,
    glass: 0x5280b2,
    glassOpacity: 0.22,
    blue: 0x1e56b8,
    cyan: 0x0d7b99,
    orange: 0xc95218,
    navy: 0x183052,
    dim: 0x6f85a1,
    hemiSky: 0xffffff,
    hemiGround: 0xc4d0e0,
    hemiInt: 1.35,
    keyColor: 0xfff8ee,
    keyInt: 1.45,
    rimColor: 0x8fb8ea,
    rimInt: 0.72,
    ptBlue: 0x3b80de,
    ptOrange: 0xe0682c,
    ptInt: 9,
    curtainBlue: 0x7aa8de,
    curtainOrange: 0xe5905c,
    curtainOpacity: 0.055,
    moteColor: 0x2e5078,
    moteOpacity: 0.2,
    blending: THREE.NormalBlending,
    exposure: 0.98,
  },
};

export function ComputationalEcosystem({
  uplift = 2,
  automation = 40,
  workflowStep = -1,
  blueprintReady = false,
}) {
  const rootRef = useRef(null);
  const hostRef = useRef(null);
  const stateLabelRef = useRef(null);
  const signalsRef = useRef({ uplift, automation, workflowStep, blueprintReady });
  const staticRenderRef = useRef(null);

  useEffect(() => {
    signalsRef.current = { uplift, automation, workflowStep, blueprintReady };
    staticRenderRef.current?.();
  }, [uplift, automation, workflowStep, blueprintReady]);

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

      const rng = createRng(8842026);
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
      renderer.domElement.className = 'ce-canvas';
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
        150,
      );
      camera.position.set(14, 9.5, 29);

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

      // Shared PBR Materials
      const slabMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: pal.slab,
          metalness: 0.58,
          roughness: 0.44,
        }),
      );
      const chassisMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: pal.chassis,
          metalness: 0.72,
          roughness: 0.34,
        }),
      );
      const trimMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: pal.trim,
          metalness: 0.84,
          roughness: 0.24,
        }),
      );
      const glassSleeveMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: pal.glass,
          metalness: 0.12,
          roughness: 0.18,
          transparent: true,
          opacity: pal.glassOpacity,
          depthWrite: false,
        }),
      );
      const coreGlowMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          toneMapped: false,
        }),
      );

      // ----------------------------------------------------------------
      // Layer E — Lighting Rig
      // ----------------------------------------------------------------
      const hemi = new THREE.HemisphereLight(pal.hemiSky, pal.hemiGround, pal.hemiInt);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(pal.keyColor, pal.keyInt);
      keyLight.position.set(22, 34, 20);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(pal.rimColor, pal.rimInt);
      rimLight.position.set(-28, 14, -24);
      scene.add(rimLight);

      const ptBlue = new THREE.PointLight(pal.ptBlue, pal.ptInt, 54, 1.45);
      ptBlue.position.set(-9, 3.5, 0);
      scene.add(ptBlue);

      const ptOrange = new THREE.PointLight(pal.ptOrange, pal.ptInt * 0.72, 42, 1.5);
      ptOrange.position.set(10, 1.5, -2);
      scene.add(ptOrange);

      // Subtle atmospheric depth curtains behind the facility decks
      const curtainGeo = trackGeo(new THREE.PlaneGeometry(34, 28));
      const curtainBlueMat = trackMat(
        new THREE.ShaderMaterial({
          uniforms: {
            uColor: { value: new THREE.Color(pal.curtainBlue) },
            uOpacity: { value: pal.curtainOpacity },
          },
          vertexShader: CURTAIN_VERT,
          fragmentShader: CURTAIN_FRAG,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: pal.blending,
        }),
      );
      const curtainOrangeMat = trackMat(
        new THREE.ShaderMaterial({
          uniforms: {
            uColor: { value: new THREE.Color(pal.curtainOrange) },
            uOpacity: { value: pal.curtainOpacity * 0.7 },
          },
          vertexShader: CURTAIN_VERT,
          fragmentShader: CURTAIN_FRAG,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: pal.blending,
        }),
      );

      const curtainL = new THREE.Mesh(curtainGeo, curtainBlueMat);
      curtainL.position.set(-14, 2, -26);
      curtainL.rotation.y = 0.25;
      scene.add(curtainL);

      const curtainR = new THREE.Mesh(curtainGeo, curtainOrangeMat);
      curtainR.position.set(15, 0, -30);
      curtainR.rotation.y = -0.22;
      scene.add(curtainR);

      // ----------------------------------------------------------------
      // Layer A — Monumental Terraced Computational Architecture
      // ----------------------------------------------------------------
      const unitBox = trackGeo(new THREE.BoxGeometry(1, 1, 1));
      const dummy = new THREE.Object3D();

      const slabRecords = [];
      const trimRecords = [];

      const pushSlab = (x, y, z, w, h, d, ry = 0) => {
        dummy.position.set(x, y, z);
        dummy.rotation.set(0, ry, 0);
        dummy.scale.set(w, h, d);
        dummy.updateMatrix();
        slabRecords.push(dummy.matrix.clone());

        // Crisp metallic lip edge trim on top front edge
        dummy.position.set(x, y + h * 0.5 + 0.04, z + d * 0.48);
        dummy.scale.set(w * 0.99, 0.09, 0.18);
        dummy.updateMatrix();
        trimRecords.push(dummy.matrix.clone());
      };

      // Three monumental terraced architectural decks
      pushSlab(-11.5, -8.8, -2, 22, 1.3, 18); // Lower intake deck left
      pushSlab(11.5, -8.8, -4, 22, 1.3, 18); // Lower intake deck right
      pushSlab(0, -10.8, -8, 48, 1.6, 26); // Deep foundation plinth

      pushSlab(-13.5, -2.6, -12, 17, 1.0, 16); // Mid processing wing left
      pushSlab(13.5, -2.6, -12, 17, 1.0, 16); // Mid processing wing right
      pushSlab(0, -3.2, -16, 12, 0.9, 10); // Central orchestration bridge deck

      pushSlab(-10.5, 4.8, -20, 19, 0.95, 11); // Upper refinement terrace left
      pushSlab(10.5, 4.8, -20, 19, 0.95, 11); // Upper refinement terrace right

      // Cantilevered deep facility horizon louver bays (creates enormous scale)
      const louverCount = isMobile ? 4 : isTablet ? 6 : 10;
      for (let i = 0; i < louverCount; i++) {
        const x = (i - (louverCount - 1) * 0.5) * 6.8;
        const h = 16 + (i % 3) * 7.5;
        pushSlab(x, -12 + h * 0.5, -34 - (i % 2) * 5, 3.2, h, 3.6);
      }

      // Vertical load-bearing structural pylons anchoring all terraces
      const pylonCoords = [
        [-19, -4, -5], [19, -4, -5], [-19, -3, -17], [19, -3, -17],
        [-7.5, -6, -12], [7.5, -6, -12], [-10, 1, -22], [10, 1, -22],
      ];
      pylonCoords.forEach(([x, y, z]) => {
        pushSlab(x, y, z, 1.15, 22, 1.15);
      });

      // Overhead cross-hall bridge girders
      pushSlab(0, 7.6, -20, 38, 0.6, 0.95);
      pushSlab(0, 1.6, -15.5, 26, 0.5, 0.85);

      const slabMesh = new THREE.InstancedMesh(unitBox, slabMat, slabRecords.length);
      slabRecords.forEach((m, i) => slabMesh.setMatrixAt(i, m));
      slabMesh.instanceMatrix.needsUpdate = true;
      scene.add(slabMesh);

      const archTrimMesh = new THREE.InstancedMesh(unitBox, trimMat, trimRecords.length);
      trimRecords.forEach((m, i) => archTrimMesh.setMatrixAt(i, m));
      archTrimMesh.instanceMatrix.needsUpdate = true;
      scene.add(archTrimMesh);

      // ----------------------------------------------------------------
      // Layer B — Multi-Part Modular Processing Units
      // ----------------------------------------------------------------
      const modules = []; // { basePos, size, group, accent, order, phase, riseOffset, ry }
      const channels = []; // { pts, group, accent, order, phase }

      const addModule = (pos, size, group, accent = 0, order = 0, riseOffset = 0, ry = 0) => {
        const idx = modules.length;
        modules.push({
          basePos: pos.clone(),
          size: size.clone(),
          group,
          accent,
          order,
          phase: rng() * Math.PI * 2,
          riseOffset,
          ry,
        });
        return idx;
      };

      const addChannel = (aIdx, bIdx, group, accent = 0, order = 0, lift = 0.65) => {
        const a = modules[aIdx].basePos.clone();
        const b = modules[bIdx].basePos.clone();
        const pts = routeConduit(a, b, lift);
        channels.push({
          pts,
          metrics: buildPathMetrics(pts),
          group,
          accent,
          order,
          phase: rng(),
          aIdx,
          bIdx,
        });
      };

      // ---- Group 0: Core Intake / Awakening Bays (Hero) ----
      const intakeL = [
        addModule(new THREE.Vector3(-15.5, -7.2, 2.2), new THREE.Vector3(3.0, 1.9, 2.4), 0, 0, 0.0),
        addModule(new THREE.Vector3(-10.5, -7.1, 0.6), new THREE.Vector3(2.8, 2.1, 2.4), 0, 1, 0.2),
        addModule(new THREE.Vector3(-6.2, -7.3, -2.2), new THREE.Vector3(2.6, 1.7, 2.2), 0, 0, 0.35),
      ];
      const intakeR = [
        addModule(new THREE.Vector3(6.2, -7.3, -2.4), new THREE.Vector3(2.6, 1.7, 2.2), 0, 0, 0.15),
        addModule(new THREE.Vector3(10.8, -7.0, 0.0), new THREE.Vector3(2.8, 2.2, 2.4), 0, 1, 0.3),
        addModule(new THREE.Vector3(15.6, -7.2, 1.8), new THREE.Vector3(3.0, 1.9, 2.4), 0, 0, 0.45),
      ];
      addChannel(intakeL[0], intakeL[1], 0, 0, 0.1, 0.3);
      addChannel(intakeL[1], intakeL[2], 0, 1, 0.3, 0.4);
      addChannel(intakeR[2], intakeR[1], 0, 0, 0.15, 0.3);
      addChannel(intakeR[1], intakeR[0], 0, 1, 0.35, 0.4);
      addChannel(intakeL[2], intakeR[0], 0, 0, 0.55, 0.9);

      // ---- Group 1: Processing & Measurement Columns (#impact) ----
      const procL = [];
      const procR = [];
      const procCount = isMobile ? 2 : 3;
      for (let i = 0; i < procCount; i++) {
        const z = -9.5 - i * 3.8;
        procL.push(
          addModule(
            new THREE.Vector3(-14.2 + i * 2.4, -1.0, z),
            new THREE.Vector3(2.5, 2.3 + (i % 2) * 0.9, 2.2),
            1,
            i === 1 ? 1 : 0,
            i / procCount,
          ),
        );
        procR.push(
          addModule(
            new THREE.Vector3(14.2 - i * 2.4, -1.0, z),
            new THREE.Vector3(2.5, 2.3 + ((i + 1) % 2) * 0.9, 2.2),
            1,
            i === 2 ? 1 : 0,
            i / procCount,
          ),
        );
      }
      for (let i = 0; i < procCount - 1; i++) {
        addChannel(procL[i], procL[i + 1], 1, i === 0 ? 1 : 0, i * 0.25, 0.5);
        addChannel(procR[i], procR[i + 1], 1, i === 1 ? 1 : 0, i * 0.25, 0.5);
      }
      addChannel(intakeL[2], procL[0], 1, 0, 0.2, 1.0);
      addChannel(intakeR[0], procR[0], 1, 0, 0.2, 1.0);

      // Central Orchestration Bridge Chamber
      const bridgeCore = addModule(
        new THREE.Vector3(0, -1.1, -15.6),
        new THREE.Vector3(4.6, 3.1, 3.2),
        0,
        1,
        0.5,
      );

      // ---- Group 2: Manual Silos → Coordinated Orchestration (#workflow) ----
      const siloLeft = [
        addModule(new THREE.Vector3(-7.6, -7.2, -9.2), new THREE.Vector3(2.2, 2.0, 2.0), 2, 0, 0.0),
        addModule(new THREE.Vector3(-4.0, -7.1, -10.8), new THREE.Vector3(2.1, 2.2, 2.0), 2, 1, 0.25),
      ];
      const siloRight = [
        addModule(new THREE.Vector3(4.0, -7.1, -10.8), new THREE.Vector3(2.1, 2.2, 2.0), 2, 1, 0.5),
        addModule(new THREE.Vector3(7.6, -7.2, -9.2), new THREE.Vector3(2.2, 2.0, 2.0), 2, 0, 0.75),
      ];
      addChannel(siloLeft[0], siloLeft[1], 2, 0, 0.1, 0.5);
      addChannel(siloLeft[1], bridgeCore, 2, 1, 0.35, 0.9);
      addChannel(bridgeCore, siloRight[0], 2, 1, 0.55, 0.9);
      addChannel(siloRight[0], siloRight[1], 2, 0, 0.75, 0.5);
      addChannel(procL[procCount - 1], bridgeCore, 2, 0, 0.45, 0.8);
      addChannel(bridgeCore, procR[procCount - 1], 2, 0, 0.65, 0.8);

      // ---- Group 3: Constructed Workflow Assembly Sequence (#builder) ----
      // These 6 modules physically rise out of the dock slots sequentially!
      const buildCount = isMobile ? 4 : 6;
      const buildNodes = [];
      for (let i = 0; i < buildCount; i++) {
        const f = i / Math.max(buildCount - 1, 1);
        const x = THREE.MathUtils.lerp(-10.5, 10.5, f);
        const z = -4.2 - Math.sin(f * Math.PI) * 5.2;
        const y = -0.2 + Math.sin(f * Math.PI) * 2.2;
        buildNodes.push(
          addModule(
            new THREE.Vector3(x, y, z),
            new THREE.Vector3(2.0, 1.35, 1.75),
            3,
            1,
            f,
            -4.4, // docked below terrace until constructed!
          ),
        );
      }
      for (let i = 0; i < buildNodes.length - 1; i++) {
        addChannel(buildNodes[i], buildNodes[i + 1], 3, 1, i, 0.35);
      }

      // ---- Group 4: Upper Refinement & Macro Ecosystem Wing (.gl-approach) ----
      const upperL = [
        addModule(new THREE.Vector3(-13.8, 6.4, -19.5), new THREE.Vector3(3.2, 2.2, 2.6), 4, 0, 0.0),
        addModule(new THREE.Vector3(-6.8, 6.6, -20.5), new THREE.Vector3(3.4, 2.6, 2.6), 4, 1, 0.25),
      ];
      const upperR = [
        addModule(new THREE.Vector3(6.8, 6.6, -20.5), new THREE.Vector3(3.4, 2.6, 2.6), 4, 1, 0.5),
        addModule(new THREE.Vector3(13.8, 6.4, -19.5), new THREE.Vector3(3.2, 2.2, 2.6), 4, 0, 0.75),
      ];
      addChannel(procL[procCount - 1], upperL[0], 4, 0, 0.1, 0.8);
      addChannel(upperL[0], upperL[1], 4, 1, 0.28, 0.4);
      addChannel(upperL[1], upperR[0], 4, 0, 0.48, 0.7);
      addChannel(upperR[0], upperR[1], 4, 1, 0.68, 0.4);
      addChannel(upperR[1], procR[procCount - 1], 4, 0, 0.82, 0.8);
      addChannel(bridgeCore, upperL[1], 4, 1, 0.52, 0.9);
      addChannel(bridgeCore, upperR[0], 4, 1, 0.62, 0.9);

      // Slow rotating architectural shutter / cooling louvers above the bridge core
      const rotorGroup = new THREE.Group();
      rotorGroup.position.set(0, 2.35, -15.6);
      const bladeGeo = trackGeo(new THREE.BoxGeometry(5.8, 0.12, 0.48));
      for (let b = 0; b < 3; b++) {
        const blade = new THREE.Mesh(bladeGeo, trimMat);
        blade.position.set(0, b * 0.55, 0);
        blade.rotation.y = b * 0.72;
        rotorGroup.add(blade);
      }
      scene.add(rotorGroup);

      // Instanced Multi-Part Processing Module Meshes
      const modChassisMesh = new THREE.InstancedMesh(unitBox, chassisMat, modules.length);
      const modHoodMesh = new THREE.InstancedMesh(unitBox, trimMat, modules.length);
      const modCoreMesh = new THREE.InstancedMesh(unitBox, coreGlowMat, modules.length);
      scene.add(modChassisMesh, modHoodMesh, modCoreMesh);

      // ----------------------------------------------------------------
      // Layer C — Physical 3D Conduit Sleeves + GLSL Animated Core Ribbons
      // ----------------------------------------------------------------
      const sleeveRecords = [];
      const corePos = [];
      const coreProgress = [];
      const coreGroup = [];
      const corePhase = [];
      const coreAccent = [];
      const coreOrder = [];

      const zAxis = new THREE.Vector3(0, 0, 1);
      const quat = new THREE.Quaternion();
      const tmpV = new THREE.Vector3();
      const tmpMid = new THREE.Vector3();

      channels.forEach((ch) => {
        const pts = ch.pts;
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const len = a.distanceTo(b);
          if (len < 0.05) continue;

          // Physical translucent rectangular sleeve casing
          tmpMid.lerpVectors(a, b, 0.5);
          tmpV.subVectors(b, a).normalize();
          quat.setFromUnitVectors(zAxis, tmpV);
          dummy.position.copy(tmpMid);
          dummy.quaternion.copy(quat);
          dummy.scale.set(0.26, 0.16, len);
          dummy.updateMatrix();
          sleeveRecords.push(dummy.matrix.clone());

          // Subdivided animated energy ribbon inside sleeve
          const sub = 5;
          const baseT0 = i / Math.max(pts.length - 1, 1);
          const baseT1 = (i + 1) / Math.max(pts.length - 1, 1);
          for (let s = 0; s < sub; s++) {
            const f0 = s / sub;
            const f1 = (s + 1) / sub;
            const p0 = new THREE.Vector3().lerpVectors(a, b, f0);
            const p1 = new THREE.Vector3().lerpVectors(a, b, f1);
            corePos.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
            coreProgress.push(
              THREE.MathUtils.lerp(baseT0, baseT1, f0),
              THREE.MathUtils.lerp(baseT0, baseT1, f1),
            );
            coreGroup.push(ch.group, ch.group);
            corePhase.push(ch.phase, ch.phase);
            coreAccent.push(ch.accent, ch.accent);
            coreOrder.push(ch.order, ch.order);
          }
        }
      });

      const sleeveMesh = new THREE.InstancedMesh(unitBox, glassSleeveMat, sleeveRecords.length);
      sleeveRecords.forEach((m, i) => sleeveMesh.setMatrixAt(i, m));
      sleeveMesh.instanceMatrix.needsUpdate = true;
      scene.add(sleeveMesh);

      const channelGeo = trackGeo(new THREE.BufferGeometry());
      channelGeo.setAttribute('position', new THREE.Float32BufferAttribute(corePos, 3));
      channelGeo.setAttribute('aProgress', new THREE.Float32BufferAttribute(coreProgress, 1));
      channelGeo.setAttribute('aGroup', new THREE.Float32BufferAttribute(coreGroup, 1));
      channelGeo.setAttribute('aPhase', new THREE.Float32BufferAttribute(corePhase, 1));
      channelGeo.setAttribute('aAccent', new THREE.Float32BufferAttribute(coreAccent, 1));
      channelGeo.setAttribute('aOrder', new THREE.Float32BufferAttribute(coreOrder, 1));

      const channelMat = trackMat(
        new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 },
            uLightMode: { value: isLight ? 1 : 0 },
            uAwaken: { value: 0.5 },
            uProcess: { value: 0.1 },
            uOrchestrate: { value: 0.1 },
            uConstruct: { value: 0 },
            uRefine: { value: 0 },
            uUnified: { value: 0 },
            uColorBlue: { value: new THREE.Color(pal.blue) },
            uColorCyan: { value: new THREE.Color(pal.cyan) },
            uColorOrange: { value: new THREE.Color(pal.orange) },
            uColorNavy: { value: new THREE.Color(pal.navy) },
          },
          vertexShader: CHANNEL_VERT,
          fragmentShader: CHANNEL_FRAG,
          transparent: true,
          depthWrite: false,
          blending: pal.blending,
        }),
      );
      const channelLines = new THREE.LineSegments(channelGeo, channelMat);
      scene.add(channelLines);

      // ----------------------------------------------------------------
      // Layer D — Moving Optical Information Packets + Restrained Motes
      // ----------------------------------------------------------------
      const packetCount = isMobile ? 42 : isTablet ? 78 : 118;
      const packetGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.09, 0.72));
      const packetMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
      const packetMesh = new THREE.InstancedMesh(packetGeo, packetMat, packetCount);
      const packets = Array.from({ length: packetCount }, (_, i) => {
        const chIdx = i % channels.length;
        const ch = channels[chIdx];
        return {
          chIdx,
          group: ch.group,
          accent: ch.accent,
          t: rng(),
          dir: rng() > 0.3 ? 1 : -1,
          speed: 0.09 + rng() * 0.15,
        };
      });
      scene.add(packetMesh);

      const moteCount = isMobile ? 16 : isTablet ? 28 : 48;
      const motePos = new Float32Array(moteCount * 3);
      for (let i = 0; i < moteCount; i++) {
        motePos[i * 3] = (rng() - 0.5) * 44;
        motePos[i * 3 + 1] = -8 + rng() * 19;
        motePos[i * 3 + 2] = 4 - rng() * 34;
      }
      const moteGeo = trackGeo(new THREE.BufferGeometry());
      moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
      const moteMat = trackMat(
        new THREE.PointsMaterial({
          color: pal.moteColor,
          size: isMobile ? 0.16 : 0.13,
          transparent: true,
          opacity: pal.moteOpacity,
          depthWrite: false,
          blending: pal.blending,
        }),
      );
      const motes = new THREE.Points(moteGeo, moteMat);
      scene.add(motes);

      // ----------------------------------------------------------------
      // Cinematic Camera Sweeps Across the 6 Business Growth Lab States
      // ----------------------------------------------------------------
      const camCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(14.5, 9.5, 29.0), // 01 Hero — monumental 3/4 awakening vista
        new THREE.Vector3(-11.5, 4.8, 22.0), // 02 Simulator — left/center processing view
        new THREE.Vector3(0.0, 2.6, 17.5), // 03 Workflow — symmetrical silos vs bridge view
        new THREE.Vector3(-6.5, 4.0, 14.5), // 04 Builder — close architectural assembly angle
        new THREE.Vector3(11.0, 10.6, 19.5), // 05 Approach — high overview of upper refinement wing
        new THREE.Vector3(0.0, 8.2, 26.5), // 06 Final CTA — settled unified ecosystem pullback
      ]);

      const lookCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.0, -3.5, -10.0),
        new THREE.Vector3(-2.0, -2.5, -11.5),
        new THREE.Vector3(0.0, -3.2, -12.5),
        new THREE.Vector3(0.0, -0.4, -7.5),
        new THREE.Vector3(0.0, 2.2, -17.5),
        new THREE.Vector3(0.0, -1.2, -14.0),
      ]);

      // ----------------------------------------------------------------
      // GSAP ScrollTrigger Section Hooks
      // ----------------------------------------------------------------
      const scrollState = {
        awaken: 0.48,
        process: 0.08,
        workflow: 0.0,
        construct: 0.0,
        approach: 0.0,
        unified: 0.0,
        stageIndex: 0,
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
        scrollState.awaken = 0.48 + p * 0.52;
        if (p < 0.85) scrollState.stageIndex = 0;
      });
      hook('#impact', (p) => {
        scrollState.process = p;
        if (p > 0.06 && p < 0.96) scrollState.stageIndex = 1;
      });
      hook('#workflow', (p) => {
        scrollState.workflow = p;
        if (p > 0.06 && p < 0.96) scrollState.stageIndex = 2;
      });
      hook('#builder', (p) => {
        scrollState.construct = p;
        if (p > 0.06 && p < 0.96) scrollState.stageIndex = 3;
      });
      hook('.gl-approach', (p) => {
        scrollState.approach = p;
        if (p > 0.06 && p < 0.96) scrollState.stageIndex = 4;
      });
      hook('.gl-final', (p) => {
        scrollState.unified = p;
        if (p > 0.06) scrollState.stageIndex = 5;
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
      // Theme Synchronization (existing data-theme attribute)
      // ----------------------------------------------------------------
      const applyTheme = () => {
        isLight = getIsLight();
        pal = isLight ? PALETTES.light : PALETTES.dark;

        fog.color.setHex(pal.bg);
        fog.density = pal.fogDensity;
        scene.background.setHex(pal.bg);
        renderer.setClearColor(pal.bg, 1);
        renderer.toneMappingExposure = pal.exposure;

        slabMat.color.setHex(pal.slab);
        chassisMat.color.setHex(pal.chassis);
        trimMat.color.setHex(pal.trim);
        glassSleeveMat.color.setHex(pal.glass);
        glassSleeveMat.opacity = pal.glassOpacity;

        hemi.color.setHex(pal.hemiSky);
        hemi.groundColor.setHex(pal.hemiGround);
        hemi.intensity = pal.hemiInt;
        keyLight.color.setHex(pal.keyColor);
        keyLight.intensity = pal.keyInt;
        rimLight.color.setHex(pal.rimColor);
        rimLight.intensity = pal.rimInt;
        ptBlue.color.setHex(pal.ptBlue);
        ptBlue.intensity = pal.ptInt;
        ptOrange.color.setHex(pal.ptOrange);
        ptOrange.intensity = pal.ptInt * 0.72;

        curtainBlueMat.uniforms.uColor.value.setHex(pal.curtainBlue);
        curtainBlueMat.uniforms.uOpacity.value = pal.curtainOpacity;
        curtainBlueMat.blending = pal.blending;
        curtainBlueMat.needsUpdate = true;

        curtainOrangeMat.uniforms.uColor.value.setHex(pal.curtainOrange);
        curtainOrangeMat.uniforms.uOpacity.value = pal.curtainOpacity * 0.7;
        curtainOrangeMat.blending = pal.blending;
        curtainOrangeMat.needsUpdate = true;

        channelMat.uniforms.uLightMode.value = isLight ? 1 : 0;
        channelMat.uniforms.uColorBlue.value.setHex(pal.blue);
        channelMat.uniforms.uColorCyan.value.setHex(pal.cyan);
        channelMat.uniforms.uColorOrange.value.setHex(pal.orange);
        channelMat.uniforms.uColorNavy.value.setHex(pal.navy);
        channelMat.blending = pal.blending;
        channelMat.needsUpdate = true;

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

      // Desktop-only subtle mouse parallax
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
      // Frame Loop (imperative, zero per-frame allocations)
      // ----------------------------------------------------------------
      const camPos = new THREE.Vector3();
      const lookPos = new THREE.Vector3();
      const pktPos = new THREE.Vector3();
      const pktTan = new THREE.Vector3();
      const cBlue = new THREE.Color();
      const cCyan = new THREE.Color();
      const cOrange = new THREE.Color();
      const cDim = new THREE.Color();
      const cOut = new THREE.Color();

      let sAwaken = 0.48;
      let sProcess = 0.08;
      let sOrch = 0.08;
      let sConstruct = 0.0;
      let sRefine = 0.0;
      let sUnified = 0.0;
      let elapsed = 0;
      let lastTime = performance.now();
      let lastLabel = '';

      function renderFrame(dt, snap = false) {
        const damp = snap ? 1 : 1 - Math.exp(-dt * 3.4);
        const fast = snap ? 1 : 1 - Math.exp(-dt * 5.8);

        const sig = signalsRef.current;
        const calcEnergy = Math.max(0, Math.min(1, (sig.automation / 90) * 0.65 + (sig.uplift / 10) * 0.35));
        const wfBoost = sig.workflowStep >= 0 ? (sig.workflowStep + 1) / 5 : 0;

        const tAwaken = isReduced() ? 1 : Math.min(1, Math.max(scrollState.awaken, 0.48 + globalScroll * 2.5));
        const tProcess = Math.min(1, scrollState.process * 0.72 + calcEnergy * 0.42);
        const tOrch = Math.min(1, Math.max(wfBoost, scrollState.workflow * 1.15 - 0.08, globalScroll > 0.56 ? 0.94 : 0));
        const tConstruct = Math.min(1, Math.max(sig.blueprintReady ? 1 : 0, scrollState.construct * 1.18, globalScroll > 0.74 ? 1 : 0));
        const tRefine = Math.min(1, Math.max(scrollState.approach * 1.15, scrollState.unified));
        const tUnified = Math.max(scrollState.unified, globalScroll > 0.88 ? (globalScroll - 0.88) / 0.12 : 0);

        sAwaken += (tAwaken - sAwaken) * damp;
        sProcess += (tProcess - sProcess) * damp;
        sOrch += (tOrch - sOrch) * damp;
        sConstruct += (tConstruct - sConstruct) * damp;
        sRefine += (tRefine - sRefine) * damp;
        sUnified += (tUnified - sUnified) * damp;

        spx += (px - spx) * fast;
        spy += (py - spy) * fast;

        // Smooth cinematic camera glide through the computational facility
        camCurve.getPointAt(globalScroll, camPos);
        lookCurve.getPointAt(globalScroll, lookPos);
        camPos.x += spx * 1.35 + (snap ? 0 : Math.sin(elapsed * 0.18) * 0.25);
        camPos.y += -spy * 0.75 + (snap ? 0 : Math.cos(elapsed * 0.22) * 0.18);
        camera.position.copy(camPos);
        camera.lookAt(lookPos);

        // Slow mechanical rotation on bridge orchestration louvers
        rotorGroup.rotation.y = elapsed * (0.09 + sOrch * 0.14 + sUnified * 0.08);
        rotorGroup.children.forEach((blade, idx) => {
          blade.rotation.y = idx * (0.65 - sRefine * 0.25) + Math.sin(elapsed * 0.3 + idx) * 0.05;
        });

        // Traveling local lights subtly follow active ecosystem energy
        ptBlue.position.x = -9 + Math.sin(elapsed * 0.24) * 2.5;
        ptBlue.position.y = 2.5 + sRefine * 4.5;
        ptOrange.position.x = 9.5 + Math.cos(elapsed * 0.2) * 2.5;
        ptOrange.position.z = -4 - sConstruct * 4;

        // Channel shader uniforms
        channelMat.uniforms.uTime.value = elapsed;
        channelMat.uniforms.uAwaken.value = sAwaken;
        channelMat.uniforms.uProcess.value = sProcess;
        channelMat.uniforms.uOrchestrate.value = sOrch;
        channelMat.uniforms.uConstruct.value = sConstruct;
        channelMat.uniforms.uRefine.value = sRefine;
        channelMat.uniforms.uUnified.value = sUnified;

        cBlue.setHex(pal.blue);
        cCyan.setHex(pal.cyan);
        cOrange.setHex(pal.orange);
        cDim.setHex(pal.dim);

        // Update multi-part processing modules (Group 3 physically rises into place!)
        for (let i = 0; i < modules.length; i++) {
          const m = modules[i];
          let act = 0.25 + sUnified * 0.65;
          let yOffset = 0;

          if (m.group === 0) {
            act = 0.32 + sAwaken * 0.45 + sUnified * 0.3;
          } else if (m.group === 1) {
            act = 0.16 + sProcess * 0.8 + sUnified * 0.3;
          } else if (m.group === 2) {
            act = 0.12 + sOrch * 0.86;
          } else if (m.group === 3) {
            const localP = Math.max(0, Math.min(1, (sConstruct - m.order * 0.48) / 0.52));
            const eased = 1 - Math.pow(1 - localP, 3);
            yOffset = (1 - eased) * m.riseOffset;
            act = 0.08 + eased * 0.92;
          } else if (m.group === 4) {
            // Progressive Identify -> Engineer -> Improve activation across upper wing
            const stageP = Math.max(0, Math.min(1, (sRefine - m.order * 0.55) / 0.45));
            act = 0.1 + stageP * 0.82 + sUnified * 0.2;
          }

          const pulse = snap ? 1 : 0.86 + 0.14 * Math.sin(elapsed * (1.2 + sProcess * 0.8) + m.phase);
          const cy = m.basePos.y + yOffset;

          // Chassis housing
          dummy.position.set(m.basePos.x, cy, m.basePos.z);
          dummy.rotation.set(0, m.ry, 0);
          dummy.scale.copy(m.size);
          dummy.updateMatrix();
          modChassisMesh.setMatrixAt(i, dummy.matrix);

          // Overhanging precision hood cap
          dummy.position.set(m.basePos.x, cy + m.size.y * 0.55, m.basePos.z);
          dummy.scale.set(m.size.x * 1.04, 0.16, m.size.z * 1.04);
          dummy.updateMatrix();
          modHoodMesh.setMatrixAt(i, dummy.matrix);

          // Recessed illuminated core bay bar
          dummy.position.set(m.basePos.x, cy + 0.05, m.basePos.z + m.size.z * 0.51);
          dummy.scale.set(m.size.x * 0.72, m.size.y * 0.22, 0.08);
          dummy.updateMatrix();
          modCoreMesh.setMatrixAt(i, dummy.matrix);

          const glow = Math.min(1, act * pulse);
          if (m.accent) {
            cOut.copy(cDim).lerp(cOrange, glow);
          } else {
            cOut.copy(cDim).lerp(glow > 0.55 ? cCyan : cBlue, glow);
          }
          modCoreMesh.setColorAt(i, cOut);
        }
        modChassisMesh.instanceMatrix.needsUpdate = true;
        modHoodMesh.instanceMatrix.needsUpdate = true;
        modCoreMesh.instanceMatrix.needsUpdate = true;
        if (modCoreMesh.instanceColor) modCoreMesh.instanceColor.needsUpdate = true;

        // Update traveling optical packets inside physical conduits
        for (let i = 0; i < packetCount; i++) {
          const pkt = packets[i];
          const ch = channels[pkt.chIdx];
          let act = 0.28 + sAwaken * 0.4 + sUnified * 0.4;
          let speedMult = 0.6 + sProcess * 0.8 + sUnified * 0.25;

          if (ch.group === 1) {
            act = 0.16 + sProcess * 0.82;
            speedMult = 0.55 + sProcess * 1.05;
          } else if (ch.group === 2) {
            act = Math.max(0.08, sOrch);
            speedMult = 0.28 + sOrch * 1.15;
          } else if (ch.group === 3) {
            act = sConstruct;
            speedMult = 0.85 + sUnified * 0.25;
          } else if (ch.group === 4) {
            act = sRefine;
          }

          if (!snap) {
            pkt.t = (pkt.t + pkt.dir * pkt.speed * speedMult * dt + 1) % 1;
          }

          samplePathInto(ch.pts, ch.metrics, pkt.t, pktPos);
          pathTangentInto(ch.pts, ch.metrics, pkt.t, pktTan);
          quat.setFromUnitVectors(zAxis, pktTan);

          const s = act < 0.12 ? 0.001 : 0.62 + act * 0.58;
          dummy.position.copy(pktPos);
          dummy.quaternion.copy(quat);
          dummy.scale.set(s, s, s * (0.9 + sOrch * 0.35));
          dummy.updateMatrix();
          packetMesh.setMatrixAt(i, dummy.matrix);

          if (pkt.accent) {
            cOut.copy(cDim).lerp(cOrange, Math.min(1, act));
          } else {
            cOut.copy(cDim).lerp(cCyan, Math.min(1, act));
          }
          packetMesh.setColorAt(i, cOut);
        }
        packetMesh.instanceMatrix.needsUpdate = true;
        if (packetMesh.instanceColor) packetMesh.instanceColor.needsUpdate = true;

        // Restrained slow convection drift for ambient motes
        motes.position.y = Math.sin(elapsed * 0.15) * 0.35;

        const nextLabel = STATE_LABELS[scrollState.stageIndex] || STATE_LABELS[0];
        if (stateLabelRef.current && nextLabel !== lastLabel) {
          lastLabel = nextLabel;
          stateLabelRef.current.textContent = nextLabel;
        }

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
    <div className="ce-root" ref={rootRef} aria-hidden="true">
      <div className="ce-fallback" />
      <div className="ce-canvas-host" ref={hostRef} />
      <div className="ce-scrim" />
      <div className="ce-indicator">
        <span className="ce-indicator-dot" />
        <span>COMPUTATIONAL ECOSYSTEM</span>
        <span className="ce-indicator-sep">|</span>
        <span className="ce-indicator-state" ref={stateLabelRef}>
          {STATE_LABELS[0]}
        </span>
      </div>
    </div>
  );
}

export default ComputationalEcosystem;
