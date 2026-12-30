import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import './NeuralInfrastructure.css';

/* ============================================================================
 * ZELO — NEURAL INFRASTRUCTURE
 * Persistent, scroll-responsive, theme-aware 3D digital infrastructure scene.
 *
 * Architectural layers:
 *   A. Infrastructure — Procedural PCB motherboard deck, beveled monolith
 *      towers, server bay ribs, overhead gantries & structural bus bridges.
 *   B. Network modules — Instanced processor assemblies, cooling fins, grounded
 *      risers, plus 7 bespoke district sub-assemblies matching Zelo's services.
 *   C. Connection pathways — Custom BufferGeometry orthogonal/45° routed traces
 *      driven by a GLSL ShaderMaterial with progressive activation pulses.
 *   D. Data movement — Instanced optical data slugs travelling along pathways
 *      plus restrained ambient micro-motes.
 *   E. Atmospheric lighting — Theme-adaptive hemisphere/directional/accent
 *      lights, depth fog, volumetric light ribbons & subtle HUD telemetry.
 * ============================================================================ */

const DISTRICT_Z = [-8, -28, -48, -68, -88, -108, -128];
const DISTRICT_CODES = [
  'CH-01 // RELAY MESH',
  'WF-02 // PIPELINE BUS',
  'LD-03 // CONVERGENCE HUB',
  'RG-04 // VECTOR ARCHIVE',
  'AG-05 // AGENT CLUSTER',
  'ST-06 // TOPOLOGY GRID',
  'SW-07 // SYSTEM FABRIC',
];

const UNIFIED_CODE = 'ZN-00 // UNIFIED NETWORK';

function createRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function getThemeIsLight() {
  if (typeof document === 'undefined') return false;
  return document.documentElement.dataset.theme === 'light';
}

function checkWebGLAvailable() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl')),
    );
  } catch {
    return false;
  }
}

/* ----------------------------------------------------------------------------
 * GLSL — Procedural Architectural Motherboard Deck Shader
 * Renders layered circuit-board traces, bus lanes, micro-vias & energy sweep
 * ---------------------------------------------------------------------------- */
const DECK_VERTEX_SHADER = /* glsl */ `
  varying vec2 vWorldXZ;
  varying float vDist;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldXZ = wp.xz;
    vec4 mv = viewMatrix * wp;
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const DECK_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uLightMode;
  uniform float uFocusZ;
  uniform float uUnified;
  uniform vec3 uBaseColor;
  uniform vec3 uTraceColor;
  uniform vec3 uAccentColor;
  uniform vec3 uFogColor;
  uniform float uFogDensity;

  varying vec2 vWorldXZ;
  varying float vDist;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float gridLine(vec2 p, float spacing, float width) {
    vec2 g = abs(fract(p / spacing - 0.5) - 0.5) * spacing;
    float d = min(g.x, g.y);
    return 1.0 - smoothstep(width * 0.5, width * 1.4, d);
  }

  void main() {
    vec2 p = vWorldXZ;

    // Multi-scale engineered substrate grid
    float fineGrid = gridLine(p, 2.0, 0.045);
    float majorGrid = gridLine(p, 10.0, 0.095);
    float sectorGrid = gridLine(p, 20.0, 0.14);

    // Pseudo-PCB routing strips inside major tiles
    vec2 cell = floor(p / 5.0);
    vec2 local = fract(p / 5.0);
    float seed = hash21(cell);

    float traceH = step(0.45, seed) * (1.0 - smoothstep(0.015, 0.04, abs(local.y - 0.25)));
    float traceV = step(seed, 0.55) * (1.0 - smoothstep(0.015, 0.04, abs(local.x - 0.72)));
    float diag = step(0.68, seed) * (1.0 - smoothstep(0.02, 0.048, abs(local.x - local.y)));
    float pcbTraces = clamp(traceH * 0.65 + traceV * 0.65 + diag * 0.55, 0.0, 1.0);

    // Micro-via pads at corners of selected cells
    float via = (1.0 - smoothstep(0.055, 0.11, length(local - vec2(0.72, 0.25)))) * step(0.5, seed);

    // Center corridor bus rails running lengthwise along Z
    float rx1 = (abs(p.x) - 3.6) * 5.0;
    float rx2 = (abs(p.x) - 8.2) * 3.8;
    float rx3 = (abs(p.x) - 14.5) * 3.2;
    float rail =
      exp(-(rx1 * rx1)) * 0.65 +
      exp(-(rx2 * rx2)) * 0.45 +
      exp(-(rx3 * rx3)) * 0.35;

    // Traveling focus illumination near the active service district
    float fd = (p.y - uFocusZ) * 0.048;
    float focusBand = exp(-(fd * fd));
    float sd = fract((p.y + uTime * 7.5) / 68.0) - 0.5;
    float sweep = exp(-(sd * sd) * 65.0);
    float od = (p.y - (uFocusZ - sin(uTime * 0.45) * 9.0)) * 0.09;
    float orangePulse = exp(-(od * od));

    float activeBoost = mix(focusBand * 0.95 + 0.16, 0.85, uUnified);

    vec3 col = uBaseColor;
    float traceIntensity = (fineGrid * 0.12 + majorGrid * 0.28 + sectorGrid * 0.34 + pcbTraces * 0.22 + via * 0.35);
    col = mix(col, uTraceColor, clamp(traceIntensity * mix(0.65, 1.0, activeBoost), 0.0, 0.85));

    // Corridor bus illumination
    float busGlow = rail * (0.14 + activeBoost * 0.34 + sweep * 0.24);
    col += mix(uTraceColor, uAccentColor, 0.14) * busGlow * mix(1.0, 0.42, uLightMode);
    if (uLightMode > 0.5) {
      col = mix(col, uTraceColor, clamp(rail * (0.12 + activeBoost * 0.2), 0.0, 0.38));
    }

    // Controlled orange sector pulse on active district dividers
    float sectorOrange = sectorGrid * orangePulse * mix(0.6, 0.28, uUnified) + via * focusBand * 0.35;
    if (uLightMode < 0.5) {
      col += uAccentColor * sectorOrange * 0.72;
    } else {
      col = mix(col, uAccentColor, clamp(sectorOrange * 0.42, 0.0, 0.45));
    }

    // Exponential depth fog matching scene FogExp2
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vDist * vDist);
    // Lateral fade so the deck never shows a harsh horizon edge
    float edgeFade = 1.0 - smoothstep(22.0, 54.0, abs(p.x));
    col = mix(uFogColor, col, edgeFade);
    col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
  }
`;

/* ----------------------------------------------------------------------------
 * GLSL — Network Pathways Shader (progressive activation + traveling light pulses)
 * ---------------------------------------------------------------------------- */
const PATHWAY_VERTEX_SHADER = /* glsl */ `
  attribute float aProgress;
  attribute float aDistrict;
  attribute float aPhase;
  attribute float aAccent;

  varying float vProgress;
  varying float vDistrict;
  varying float vPhase;
  varying float vAccent;
  varying float vDist;

  void main() {
    vProgress = aProgress;
    vDistrict = aDistrict;
    vPhase = aPhase;
    vAccent = aAccent;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const PATHWAY_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uLightMode;
  uniform float uUnified;
  uniform float uDistrictWeights[8];
  uniform vec3 uColorBlue;
  uniform vec3 uColorCyan;
  uniform vec3 uColorOrange;
  uniform vec3 uColorNavy;

  varying float vProgress;
  varying float vDistrict;
  varying float vPhase;
  varying float vAccent;
  varying float vDist;

  float getWeight(float d) {
    if (d < 0.5) return uDistrictWeights[0];
    if (d < 1.5) return uDistrictWeights[1];
    if (d < 2.5) return uDistrictWeights[2];
    if (d < 3.5) return uDistrictWeights[3];
    if (d < 4.5) return uDistrictWeights[4];
    if (d < 5.5) return uDistrictWeights[5];
    if (d < 6.5) return uDistrictWeights[6];
    return uDistrictWeights[7];
  }

  void main() {
    float weight = max(getWeight(vDistrict), uUnified * 0.88);

    // Progressive pulse wave sweeping smoothly along each pathway
    float speed = mix(0.16, 0.34, weight);
    float travel = fract(vProgress - uTime * speed + vPhase);
    float pulseHead = pow(max(0.0001, 1.0 - abs(travel - 0.5) * 4.8), 2.8);
    float reverseTravel = fract(vProgress + uTime * (speed * 0.65) + vPhase * 1.7);
    float pulseCounter = pow(max(0.0001, 1.0 - abs(reverseTravel - 0.5) * 6.2), 3.2) * 0.45;

    float baseAlpha = mix(0.11, 0.58, weight);
    float alpha = clamp(baseAlpha + (pulseHead + pulseCounter) * (0.28 + weight * 0.58), 0.0, 0.96);

    // Subtle distance attenuation so distant corridors stay quiet and atmospheric
    float distFade = 1.0 - smoothstep(42.0, 132.0, vDist);
    alpha *= (0.22 + 0.78 * distFade);

    vec3 darkHue = mix(
      mix(uColorBlue, uColorCyan, clamp(pulseHead * 0.85 + weight * 0.32, 0.0, 1.0)),
      uColorOrange,
      vAccent * mix(0.75, 1.0, weight)
    );
    vec3 lightHue = mix(
      mix(uColorNavy, uColorBlue, clamp(pulseHead * 0.72 + weight * 0.25, 0.0, 1.0)),
      uColorOrange,
      vAccent * 0.85
    );

    vec3 col = mix(darkHue, lightHue, uLightMode);
    if (uLightMode < 0.5) {
      col += vec3(0.42, 0.68, 0.95) * pulseHead * weight * (1.0 - vAccent * 0.5) * 0.42;
      col += vec3(1.0, 0.72, 0.45) * pulseHead * weight * vAccent * 0.36;
    } else {
      alpha *= 0.88;
    }

    gl_FragColor = vec4(col, alpha);
  }
`;

/* ----------------------------------------------------------------------------
 * GLSL — Subtle Volumetric Haze Ribbons (lightweight atmospheric shafts)
 * ---------------------------------------------------------------------------- */
const HAZE_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const HAZE_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float xFade = sin(vUv.x * 3.14159265);
    float yFade = pow(max(0.0001, 1.0 - vUv.y), 1.65) * smoothstep(0.0, 0.2, vUv.y);
    float a = xFade * xFade * yFade * uOpacity;
    gl_FragColor = vec4(uColor, a);
  }
`;

/* ----------------------------------------------------------------------------
 * Helper: Orthogonal + 45° chamfered PCB path builder
 * ---------------------------------------------------------------------------- */
function buildOrthogonalPath(start, end, mode = 'chamfer', liftY = 0) {
  const pts = [start.clone()];
  const dx = end.x - start.x;
  const dz = end.z - start.z;
  const midZ = start.z + dz * 0.5;

  if (mode === 'chamfer' && Math.abs(dx) > 1.5 && Math.abs(dz) > 2.5) {
    const step = Math.min(Math.abs(dx) * 0.35, Math.abs(dz) * 0.28, 3.2);
    const sgnX = Math.sign(dx);
    const sgnZ = Math.sign(dz);
    const yMid = (start.y + end.y) * 0.5 + liftY;
    pts.push(new THREE.Vector3(start.x, start.y, start.z + sgnZ * 1.4));
    pts.push(new THREE.Vector3(start.x + sgnX * step, yMid, start.z + sgnZ * (1.4 + step)));
    pts.push(new THREE.Vector3(end.x - sgnX * step, yMid, end.z - sgnZ * (1.4 + step)));
    pts.push(new THREE.Vector3(end.x, end.y, end.z - sgnZ * 1.4));
  } else if (mode === 'rise') {
    const yTop = Math.max(start.y, end.y) + liftY;
    pts.push(new THREE.Vector3(start.x, yTop, start.z));
    pts.push(new THREE.Vector3(start.x, yTop, midZ));
    pts.push(new THREE.Vector3(end.x, yTop, midZ));
    pts.push(new THREE.Vector3(end.x, end.y, end.z));
  } else {
    const yMid = (start.y + end.y) * 0.5 + liftY;
    pts.push(new THREE.Vector3(start.x, yMid, midZ));
    pts.push(new THREE.Vector3(end.x, yMid, midZ));
  }

  pts.push(end.clone());
  return pts;
}

function samplePolyline(points, t) {
  if (points.length === 0) return new THREE.Vector3();
  if (points.length === 1) return points[0].clone();

  let total = 0;
  const segLens = [];
  for (let i = 0; i < points.length - 1; i++) {
    const len = points[i].distanceTo(points[i + 1]);
    segLens.push(len);
    total += len;
  }
  const target = Math.max(0, Math.min(1, t)) * total;
  let acc = 0;
  for (let i = 0; i < segLens.length; i++) {
    const len = segLens[i];
    if (acc + len >= target || i === segLens.length - 1) {
      const localT = len > 0.0001 ? (target - acc) / len : 0;
      return new THREE.Vector3().lerpVectors(points[i], points[i + 1], localT);
    }
    acc += len;
  }
  return points[points.length - 1].clone();
}

function getPolylineTangent(points, t) {
  const eps = 0.01;
  const a = samplePolyline(points, Math.max(0, t - eps));
  const b = samplePolyline(points, Math.min(1, t + eps));
  const dir = b.sub(a);
  if (dir.lengthSq() < 0.00001) return new THREE.Vector3(0, 0, -1);
  return dir.normalize();
}

/* ----------------------------------------------------------------------------
 * Theme palettes
 * ---------------------------------------------------------------------------- */
const PALETTES = {
  dark: {
    fog: 0x050912,
    fogDensity: 0.0135,
    deckBase: 0x070d19,
    deckTrace: 0x2665b5,
    deckAccent: 0xff702b,
    metalDark: 0x131d2e,
    metalMid: 0x23324a,
    metalTrim: 0x3b4f6e,
    glassDoc: 0x2c6eb8,
    blue: 0x2d7eff,
    cyan: 0x4ccbff,
    orange: 0xff7a34,
    navy: 0x10203a,
    hemiSky: 0x6ea8f0,
    hemiGround: 0x080f1c,
    hemiIntensity: 0.85,
    keyColor: 0xcbe2ff,
    keyIntensity: 1.55,
    rimColor: 0x3b8dff,
    rimIntensity: 0.9,
    accentLightBlue: 0x3ea8ff,
    accentLightOrange: 0xff7b34,
    accentIntensity: 28,
    hazeBlue: 0x2d8cff,
    hazeOrange: 0xff732b,
    hazeOpacity: 0.095,
    moteColor: 0x8bc9ff,
    moteOpacity: 0.36,
    blending: THREE.AdditiveBlending,
    exposure: 1.05,
  },
  light: {
    fog: 0xf3f0e8,
    fogDensity: 0.0115,
    deckBase: 0xf5f2eb,
    deckTrace: 0x7c97b8,
    deckAccent: 0xd95f24,
    metalDark: 0x22334b,
    metalMid: 0x4b6280,
    metalTrim: 0x899cb4,
    glassDoc: 0x3464a8,
    blue: 0x2458b8,
    cyan: 0x1d7ab8,
    orange: 0xcf541a,
    navy: 0x1e3556,
    hemiSky: 0xffffff,
    hemiGround: 0xc8d2e2,
    hemiIntensity: 1.25,
    keyColor: 0xfff8ee,
    keyIntensity: 1.45,
    rimColor: 0x8db6ea,
    rimIntensity: 0.72,
    accentLightBlue: 0x3c7de0,
    accentLightOrange: 0xe0682c,
    accentIntensity: 10,
    hazeBlue: 0x6ea0de,
    hazeOrange: 0xe5874e,
    hazeOpacity: 0.052,
    moteColor: 0x2d4e78,
    moteOpacity: 0.22,
    blending: THREE.NormalBlending,
    exposure: 0.98,
  },
};

export function NeuralInfrastructure({ activeService = 0, reducedMotion = false }) {
  const rootRef = useRef(null);
  const hostRef = useRef(null);
  const sectorLabelRef = useRef(null);
  const coordLabelRef = useRef(null);
  const activeServiceRef = useRef(activeService);
  const reducedPropRef = useRef(reducedMotion);
  const renderStaticRef = useRef(null);

  useEffect(() => {
    activeServiceRef.current = activeService;
    renderStaticRef.current?.();
  }, [activeService]);

  useEffect(() => {
    reducedPropRef.current = reducedMotion;
    renderStaticRef.current?.();
  }, [reducedMotion]);

  useEffect(() => {
    const root = rootRef.current;
    const host = hostRef.current;
    if (!root || !host || typeof window === 'undefined') return undefined;

    if (!checkWebGLAvailable()) {
      root.classList.add('is-fallback');
      return undefined;
    }

    let disposed = false;
    let initRafId = 0;
    let rafId = 0;
    let cleanupFns = [];

    // Defer heavy WebGL setup by one frame so primary page content paints immediately
    initRafId = window.requestAnimationFrame(() => {
      if (disposed) return;

      const rng = createRng(202607);
      const width = window.innerWidth;
      const isMobile = width < 768;
      const isTablet = width >= 768 && width < 1100;
      const systemReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isReduced = () => Boolean(reducedPropRef.current || systemReduced);
      const maxDpr = isMobile ? 1.25 : isTablet ? 1.5 : 1.75;

      let isLight = getThemeIsLight();
      let palette = isLight ? PALETTES.light : PALETTES.dark;

      // ------------------------------------------------------------------
      // Renderer & Context Loss Handling
      // ------------------------------------------------------------------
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
      renderer.setClearColor(palette.fog, 1);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = palette.exposure;
      renderer.domElement.className = 'ni-canvas';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const fog = new THREE.FogExp2(palette.fog, palette.fogDensity);
      scene.fog = fog;
      scene.background = new THREE.Color(palette.fog);

      const camera = new THREE.PerspectiveCamera(
        isMobile ? 54 : 44,
        (host.clientWidth || window.innerWidth) / Math.max(host.clientHeight || window.innerHeight, 1),
        0.5,
        240,
      );
      camera.position.set(0, 2.2, 12);

      // Disposable resource registry for clean teardown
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

      // ------------------------------------------------------------------
      // Shared PBR Materials
      // ------------------------------------------------------------------
      const metalDarkMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: palette.metalDark,
          metalness: 0.72,
          roughness: 0.36,
        }),
      );
      const metalMidMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: palette.metalMid,
          metalness: 0.78,
          roughness: 0.28,
        }),
      );
      const metalTrimMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: palette.metalTrim,
          metalness: 0.85,
          roughness: 0.22,
        }),
      );
      const glassDocMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: palette.glassDoc,
          metalness: 0.2,
          roughness: 0.16,
          transparent: true,
          opacity: isLight ? 0.48 : 0.42,
          reflectivity: 0.9,
        }),
      );
      // Instanced emissive strips material (instanceColor drives district glow)
      const indicatorMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          toneMapped: false,
        }),
      );

      // ------------------------------------------------------------------
      // Layer E — Lighting Rig
      // ------------------------------------------------------------------
      const hemiLight = new THREE.HemisphereLight(
        palette.hemiSky,
        palette.hemiGround,
        palette.hemiIntensity,
      );
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(palette.keyColor, palette.keyIntensity);
      keyLight.position.set(18, 28, 16);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(palette.rimColor, palette.rimIntensity);
      rimLight.position.set(-22, 12, -30);
      scene.add(rimLight);

      // Traveling local accent lights following active district
      const localBlueLight = new THREE.PointLight(
        palette.accentLightBlue,
        palette.accentIntensity,
        52,
        1.45,
      );
      localBlueLight.position.set(-5, 2, -8);
      scene.add(localBlueLight);

      const localOrangeLight = new THREE.PointLight(
        palette.accentLightOrange,
        palette.accentIntensity * 0.75,
        42,
        1.5,
      );
      localOrangeLight.position.set(6, 0, -10);
      scene.add(localOrangeLight);

      // ------------------------------------------------------------------
      // Layer A — Procedural Motherboard Deck
      // ------------------------------------------------------------------
      const deckY = -10.5;
      const deckMat = trackMat(
        new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 },
            uLightMode: { value: isLight ? 1 : 0 },
            uFocusZ: { value: DISTRICT_Z[0] },
            uUnified: { value: 0 },
            uBaseColor: { value: new THREE.Color(palette.deckBase) },
            uTraceColor: { value: new THREE.Color(palette.deckTrace) },
            uAccentColor: { value: new THREE.Color(palette.deckAccent) },
            uFogColor: { value: new THREE.Color(palette.fog) },
            uFogDensity: { value: palette.fogDensity },
          },
          vertexShader: DECK_VERTEX_SHADER,
          fragmentShader: DECK_FRAGMENT_SHADER,
        }),
      );
      const deckGeo = trackGeo(new THREE.PlaneGeometry(130, 220, 1, 1));
      const deckMesh = new THREE.Mesh(deckGeo, deckMat);
      deckMesh.rotation.x = -Math.PI / 2;
      deckMesh.position.set(0, deckY, -72);
      scene.add(deckMesh);

      // Upper architectural ceiling truss plane (subtle ghost structural ribs)
      const ceilingRailGeo = trackGeo(new THREE.BoxGeometry(0.45, 0.35, 190));
      const ceilingRails = new THREE.InstancedMesh(ceilingRailGeo, metalDarkMat, 4);
      const dummy = new THREE.Object3D();
      [-18, -9.5, 9.5, 18].forEach((x, idx) => {
        dummy.position.set(x, 12.5, -72);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        ceilingRails.setMatrixAt(idx, dummy.matrix);
      });
      ceilingRails.instanceMatrix.needsUpdate = true;
      scene.add(ceilingRails);

      // ------------------------------------------------------------------
      // Layer A — Instanced Architectural Monoliths, Server Bays & Gantries
      // ------------------------------------------------------------------
      const monolithStep = isMobile ? 16 : isTablet ? 12 : 9.5;
      const monolithMatrices = [];
      const finMatrices = [];
      const gantryMatrices = [];
      const riserMatrices = [];

      const monolithStrips = []; // { matrix, district, accent }

      for (let z = 14; z >= -162; z -= monolithStep) {
        const nearestDistrict = Math.max(
          0,
          Math.min(6, Math.round((DISTRICT_Z[0] - z) / 20)),
        );

        for (const side of [-1, 1]) {
          // Outer primary monolith tower
          const xBase = side * (16 + rng() * 6.5);
          const height = 10 + rng() * 14;
          const widthM = 3.2 + rng() * 2.8;
          const depthM = 2.6 + rng() * 3.4;

          dummy.position.set(xBase, deckY + height * 0.5, z + (rng() - 0.5) * 2.2);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(widthM, height, depthM);
          dummy.updateMatrix();
          monolithMatrices.push(dummy.matrix.clone());

          // Recessed cooling fin plates on inward-facing monolith surface
          const finCount = isMobile ? 2 : 4;
          for (let f = 0; f < finCount; f++) {
            dummy.position.set(
              xBase - side * (widthM * 0.5 + 0.14),
              deckY + height * (0.24 + f * 0.18),
              z,
            );
            dummy.scale.set(0.26, 0.35, depthM * 0.78);
            dummy.updateMatrix();
            finMatrices.push(dummy.matrix.clone());
          }

          // Vertical emissive status strip facing the corridor
          dummy.position.set(
            xBase - side * (widthM * 0.5 + 0.22),
            deckY + height * 0.56,
            z + (depthM * 0.32) * (rng() > 0.5 ? 1 : -1),
          );
          dummy.scale.set(0.11, height * 0.44, 0.16);
          dummy.updateMatrix();
          monolithStrips.push({
            matrix: dummy.matrix.clone(),
            district: nearestDistrict,
            accent: rng() > 0.76 ? 1 : 0,
            phase: rng() * Math.PI * 2,
          });

          // Secondary outer skyline monolith for deep parallax
          if (!isMobile && rng() > 0.28) {
            const farX = side * (28 + rng() * 14);
            const farH = 14 + rng() * 22;
            dummy.position.set(farX, deckY + farH * 0.5, z + (rng() - 0.5) * 4);
            dummy.scale.set(4.5 + rng() * 4.5, farH, 4 + rng() * 5);
            dummy.updateMatrix();
            monolithMatrices.push(dummy.matrix.clone());
          }
        }

        // Cross-corridor overhead structural gantry beam every ~20 units
        if (Math.abs(Math.round(z) % 20) < monolithStep * 0.55) {
          dummy.position.set(0, 11.4, z);
          dummy.scale.set(36, 0.55, 0.85);
          dummy.updateMatrix();
          gantryMatrices.push(dummy.matrix.clone());

          // Low mezzanine conduit bridge under the corridor
          dummy.position.set(0, deckY + 1.1, z);
          dummy.scale.set(28, 0.45, 1.35);
          dummy.updateMatrix();
          gantryMatrices.push(dummy.matrix.clone());
        }
      }

      const unitBoxGeo = trackGeo(new THREE.BoxGeometry(1, 1, 1));
      const monolithMesh = new THREE.InstancedMesh(unitBoxGeo, metalDarkMat, monolithMatrices.length);
      monolithMatrices.forEach((m, i) => monolithMesh.setMatrixAt(i, m));
      monolithMesh.instanceMatrix.needsUpdate = true;
      scene.add(monolithMesh);

      const finMesh = new THREE.InstancedMesh(unitBoxGeo, metalTrimMat, finMatrices.length);
      finMatrices.forEach((m, i) => finMesh.setMatrixAt(i, m));
      finMesh.instanceMatrix.needsUpdate = true;
      scene.add(finMesh);

      const gantryMesh = new THREE.InstancedMesh(unitBoxGeo, metalMidMat, gantryMatrices.length);
      gantryMatrices.forEach((m, i) => gantryMesh.setMatrixAt(i, m));
      gantryMesh.instanceMatrix.needsUpdate = true;
      scene.add(gantryMesh);

      // ------------------------------------------------------------------
      // Layer B — Network Modules & 7 District-Specific Assemblies
      // ------------------------------------------------------------------
      const moduleBaseMatrices = [];
      const moduleCapMatrices = [];
      const moduleLedRecords = []; // { matrix, district, accent, phase }
      const districtNodeAnchors = Array.from({ length: 7 }, () => []);
      const pathways = []; // { points, district, accent, phase }

      const addModule = (pos, scale, district, accent = 0, withRiser = true, rotY = 0) => {
        // Carrier socket
        dummy.position.copy(pos);
        dummy.rotation.set(0, rotY, 0);
        dummy.scale.set(scale.x, scale.y, scale.z);
        dummy.updateMatrix();
        moduleBaseMatrices.push(dummy.matrix.clone());

        // Machined processor cap plate slightly inset on top
        dummy.position.set(pos.x, pos.y + scale.y * 0.56, pos.z);
        dummy.scale.set(scale.x * 0.72, Math.max(0.14, scale.y * 0.28), scale.z * 0.72);
        dummy.updateMatrix();
        moduleCapMatrices.push(dummy.matrix.clone());

        // Emissive perimeter/top indicator bar
        dummy.position.set(pos.x, pos.y + scale.y * 0.74, pos.z);
        dummy.scale.set(scale.x * 0.62, 0.09, 0.14);
        dummy.updateMatrix();
        moduleLedRecords.push({
          matrix: dummy.matrix.clone(),
          district,
          accent,
          phase: rng() * Math.PI * 2,
        });

        // Grounded vertical stanchion so nothing looks randomly floating
        if (withRiser && pos.y > deckY + 1.2) {
          const riserH = pos.y - scale.y * 0.5 - deckY;
          dummy.position.set(pos.x, deckY + riserH * 0.5, pos.z);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(0.16, riserH, 0.16);
          dummy.updateMatrix();
          riserMatrices.push(dummy.matrix.clone());
        }

        const anchor = pos.clone();
        districtNodeAnchors[district].push(anchor);
        return anchor;
      };

      const addPath = (a, b, district, accent = 0, mode = 'chamfer', liftY = 0) => {
        pathways.push({
          points: buildOrthogonalPath(a, b, mode, liftY),
          district,
          accent,
          phase: rng(),
        });
      };

      // ---- DISTRICT 0: AI Chatbots & Customer Support (Opposing Relay Arrays) ----
      {
        const z0 = DISTRICT_Z[0];
        const leftNodes = [];
        const rightNodes = [];
        for (let i = 0; i < 4; i++) {
          const z = z0 + 6 - i * 4;
          const y = -3.8 + (i % 2) * 1.9;
          leftNodes.push(
            addModule(new THREE.Vector3(-8.4, y, z), new THREE.Vector3(1.6, 0.75, 2.2), 0, i === 1 ? 1 : 0, true, 0.18),
          );
          rightNodes.push(
            addModule(new THREE.Vector3(8.4, y + 0.5, z - 0.8), new THREE.Vector3(1.6, 0.75, 2.2), 0, i === 2 ? 1 : 0, true, -0.18),
          );
        }
        // Central communication relay bridge nodes
        const relayA = addModule(new THREE.Vector3(-2.6, -5.8, z0 + 2), new THREE.Vector3(1.3, 0.55, 1.3), 0, 0, true);
        const relayB = addModule(new THREE.Vector3(2.6, -5.2, z0 - 2), new THREE.Vector3(1.3, 0.55, 1.3), 0, 1, true);
        // Bidirectional cross-talk pathways
        for (let i = 0; i < leftNodes.length; i++) {
          addPath(leftNodes[i], rightNodes[i], 0, i % 2 === 1 ? 1 : 0, 'chamfer', 0.8 + i * 0.25);
          addPath(leftNodes[i], i % 2 === 0 ? relayA : relayB, 0, 0, 'elbow', -0.4);
          addPath(rightNodes[i], i % 2 === 0 ? relayB : relayA, 0, i === 2 ? 1 : 0, 'elbow', -0.2);
        }
        addPath(relayA, relayB, 0, 1, 'chamfer', 0.3);
      }

      // ---- DISTRICT 1: Workflow & Business Process Automation (Sequential Pipeline) ----
      {
        const z1 = DISTRICT_Z[1];
        const stageNodes = [];
        for (let i = 0; i < 6; i++) {
          const z = z1 + 7.5 - i * 3.1;
          const x = Math.sin(i * 0.72) * 5.2;
          const y = -6.2 + i * 0.65;
          stageNodes.push(
            addModule(new THREE.Vector3(x, y, z), new THREE.Vector3(2.3, 0.62, 1.6), 1, i === 2 || i === 5 ? 1 : 0, true),
          );
        }
        // Secondary branch modules
        const branchL = addModule(new THREE.Vector3(-9.2, -4.6, z1 - 1.5), new THREE.Vector3(1.8, 0.58, 1.6), 1, 0, true);
        const branchR = addModule(new THREE.Vector3(9.4, -3.2, z1 - 4.8), new THREE.Vector3(1.8, 0.58, 1.6), 1, 1, true);

        for (let i = 0; i < stageNodes.length - 1; i++) {
          addPath(stageNodes[i], stageNodes[i + 1], 1, i === 2 ? 1 : 0, 'chamfer', 0.15);
          addPath(stageNodes[i], stageNodes[i + 1], 1, 0, 'rise', 0.9);
        }
        addPath(stageNodes[2], branchL, 1, 0, 'chamfer', 0.3);
        addPath(branchL, stageNodes[4], 1, 0, 'chamfer', 0.3);
        addPath(stageNodes[3], branchR, 1, 1, 'chamfer', 0.2);
        addPath(branchR, stageNodes[5], 1, 1, 'chamfer', 0.2);
      }

      // ---- DISTRICT 2: AI-Powered Lead Generation (Converging Scanning Array) ----
      const scannerSweepGroup = new THREE.Group();
      {
        const z2 = DISTRICT_Z[2];
        const hub = addModule(new THREE.Vector3(0, -4.8, z2), new THREE.Vector3(2.8, 1.15, 2.8), 2, 1, true);

        // Tall sleek beacon pylon above the lead aggregation hub
        const pylonGeo = trackGeo(new THREE.CylinderGeometry(0.18, 0.42, 6.2, 6));
        const pylon = new THREE.Mesh(pylonGeo, metalTrimMat);
        pylon.position.set(hub.x, hub.y + 3.4, hub.z);
        scene.add(pylon);

        // Subtle rotating directional scan arc (clean geometric wedge)
        scannerSweepGroup.position.set(hub.x, hub.y + 1.8, hub.z);
        const scanArcGeo = trackGeo(new THREE.RingGeometry(4.2, 4.38, 48, 1, 0, Math.PI * 0.58));
        const scanArcMat = trackMat(
          new THREE.MeshBasicMaterial({
            color: palette.orange,
            transparent: true,
            opacity: 0.48,
            side: THREE.DoubleSide,
            depthWrite: false,
            blending: palette.blending,
          }),
        );
        const scanArc = new THREE.Mesh(scanArcGeo, scanArcMat);
        scanArc.rotation.x = -Math.PI / 2;
        scannerSweepGroup.add(scanArc);
        scene.add(scannerSweepGroup);
        scannerSweepGroup.userData = { scanArcMat, role: 'lead-sweep' };

        const count = 8;
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2 + 0.25;
          const radius = 8.4 + (i % 2) * 2.1;
          const x = Math.cos(angle) * radius;
          const z = z2 + Math.sin(angle) * radius * 0.78;
          const y = -6.6 + (i % 3) * 0.9;
          const node = addModule(new THREE.Vector3(x, y, z), new THREE.Vector3(1.25, 0.65, 1.25), 2, i % 3 === 0 ? 1 : 0, true, -angle);
          addPath(node, hub, 2, i % 3 === 0 ? 1 : 0, 'chamfer', 0.4);
        }
      }

      // ---- DISTRICT 3: Document Processing & RAG (Clustered Wafer Slabs + Vector Lattice) ----
      const ragGroup = new THREE.Group();
      {
        const z3 = DISTRICT_Z[3];
        const slabGeo = trackGeo(new THREE.BoxGeometry(0.14, 3.2, 2.2));
        const clusterCenters = [
          new THREE.Vector3(-7.8, -5.8, z3 + 2.4),
          new THREE.Vector3(7.8, -5.2, z3 - 1.8),
        ];

        clusterCenters.forEach((center, ci) => {
          const base = addModule(
            new THREE.Vector3(center.x, center.y - 2.1, center.z),
            new THREE.Vector3(3.8, 0.55, 3.4),
            3,
            ci === 1 ? 1 : 0,
            true,
          );
          for (let s = 0; s < 6; s++) {
            const slab = new THREE.Mesh(slabGeo, glassDocMat);
            slab.position.set(
              center.x + (s - 2.5) * 0.52,
              center.y + (s % 2) * 0.28,
              center.z + (s % 3 - 1) * 0.25,
            );
            slab.rotation.y = (ci === 0 ? 0.22 : -0.22) + (s % 2) * 0.04;
            ragGroup.add(slab);
          }

          const indexNode = addModule(
            new THREE.Vector3(ci === 0 ? -2.2 : 2.2, -3.5 + ci * 0.8, z3 + (ci === 0 ? -1.4 : 2.2)),
            new THREE.Vector3(1.5, 0.8, 1.5),
            3,
            ci === 0 ? 0 : 1,
            true,
          );
          addPath(base, indexNode, 3, ci === 1 ? 1 : 0, 'rise', 0.9);
        });

        // Central faceted vector cluster wireframe lattice (subtle architectural diamond)
        const latticeGeo = trackGeo(new THREE.OctahedronGeometry(2.3, 1));
        const latticeEdgeGeo = trackGeo(new THREE.EdgesGeometry(latticeGeo));
        const latticeEdgeMat = trackMat(
          new THREE.LineBasicMaterial({
            color: palette.cyan,
            transparent: true,
            opacity: 0.42,
            blending: palette.blending,
          }),
        );
        const lattice = new THREE.LineSegments(latticeEdgeGeo, latticeEdgeMat);
        lattice.position.set(0, -1.6, z3);
        lattice.name = 'rag-lattice';
        ragGroup.add(lattice);
        ragGroup.userData = { lattice, latticeEdgeMat };

        const ragAnchor = new THREE.Vector3(0, -1.6, z3);
        districtNodeAnchors[3].forEach((n, idx) => {
          addPath(n, ragAnchor, 3, idx % 2 === 0 ? 0 : 1, 'elbow', 0.4);
        });
        scene.add(ragGroup);
      }

      // ---- DISTRICT 4: Custom AI Agents (Autonomous Communicating Peer Mesh) ----
      {
        const z4 = DISTRICT_Z[4];
        const peerNodes = [];
        const peerCoords = [
          [-7.6, -2.5, z4 + 5.5],
          [7.4, -1.8, z4 + 4.2],
          [-4.2, 1.4, z4 - 0.5],
          [4.4, -4.6, z4 - 1.2],
          [-8.2, -5.2, z4 - 4.8],
          [7.2, 0.9, z4 - 5.4],
          [0.0, -3.4, z4 + 0.8],
        ];
        peerCoords.forEach(([x, y, z], i) => {
          peerNodes.push(
            addModule(
              new THREE.Vector3(x, y, z),
              new THREE.Vector3(1.5, 1.1, 1.5),
              4,
              i === 2 || i === 6 ? 1 : 0,
              true,
              i * 0.4,
            ),
          );
        });
        // Rich peer-to-peer mesh linking autonomous agents
        const pairs = [
          [0, 2], [0, 6], [0, 4], [1, 2], [1, 6], [1, 3],
          [2, 5], [2, 6], [3, 5], [3, 6], [4, 6], [5, 6], [4, 2], [1, 5],
        ];
        pairs.forEach(([a, b], idx) => {
          addPath(peerNodes[a], peerNodes[b], 4, idx % 4 === 0 ? 1 : 0, 'chamfer', (idx % 3) * 0.35);
        });
      }

      // ---- DISTRICT 5: AI Strategy & Consulting (Macro Topology Grid Terrace) ----
      {
        const z5 = DISTRICT_Z[5];
        const tierNodes = [];
        for (let row = 0; row < 3; row++) {
          for (let col = 0; col < 3; col++) {
            const x = (col - 1) * 6.8;
            const z = z5 + 5.8 - row * 5.8;
            const y = -6.8 + row * 1.4 + (col === 1 ? 1.0 : 0);
            tierNodes.push(
              addModule(
                new THREE.Vector3(x, y, z),
                new THREE.Vector3(2.2, 0.48, 2.2),
                5,
                row === 1 && col === 1 ? 1 : 0,
                true,
              ),
            );
          }
        }
        // Macro grid topology connections spanning rows & columns
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const idx = r * 3 + c;
            if (c < 2) addPath(tierNodes[idx], tierNodes[idx + 1], 5, r === 1 ? 1 : 0, 'chamfer', 0.25);
            if (r < 2) addPath(tierNodes[idx], tierNodes[idx + 3], 5, c === 1 ? 1 : 0, 'chamfer', 0.4);
          }
        }
        addPath(tierNodes[0], tierNodes[8], 5, 1, 'rise', 1.6);
        addPath(tierNodes[2], tierNodes[6], 5, 0, 'rise', 2.0);
      }

      // ---- DISTRICT 6: Custom AI-Integrated Software (Multi-Tier Service Fabric) ----
      {
        const z6 = DISTRICT_Z[6];
        const stackNodes = [];
        const tierPositions = [
          [-9.5, -5.8, z6 + 4.5, 2.2, 2.2],
          [-3.8, -4.4, z6 + 4.0, 2.6, 1.4],
          [3.8, -4.4, z6 + 4.0, 2.6, 1.4],
          [9.5, -5.8, z6 + 4.5, 2.2, 2.2],
          [-6.8, -2.4, z6 - 1.5, 2.8, 1.6],
          [0.0, -1.6, z6 - 2.0, 3.4, 1.8],
          [6.8, -2.4, z6 - 1.5, 2.8, 1.6],
          [-4.2, -5.2, z6 - 7.5, 2.4, 2.6],
          [4.2, -5.2, z6 - 7.5, 2.4, 2.6],
        ];
        tierPositions.forEach(([x, y, z, w, h], i) => {
          stackNodes.push(
            addModule(new THREE.Vector3(x, y, z), new THREE.Vector3(w, h, 2.0), 6, i === 5 || i === 1 ? 1 : 0, true),
          );
        });
        const fabricPairs = [
          [0, 1], [1, 2], [2, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6],
          [3, 6], [4, 5], [5, 6], [4, 7], [5, 7], [5, 8], [6, 8], [7, 8],
        ];
        fabricPairs.forEach(([a, b], idx) => {
          addPath(stackNodes[a], stackNodes[b], 6, idx % 3 === 0 ? 1 : 0, 'chamfer', 0.35);
        });
      }

      // ---- Global Inter-District Backbone Trunks (District index = 7) ----
      const backboneLeftPts = [];
      const backboneRightPts = [];
      for (let z = 10; z >= -142; z -= 14) {
        backboneLeftPts.push(new THREE.Vector3(-12.2, -6.4, z));
        backboneRightPts.push(new THREE.Vector3(12.2, -6.4, z));
      }
      pathways.push({ points: backboneLeftPts, district: 7, accent: 0, phase: 0.1 });
      pathways.push({ points: backboneRightPts, district: 7, accent: 0, phase: 0.62 });

      // Cross-district spine bridges connecting adjacent service districts seamlessly
      for (let d = 0; d < 6; d++) {
        const aList = districtNodeAnchors[d];
        const bList = districtNodeAnchors[d + 1];
        if (aList.length && bList.length) {
          addPath(aList[aList.length - 1], bList[0], 7, d % 2 === 0 ? 1 : 0, 'chamfer', 0.6);
          if (aList.length > 1 && bList.length > 1) {
            addPath(aList[Math.floor(aList.length / 2)], bList[1], 7, 0, 'rise', 0.9);
          }
        }
      }

      // Build instanced module meshes
      const moduleBaseMesh = new THREE.InstancedMesh(unitBoxGeo, metalDarkMat, moduleBaseMatrices.length);
      moduleBaseMatrices.forEach((m, i) => moduleBaseMesh.setMatrixAt(i, m));
      moduleBaseMesh.instanceMatrix.needsUpdate = true;
      scene.add(moduleBaseMesh);

      const moduleCapMesh = new THREE.InstancedMesh(unitBoxGeo, metalTrimMat, moduleCapMatrices.length);
      moduleCapMatrices.forEach((m, i) => moduleCapMesh.setMatrixAt(i, m));
      moduleCapMesh.instanceMatrix.needsUpdate = true;
      scene.add(moduleCapMesh);

      const riserMesh = new THREE.InstancedMesh(unitBoxGeo, metalMidMat, riserMatrices.length);
      riserMatrices.forEach((m, i) => riserMesh.setMatrixAt(i, m));
      riserMesh.instanceMatrix.needsUpdate = true;
      scene.add(riserMesh);

      // Combined emissive indicator instanced mesh (module LEDs + monolith strips)
      const allIndicators = [...moduleLedRecords, ...monolithStrips];
      const indicatorMesh = new THREE.InstancedMesh(unitBoxGeo, indicatorMat, allIndicators.length);
      const tmpColor = new THREE.Color();
      allIndicators.forEach((rec, i) => {
        indicatorMesh.setMatrixAt(i, rec.matrix);
        indicatorMesh.setColorAt(i, tmpColor.setHex(palette.blue));
      });
      indicatorMesh.instanceMatrix.needsUpdate = true;
      if (indicatorMesh.instanceColor) indicatorMesh.instanceColor.needsUpdate = true;
      scene.add(indicatorMesh);

      // ------------------------------------------------------------------
      // Layer C — Custom BufferGeometry Pathways + GLSL ShaderMaterial
      // ------------------------------------------------------------------
      const segPositions = [];
      const segProgress = [];
      const segDistrict = [];
      const segPhase = [];
      const segAccent = [];

      pathways.forEach((p) => {
        const pts = p.points;
        const count = pts.length;
        for (let i = 0; i < count - 1; i++) {
          const t0 = i / Math.max(count - 1, 1);
          const t1 = (i + 1) / Math.max(count - 1, 1);
          segPositions.push(pts[i].x, pts[i].y, pts[i].z);
          segPositions.push(pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
          segProgress.push(t0, t1);
          segDistrict.push(p.district, p.district);
          segPhase.push(p.phase, p.phase);
          segAccent.push(p.accent, p.accent);
        }
      });

      const pathwayGeo = trackGeo(new THREE.BufferGeometry());
      pathwayGeo.setAttribute('position', new THREE.Float32BufferAttribute(segPositions, 3));
      pathwayGeo.setAttribute('aProgress', new THREE.Float32BufferAttribute(segProgress, 1));
      pathwayGeo.setAttribute('aDistrict', new THREE.Float32BufferAttribute(segDistrict, 1));
      pathwayGeo.setAttribute('aPhase', new THREE.Float32BufferAttribute(segPhase, 1));
      pathwayGeo.setAttribute('aAccent', new THREE.Float32BufferAttribute(segAccent, 1));

      const districtWeights = [1, 0.22, 0.14, 0.1, 0.1, 0.1, 0.1, 0.42];
      const pathwayMat = trackMat(
        new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 },
            uLightMode: { value: isLight ? 1 : 0 },
            uUnified: { value: 0 },
            uDistrictWeights: { value: districtWeights.slice() },
            uColorBlue: { value: new THREE.Color(palette.blue) },
            uColorCyan: { value: new THREE.Color(palette.cyan) },
            uColorOrange: { value: new THREE.Color(palette.orange) },
            uColorNavy: { value: new THREE.Color(palette.navy) },
          },
          vertexShader: PATHWAY_VERTEX_SHADER,
          fragmentShader: PATHWAY_FRAGMENT_SHADER,
          transparent: true,
          depthWrite: false,
          blending: palette.blending,
        }),
      );

      const pathwayLines = new THREE.LineSegments(pathwayGeo, pathwayMat);
      scene.add(pathwayLines);

      // ------------------------------------------------------------------
      // Layer D — Directed Data Packets (Instanced Optical Slugs)
      // ------------------------------------------------------------------
      const packetCount = isMobile ? 48 : isTablet ? 86 : 132;
      const packetGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.11, 0.92));
      const packetMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          toneMapped: false,
        }),
      );
      const packetMesh = new THREE.InstancedMesh(packetGeo, packetMat, packetCount);
      const packets = [];
      for (let i = 0; i < packetCount; i++) {
        const pathIdx = i % pathways.length;
        const p = pathways[pathIdx];
        packets.push({
          pathIdx,
          district: p.district,
          accent: p.accent,
          t: rng(),
          dir: rng() > 0.35 ? 1 : -1,
          baseSpeed: 0.08 + rng() * 0.14,
        });
        packetMesh.setColorAt(i, tmpColor.setHex(p.accent ? palette.orange : palette.cyan));
      }
      if (packetMesh.instanceColor) packetMesh.instanceColor.needsUpdate = true;
      scene.add(packetMesh);

      // Restrained floating micro-motes (NOT a dense starfield)
      const moteCount = isMobile ? 24 : isTablet ? 46 : 84;
      const motePos = new Float32Array(moteCount * 3);
      for (let i = 0; i < moteCount; i++) {
        motePos[i * 3] = (rng() - 0.5) * 44;
        motePos[i * 3 + 1] = -9 + rng() * 20;
        motePos[i * 3 + 2] = 12 - rng() * 165;
      }
      const moteGeo = trackGeo(new THREE.BufferGeometry());
      moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
      const moteMat = trackMat(
        new THREE.PointsMaterial({
          color: palette.moteColor,
          size: isMobile ? 0.18 : 0.15,
          transparent: true,
          opacity: palette.moteOpacity,
          depthWrite: false,
          blending: palette.blending,
        }),
      );
      const motes = new THREE.Points(moteGeo, moteMat);
      scene.add(motes);

      // ------------------------------------------------------------------
      // Layer E — Restrained Volumetric Atmospheric Light Ribbons
      // ------------------------------------------------------------------
      const hazePlaneGeo = trackGeo(new THREE.PlaneGeometry(18, 22));
      const hazeMatBlue = trackMat(
        new THREE.ShaderMaterial({
          uniforms: {
            uColor: { value: new THREE.Color(palette.hazeBlue) },
            uOpacity: { value: palette.hazeOpacity },
          },
          vertexShader: HAZE_VERTEX_SHADER,
          fragmentShader: HAZE_FRAGMENT_SHADER,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: palette.blending,
        }),
      );
      const hazeMatOrange = trackMat(
        new THREE.ShaderMaterial({
          uniforms: {
            uColor: { value: new THREE.Color(palette.hazeOrange) },
            uOpacity: { value: palette.hazeOpacity * 0.72 },
          },
          vertexShader: HAZE_VERTEX_SHADER,
          fragmentShader: HAZE_FRAGMENT_SHADER,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: palette.blending,
        }),
      );

      const hazeBlue = new THREE.Mesh(hazePlaneGeo, hazeMatBlue);
      hazeBlue.position.set(-7.5, -0.5, DISTRICT_Z[0]);
      hazeBlue.rotation.y = 0.35;
      scene.add(hazeBlue);

      const hazeOrange = new THREE.Mesh(hazePlaneGeo, hazeMatOrange);
      hazeOrange.position.set(8.2, 0.5, DISTRICT_Z[0] - 4);
      hazeOrange.rotation.y = -0.35;
      scene.add(hazeOrange);

      // ------------------------------------------------------------------
      // Camera Rail (Continuous Journey Through All 7 Services -> Unified CTA)
      // ------------------------------------------------------------------
      const cameraCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.0, 2.2, 12.0), // Intro overlook
        new THREE.Vector3(-2.6, 0.8, 3.5), // 01 Chatbots
        new THREE.Vector3(2.8, 0.4, -15.5), // 02 Workflow
        new THREE.Vector3(-2.2, 1.4, -34.5), // 03 Leads
        new THREE.Vector3(2.4, 0.6, -54.5), // 04 RAG
        new THREE.Vector3(-2.5, 1.1, -74.0), // 05 Agents
        new THREE.Vector3(1.8, 3.0, -92.5), // 06 Strategy (slightly elevated topology view)
        new THREE.Vector3(-1.4, 2.0, -112.0), // 07 Software
        new THREE.Vector3(0.0, 6.2, -148.0), // Unified CTA elevated pullback
      ]);

      const lookCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.0, -3.5, -18.0),
        new THREE.Vector3(0.8, -3.8, -14.0),
        new THREE.Vector3(-0.6, -4.4, -32.0),
        new THREE.Vector3(0.0, -3.8, -50.0),
        new THREE.Vector3(0.0, -3.2, -70.0),
        new THREE.Vector3(0.0, -2.5, -90.0),
        new THREE.Vector3(0.0, -4.6, -112.0),
        new THREE.Vector3(0.0, -3.6, -132.0),
        new THREE.Vector3(0.0, -2.8, -96.0), // Look back across unified network
      ]);

      // ------------------------------------------------------------------
      // Theme Synchronizer (observes existing data-theme attribute)
      // ------------------------------------------------------------------
      const applyTheme = () => {
        isLight = getThemeIsLight();
        palette = isLight ? PALETTES.light : PALETTES.dark;

        fog.color.setHex(palette.fog);
        fog.density = palette.fogDensity;
        scene.background.setHex(palette.fog);
        renderer.setClearColor(palette.fog, 1);
        renderer.toneMappingExposure = palette.exposure;

        metalDarkMat.color.setHex(palette.metalDark);
        metalMidMat.color.setHex(palette.metalMid);
        metalTrimMat.color.setHex(palette.metalTrim);
        glassDocMat.color.setHex(palette.glassDoc);
        glassDocMat.opacity = isLight ? 0.48 : 0.42;

        hemiLight.color.setHex(palette.hemiSky);
        hemiLight.groundColor.setHex(palette.hemiGround);
        hemiLight.intensity = palette.hemiIntensity;
        keyLight.color.setHex(palette.keyColor);
        keyLight.intensity = palette.keyIntensity;
        rimLight.color.setHex(palette.rimColor);
        rimLight.intensity = palette.rimIntensity;
        localBlueLight.color.setHex(palette.accentLightBlue);
        localBlueLight.intensity = palette.accentIntensity;
        localOrangeLight.color.setHex(palette.accentLightOrange);
        localOrangeLight.intensity = palette.accentIntensity * 0.75;

        deckMat.uniforms.uLightMode.value = isLight ? 1 : 0;
        deckMat.uniforms.uBaseColor.value.setHex(palette.deckBase);
        deckMat.uniforms.uTraceColor.value.setHex(palette.deckTrace);
        deckMat.uniforms.uAccentColor.value.setHex(palette.deckAccent);
        deckMat.uniforms.uFogColor.value.setHex(palette.fog);
        deckMat.uniforms.uFogDensity.value = palette.fogDensity;

        pathwayMat.uniforms.uLightMode.value = isLight ? 1 : 0;
        pathwayMat.uniforms.uColorBlue.value.setHex(palette.blue);
        pathwayMat.uniforms.uColorCyan.value.setHex(palette.cyan);
        pathwayMat.uniforms.uColorOrange.value.setHex(palette.orange);
        pathwayMat.uniforms.uColorNavy.value.setHex(palette.navy);
        pathwayMat.blending = palette.blending;
        pathwayMat.needsUpdate = true;

        hazeMatBlue.uniforms.uColor.value.setHex(palette.hazeBlue);
        hazeMatBlue.uniforms.uOpacity.value = palette.hazeOpacity;
        hazeMatBlue.blending = palette.blending;
        hazeMatBlue.needsUpdate = true;

        hazeMatOrange.uniforms.uColor.value.setHex(palette.hazeOrange);
        hazeMatOrange.uniforms.uOpacity.value = palette.hazeOpacity * 0.72;
        hazeMatOrange.blending = palette.blending;
        hazeMatOrange.needsUpdate = true;

        moteMat.color.setHex(palette.moteColor);
        moteMat.opacity = palette.moteOpacity;
        moteMat.blending = palette.blending;
        moteMat.needsUpdate = true;

        scannerSweepGroup.userData.scanArcMat.color.setHex(palette.orange);
        scannerSweepGroup.userData.scanArcMat.blending = palette.blending;
        scannerSweepGroup.userData.scanArcMat.needsUpdate = true;

        ragGroup.userData.latticeEdgeMat.color.setHex(palette.cyan);
        ragGroup.userData.latticeEdgeMat.blending = palette.blending;
        ragGroup.userData.latticeEdgeMat.needsUpdate = true;
      };

      const themeObserver = new MutationObserver((mutations) => {
        for (const m of mutations) {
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

      // ------------------------------------------------------------------
      // Scroll & Pointer State (Imperative — zero React re-renders)
      // ------------------------------------------------------------------
      let targetScroll = 0;
      let smoothScroll = 0;
      let pointerX = 0;
      let pointerY = 0;
      let smoothPointerX = 0;
      let smoothPointerY = 0;
      let smoothFocusZ = DISTRICT_Z[0];
      let smoothUnified = 0;
      let lastTelemetryCode = '';
      let lastCoordText = '';

      const updateScrollProgress = () => {
        const doc = document.documentElement;
        const max = Math.max(doc.scrollHeight - window.innerHeight, 1);
        targetScroll = Math.max(0, Math.min(1, window.scrollY / max));
      };
      updateScrollProgress();

      const onScroll = () => {
        updateScrollProgress();
        if (isReduced()) renderFrame(0.016, true);
      };
      window.addEventListener('scroll', onScroll, { passive: true });

      const onPointerMove = (e) => {
        if (isMobile || isReduced()) return;
        pointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
        pointerY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      // Resize handling
      const onResize = () => {
        if (disposed) return;
        const w = host.clientWidth || window.innerWidth;
        const h = Math.max(host.clientHeight || window.innerHeight, 1);
        const nowMobile = w < 768;
        camera.fov = nowMobile ? 54 : 44;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, nowMobile ? 1.25 : maxDpr));
        renderer.setSize(w, h);
        updateScrollProgress();
        if (isReduced()) renderFrame(0.016, true);
      };
      const resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(host);
      window.addEventListener('resize', onResize, { passive: true });

      // WebGL context loss / restore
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

      // Pause rendering when tab is hidden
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

      // ------------------------------------------------------------------
      // Frame Renderer
      // ------------------------------------------------------------------
      const camPos = new THREE.Vector3();
      const lookPos = new THREE.Vector3();
      const packetPos = new THREE.Vector3();
      const packetTan = new THREE.Vector3();
      const quat = new THREE.Quaternion();
      const zAxis = new THREE.Vector3(0, 0, 1);
      const scaleVec = new THREE.Vector3();
      const cBlue = new THREE.Color();
      const cCyan = new THREE.Color();
      const cOrange = new THREE.Color();
      const cDim = new THREE.Color();

      let elapsed = 0;
      let lastTime = performance.now();
      let indicatorTick = 0;

      function renderFrame(dt, snap = false) {
        const damp = snap ? 1 : 1 - Math.exp(-dt * 4.2);
        const fastDamp = snap ? 1 : 1 - Math.exp(-dt * 6.5);

        smoothScroll += (targetScroll - smoothScroll) * damp;
        smoothPointerX += (pointerX - smoothPointerX) * fastDamp;
        smoothPointerY += (pointerY - smoothPointerY) * fastDamp;

        const activeIdx = Math.max(0, Math.min(6, activeServiceRef.current || 0));
        // Ramp into unified state smoothly near the bottom CTA section
        const targetUnified = smoothScroll > 0.85 ? Math.min(1, (smoothScroll - 0.85) / 0.12) : 0;
        smoothUnified += (targetUnified - smoothUnified) * damp;

        // Smooth camera journey along spline + subtle breathing & pointer parallax
        const railT = Math.max(0, Math.min(1, smoothScroll));
        cameraCurve.getPointAt(railT, camPos);
        lookCurve.getPointAt(railT, lookPos);

        const breath = snap ? 0 : Math.sin(elapsed * 0.36) * 0.22;
        camPos.x += smoothPointerX * 1.15 + (snap ? 0 : Math.sin(elapsed * 0.22) * 0.18);
        camPos.y += -smoothPointerY * 0.65 + breath;

        // Subtle FOV expansion during Strategy (05) & unified finale for broader topology reveal
        const strategyBoost = Math.max(districtWeights[5] * 3.5, smoothUnified * 5.0);
        const targetFov = (isMobile ? 54 : 44) + strategyBoost;
        if (Math.abs(camera.fov - targetFov) > 0.04) {
          camera.fov += (targetFov - camera.fov) * damp;
          camera.updateProjectionMatrix();
        }

        camera.position.copy(camPos);
        camera.lookAt(lookPos);

        // Update district activation weights smoothly
        for (let i = 0; i < 7; i++) {
          const isCurrent = i === activeIdx;
          const isNeighbor = Math.abs(i - activeIdx) === 1;
          const target = Math.max(
            isCurrent ? 1.0 : isNeighbor ? 0.28 : 0.1,
            smoothUnified * 0.86,
          );
          districtWeights[i] += (target - districtWeights[i]) * damp;
          pathwayMat.uniforms.uDistrictWeights.value[i] = districtWeights[i];
        }
        districtWeights[7] = 0.42 + smoothUnified * 0.52;
        pathwayMat.uniforms.uDistrictWeights.value[7] = districtWeights[7];

        // Deck & pathway uniforms
        const targetFocusZ = smoothUnified > 0.5 ? -68 : DISTRICT_Z[activeIdx];
        smoothFocusZ += (targetFocusZ - smoothFocusZ) * damp;
        deckMat.uniforms.uTime.value = elapsed;
        deckMat.uniforms.uFocusZ.value = smoothFocusZ;
        deckMat.uniforms.uUnified.value = smoothUnified;

        pathwayMat.uniforms.uTime.value = elapsed;
        pathwayMat.uniforms.uUnified.value = smoothUnified;

        // Traveling atmospheric lights & volumetric haze ribbons follow active district
        localBlueLight.position.z = smoothFocusZ + 3;
        localBlueLight.position.x = -5.5 + Math.sin(elapsed * 0.28) * 1.4;
        localOrangeLight.position.z = smoothFocusZ - 4;
        localOrangeLight.position.x = 6.2 + Math.cos(elapsed * 0.24) * 1.4;

        hazeBlue.position.z += (smoothFocusZ + 2 - hazeBlue.position.z) * damp;
        hazeOrange.position.z += (smoothFocusZ - 4 - hazeOrange.position.z) * damp;

        // Service-specific subtle mechanical choreography
        scannerSweepGroup.rotation.y = elapsed * (0.35 + districtWeights[2] * 0.9);
        scannerSweepGroup.userData.scanArcMat.opacity =
          (isLight ? 0.22 : 0.16) + districtWeights[2] * (isLight ? 0.42 : 0.48);

        const lattice = ragGroup.userData.lattice;
        lattice.rotation.y = elapsed * (0.14 + districtWeights[3] * 0.25);
        lattice.rotation.x = Math.sin(elapsed * 0.2) * 0.16;
        ragGroup.userData.latticeEdgeMat.opacity =
          (isLight ? 0.16 : 0.14) + districtWeights[3] * (isLight ? 0.42 : 0.52);

        // Slow ambient drift for subtle floating motes
        motes.position.y = Math.sin(elapsed * 0.18) * 0.35;

        // Update directed optical data packets along pathways
        cBlue.setHex(palette.blue);
        cCyan.setHex(palette.cyan);
        cOrange.setHex(palette.orange);
        cDim.setHex(isLight ? 0x6f84a0 : 0x162b4a);

        for (let i = 0; i < packetCount; i++) {
          const pkt = packets[i];
          const w = districtWeights[Math.min(pkt.district, 7)];
          const speedMult = 0.55 + w * 1.15;
          if (!snap) {
            pkt.t = (pkt.t + pkt.dir * pkt.baseSpeed * speedMult * dt + 1) % 1;
          }
          const path = pathways[pkt.pathIdx];
          packetPos.copy(samplePolyline(path.points, pkt.t));
          packetTan.copy(getPolylineTangent(path.points, pkt.t));
          quat.setFromUnitVectors(zAxis, packetTan);

          const s = 0.65 + w * 0.72;
          scaleVec.set(s * 0.85, s * 0.85, s * (1.0 + w * 0.45));
          dummy.position.copy(packetPos);
          dummy.quaternion.copy(quat);
          dummy.scale.copy(scaleVec);
          dummy.updateMatrix();
          packetMesh.setMatrixAt(i, dummy.matrix);

          if (pkt.accent) {
            tmpColor.copy(cDim).lerp(cOrange, Math.min(1, 0.28 + w * 0.72));
          } else {
            tmpColor.copy(cDim).lerp(cCyan, Math.min(1, 0.22 + w * 0.78));
          }
          packetMesh.setColorAt(i, tmpColor);
        }
        packetMesh.instanceMatrix.needsUpdate = true;
        if (packetMesh.instanceColor) packetMesh.instanceColor.needsUpdate = true;

        // Update module & monolith emissive status strips (throttled every 2nd frame for efficiency)
        indicatorTick += 1;
        if (snap || indicatorTick % 2 === 0) {
          for (let i = 0; i < allIndicators.length; i++) {
            const rec = allIndicators[i];
            const w = districtWeights[rec.district];
            const pulse = 0.82 + 0.18 * Math.sin(elapsed * 1.5 + rec.phase);
            const activeAmt = Math.min(1, (0.14 + w * 0.86) * pulse);
            if (rec.accent) {
              tmpColor.copy(cDim).lerp(cOrange, activeAmt);
            } else {
              tmpColor.copy(cDim).lerp(w > 0.55 ? cCyan : cBlue, activeAmt);
            }
            indicatorMesh.setColorAt(i, tmpColor);
          }
          if (indicatorMesh.instanceColor) indicatorMesh.instanceColor.needsUpdate = true;
        }

        // Update minimal corner HUD telemetry directly via DOM refs (zero React re-renders)
        const nextCode = smoothUnified > 0.52 ? UNIFIED_CODE : DISTRICT_CODES[activeIdx];
        if (sectorLabelRef.current && nextCode !== lastTelemetryCode) {
          lastTelemetryCode = nextCode;
          sectorLabelRef.current.textContent = nextCode;
        }
        const zRead = `${Math.abs(camPos.z).toFixed(1).padStart(5, '0')}m`;
        if (coordLabelRef.current && zRead !== lastCoordText) {
          lastCoordText = zRead;
          coordLabelRef.current.textContent = `Z:${zRead}`;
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

      // Initial render & fade in
      renderStaticRef.current = () => {
        if (disposed || !isReduced()) return;
        renderFrame(0.016, true);
      };
      renderFrame(0.016, true);
      root.classList.add('is-ready');
      if (!isReduced()) {
        startLoop();
      }

      // Register cleanup callback
      cleanupFns.push(() => {
        renderStaticRef.current = null;
        if (rafId) window.cancelAnimationFrame(rafId);
        themeObserver.disconnect();
        resizeObserver.disconnect();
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
    <div className="ni-root" ref={rootRef} aria-hidden="true">
      <div className="ni-fallback" />
      <div className="ni-canvas-host" ref={hostRef} />
      <div className="ni-grain" />
      <div className="ni-scrim" />
      <div className="ni-telemetry">
        <span className="ni-telemetry-dot" />
        <span>ZELO // INFRASTRUCTURE</span>
        <span className="ni-telemetry-sep">|</span>
        <span className="ni-telemetry-sector" ref={sectorLabelRef}>
          {DISTRICT_CODES[0]}
        </span>
        <span className="ni-telemetry-sep">|</span>
        <span ref={coordLabelRef}>Z:012.0m</span>
      </div>
    </div>
  );
}

export default NeuralInfrastructure;
