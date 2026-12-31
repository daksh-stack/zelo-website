import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './BusinessGrowthNetwork.css';

/* ============================================================================
 * ZELO — BUSINESS GROWTH NETWORK (/demo)
 * Single persistent, scroll-responsive 3D intelligence ecosystem.
 *
 * Narrative stages driven smoothly by GSAP ScrollTrigger over page sections:
 *   0. Hero (.gl-hero)         — Network Formation (nodes & edges draw in)
 *   1. Simulator (#impact)     — Operational Activity (responds to calculator)
 *   2. Workflow (#workflow)    — Disconnected silos → Connected automation
 *   3. Builder (#builder)      — Sequential Workflow Construction spur
 *   4. Approach (.gl-approach) — Identify → Engineer → Improve
 *   5. Final CTA (.gl-final)   — Unified Connected Business Ecosystem pulse
 * ============================================================================ */

gsap.registerPlugin(ScrollTrigger);

const STAGE_LABELS = [
  '01 // FORMATION',
  '02 // ACTIVITY',
  '03 // TRANSITION',
  '04 // CONSTRUCTION',
  '05 // OPTIMISATION',
  '06 // ECOSYSTEM',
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
 * GLSL — Subtle Ground Reference Grid (gives architectural depth)
 * ---------------------------------------------------------------------------- */
const GRID_VERT = /* glsl */ `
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

const GRID_FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uLightMode;
  uniform float uScanRadius;
  uniform float uPulseWave;
  uniform vec3 uBaseColor;
  uniform vec3 uLineColor;
  uniform vec3 uAccentColor;
  uniform vec3 uFogColor;
  uniform float uFogDensity;

  varying vec2 vWorldXZ;
  varying float vDist;

  float gridLine(vec2 p, float stepSize, float width) {
    vec2 g = abs(fract(p / stepSize - 0.5) - 0.5) * stepSize;
    float d = min(g.x, g.y);
    return 1.0 - smoothstep(width * 0.45, width * 1.35, d);
  }

  void main() {
    vec2 p = vWorldXZ;
    float r = length(p);

    float fine = gridLine(p, 2.5, 0.04);
    float major = gridLine(p, 10.0, 0.085);

    // Subtle concentric radar / ecosystem pulse ring
    float dr = r - uScanRadius;
    float scanRing = exp(-(dr * dr) * 0.22);
    float pr = r - uPulseWave;
    float ecoPulse = exp(-(pr * pr) * 0.14);

    vec3 col = uBaseColor;
    float lineAlpha = fine * 0.16 + major * 0.34;
    col = mix(col, uLineColor, clamp(lineAlpha, 0.0, 0.72));

    if (uLightMode < 0.5) {
      col += uLineColor * ecoPulse * 0.16;
      col += uAccentColor * scanRing * 0.22;
    } else {
      col = mix(col, uLineColor, clamp(ecoPulse * 0.14, 0.0, 0.24));
      col = mix(col, uAccentColor, clamp(scanRing * 0.16, 0.0, 0.26));
    }

    float radialFade = 1.0 - smoothstep(14.0, 38.0, r);
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vDist * vDist);
    col = mix(uFogColor, col, radialFade);
    col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
  }
`;

/* ----------------------------------------------------------------------------
 * GLSL — Progressive Network Edge Shader
 * Groups:
 *   0 = core formation links
 *   1 = intra-cluster operational links
 *   2 = workflow bridges (fragmented/dimmed in traditional -> connected in AI)
 *   3 = constructed workflow spur (#builder)
 *   4 = macro ecosystem cross-links (#approach Engineer -> Final CTA)
 * ---------------------------------------------------------------------------- */
const EDGE_VERT = /* glsl */ `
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

const EDGE_FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uLightMode;
  uniform float uFormation;
  uniform float uActivity;
  uniform float uBridgeConnect;
  uniform float uBuilderDraw;
  uniform float uMacroDraw;
  uniform float uEcosystem;
  uniform float uIdentify;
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
    float drawMask = 1.0;
    float weight = 0.45;
    float pulseSpeed = 0.16;

    if (vGroup < 0.5) {
      // Group 0: Core formation edges
      float reveal = clamp(uFormation * 1.25 - vOrder * 0.25, 0.0, 1.0);
      drawMask = 1.0 - smoothstep(max(0.0, reveal - 0.06), reveal + 0.001, vProgress);
      weight = mix(0.32, 0.72, uActivity * 0.5 + uEcosystem * 0.5);
      pulseSpeed = 0.14 + uActivity * 0.14;
    } else if (vGroup < 1.5) {
      // Group 1: Operational cluster edges
      float reveal = clamp(uFormation * 1.35 - 0.15 - vOrder * 0.2, 0.0, 1.0);
      drawMask = 1.0 - smoothstep(max(0.0, reveal - 0.08), reveal + 0.001, vProgress);
      weight = mix(0.26, 0.78, uActivity * 0.65 + uEcosystem * 0.35);
      pulseSpeed = 0.16 + uActivity * 0.22;
    } else if (vGroup < 2.5) {
      // Group 2: Workflow comparison bridges (fragmented -> smooth connected)
      float dashed = smoothstep(0.35, 0.55, fract(vProgress * 5.0 - uTime * 0.08));
      float connectedDraw = 1.0 - smoothstep(max(0.0, uBridgeConnect - 0.08), uBridgeConnect + 0.001, vProgress);
      drawMask = mix(0.28 * dashed, 1.0, uBridgeConnect) * max(0.22, connectedDraw);
      weight = mix(0.14, 0.88, uBridgeConnect);
      pulseSpeed = mix(0.05, 0.32, uBridgeConnect);
    } else if (vGroup < 3.5) {
      // Group 3: Constructed workflow spur (#builder)
      float edgeStart = vOrder * 0.16;
      float edgeProgress = clamp((uBuilderDraw - edgeStart) / 0.22, 0.0, 1.0);
      drawMask = 1.0 - smoothstep(max(0.0, edgeProgress - 0.1), edgeProgress + 0.001, vProgress);
      weight = mix(0.25, 0.92, edgeProgress);
      pulseSpeed = 0.28 + uEcosystem * 0.1;
    } else {
      // Group 4: Macro ecosystem cross-links (#approach Engineer -> Final)
      float reveal = clamp(uMacroDraw * 1.25 - vOrder * 0.2, 0.0, 1.0);
      drawMask = 1.0 - smoothstep(max(0.0, reveal - 0.08), reveal + 0.001, vProgress);
      weight = mix(0.2, 0.82, max(uMacroDraw, uEcosystem));
      pulseSpeed = 0.18 + uEcosystem * 0.14;
    }

    if (drawMask < 0.01) discard;

    // Traveling light pulse along active edge
    float travel = fract(vProgress - uTime * pulseSpeed + vPhase);
    float pulseHead = pow(max(0.0001, 1.0 - abs(travel - 0.5) * 4.6), 2.8);

    // Subtle amber highlight during Identify stage
    float accentMix = clamp(vAccent * 0.88 + uIdentify * 0.22 * vAccent, 0.0, 1.0);

    vec3 darkCol = mix(
      mix(uColorBlue, uColorCyan, clamp(pulseHead * 0.85 + weight * 0.3, 0.0, 1.0)),
      uColorOrange,
      accentMix
    );
    vec3 lightCol = mix(
      mix(uColorNavy, uColorBlue, clamp(pulseHead * 0.72 + weight * 0.25, 0.0, 1.0)),
      uColorOrange,
      accentMix * 0.92
    );

    vec3 col = mix(darkCol, lightCol, uLightMode);
    if (uLightMode < 0.5) {
      col += vec3(0.55, 0.82, 1.0) * pulseHead * weight * (1.0 - accentMix * 0.45) * 0.32;
    }

    float baseAlpha = mix(0.08, 0.56, weight);
    float alpha = clamp((baseAlpha + pulseHead * (0.2 + weight * 0.44)) * drawMask, 0.0, 0.92);
    float distFade = 1.0 - smoothstep(22.0, 56.0, vDist);
    alpha *= (0.26 + 0.74 * distFade);
    if (uLightMode > 0.5) alpha *= 0.84;

    gl_FragColor = vec4(col, alpha);
  }
`;

/* ----------------------------------------------------------------------------
 * Theme Palettes
 * ---------------------------------------------------------------------------- */
const PALETTES = {
  dark: {
    bg: 0x050a14,
    fogDensity: 0.022,
    gridBase: 0x050a14,
    gridLine: 0x1e5c94,
    gridAccent: 0xff7b34,
    blue: 0x2f7dff,
    cyan: 0x50d7e8,
    orange: 0xff823a,
    navy: 0x163458,
    nodeBase: 0x3b8ce0,
    nodeCore: 0x62d9eb,
    nodeAccent: 0xff8a46,
    nodeDim: 0x182b44,
    mote: 0x7fd2f2,
    moteOpacity: 0.32,
    coreWire: 0x4fc8e4,
    blending: THREE.AdditiveBlending,
  },
  light: {
    bg: 0xf4f8fc,
    fogDensity: 0.019,
    gridBase: 0xf4f8fc,
    gridLine: 0x8ea9c6,
    gridAccent: 0xd46024,
    blue: 0x1e56b8,
    cyan: 0x0d7b99,
    orange: 0xc95218,
    navy: 0x183052,
    nodeBase: 0x224c85,
    nodeCore: 0x0e6e8d,
    nodeAccent: 0xc95218,
    nodeDim: 0x8da0b8,
    mote: 0x2d517c,
    moteOpacity: 0.22,
    coreWire: 0x186192,
    blending: THREE.NormalBlending,
  },
};

/* ----------------------------------------------------------------------------
 * Component
 * ---------------------------------------------------------------------------- */
export function BusinessGrowthNetwork({
  uplift = 2,
  automation = 40,
  workflowStep = -1,
  blueprintReady = false,
}) {
  const rootRef = useRef(null);
  const hostRef = useRef(null);
  const phaseRef = useRef(null);

  // Store interactive calculator/workflow signals in refs so changing sliders
  // NEVER tears down WebGL or causes unnecessary Three.js re-builds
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

      const rng = createRng(202631);
      const vw = window.innerWidth;
      const isMobile = vw < 768;
      const isTablet = vw >= 768 && vw < 1100;
      const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      const isReduced = () => reducedQuery.matches;
      const maxDpr = isMobile ? 1.25 : isTablet ? 1.5 : 1.75;

      let isLight = getIsLight();
      let pal = isLight ? PALETTES.light : PALETTES.dark;

      // ----------------------------------------------------------------
      // Renderer, Scene, Camera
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
      renderer.domElement.className = 'bgn-canvas';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const fog = new THREE.FogExp2(pal.bg, pal.fogDensity);
      scene.fog = fog;
      scene.background = new THREE.Color(pal.bg);

      const camera = new THREE.PerspectiveCamera(
        isMobile ? 54 : 44,
        (host.clientWidth || window.innerWidth) / Math.max(host.clientHeight || window.innerHeight, 1),
        0.5,
        120,
      );
      camera.position.set(0, 3.2, 23);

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

      // World root tilted subtly for refined architectural perspective
      const world = new THREE.Group();
      scene.add(world);

      // ----------------------------------------------------------------
      // Atmospheric Horizon Reference Grid
      // ----------------------------------------------------------------
      const gridMat = trackMat(
        new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 },
            uLightMode: { value: isLight ? 1 : 0 },
            uScanRadius: { value: 2 },
            uPulseWave: { value: 0 },
            uBaseColor: { value: new THREE.Color(pal.gridBase) },
            uLineColor: { value: new THREE.Color(pal.gridLine) },
            uAccentColor: { value: new THREE.Color(pal.gridAccent) },
            uFogColor: { value: new THREE.Color(pal.bg) },
            uFogDensity: { value: pal.fogDensity },
          },
          vertexShader: GRID_VERT,
          fragmentShader: GRID_FRAG,
        }),
      );
      const gridMesh = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(90, 90, 1, 1)), gridMat);
      gridMesh.rotation.x = -Math.PI / 2;
      gridMesh.position.y = -7.6;
      world.add(gridMesh);

      // ----------------------------------------------------------------
      // Central Intelligence Layer (understated architectural core)
      // ----------------------------------------------------------------
      const coreGroup = new THREE.Group();
      coreGroup.position.set(0, 0.2, 0);
      world.add(coreGroup);

      const coreWireMat = trackMat(
        new THREE.LineBasicMaterial({
          color: pal.coreWire,
          transparent: true,
          opacity: 0.42,
          blending: pal.blending,
          depthWrite: false,
        }),
      );
      const coreAccentMat = trackMat(
        new THREE.LineBasicMaterial({
          color: pal.orange,
          transparent: true,
          opacity: 0.36,
          blending: pal.blending,
          depthWrite: false,
        }),
      );

      const coreInner = new THREE.LineSegments(
        trackGeo(new THREE.EdgesGeometry(trackGeo(new THREE.IcosahedronGeometry(1.55, 0)))),
        coreWireMat,
      );
      coreGroup.add(coreInner);

      const makeRingLine = (radius, segs, mat, rx, ry) => {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
          const a = (i / segs) * Math.PI * 2;
          pts.push(Math.cos(a) * radius, Math.sin(a) * radius, 0);
        }
        const g = trackGeo(new THREE.BufferGeometry());
        g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
        const l = new THREE.Line(g, mat);
        l.rotation.set(rx, ry, 0);
        return l;
      };

      const coreRingA = makeRingLine(2.65, 72, coreWireMat, Math.PI * 0.38, 0.22);
      const coreRingB = makeRingLine(3.45, 84, coreAccentMat, -Math.PI * 0.32, -0.28);
      coreGroup.add(coreRingA, coreRingB);

      // ----------------------------------------------------------------
      // Network Topology: 4 Operational Clusters + Constructed Workflow Spur
      // ----------------------------------------------------------------
      const nodes = []; // { pos, size, group, accent, order, cluster, phase }
      const edges = []; // { a, b, group, accent, order, phase }

      // Node 0 = Central Intelligence Hub anchor
      nodes.push({
        pos: new THREE.Vector3(0, 0.2, 0),
        size: 0.42,
        group: 0,
        accent: 1,
        order: 0,
        cluster: -1,
        phase: 0,
      });

      const clusterCenters = [
        new THREE.Vector3(-8.2, 3.2, -1.8), // 0: Leads / Demand
        new THREE.Vector3(8.4, 2.8, -2.6), // 1: Operations
        new THREE.Vector3(-7.4, -3.4, -1.0), // 2: Data / Systems
        new THREE.Vector3(7.8, -3.0, -2.2), // 3: Growth / Revenue
      ];

      const clusterHubIndices = [];
      const satellitesPerCluster = isMobile ? 3 : isTablet ? 4 : 6;

      clusterCenters.forEach((center, ci) => {
        const hubIdx = nodes.length;
        clusterHubIndices.push(hubIdx);
        nodes.push({
          pos: center.clone(),
          size: 0.32,
          group: 1,
          accent: ci === 0 || ci === 3 ? 1 : 0,
          order: 0.15 + ci * 0.16,
          cluster: ci,
          phase: rng() * Math.PI * 2,
        });

        // Core formation spoke (Group 0)
        edges.push({
          a: 0,
          b: hubIdx,
          group: 0,
          accent: ci === 3 ? 1 : 0,
          order: ci * 0.22,
          phase: rng(),
        });

        // Satellites orbiting each operational cluster
        const satIndices = [];
        for (let s = 0; s < satellitesPerCluster; s++) {
          const angle = (s / satellitesPerCluster) * Math.PI * 2 + ci * 0.55;
          const r = 2.6 + rng() * 2.1;
          const pos = new THREE.Vector3(
            center.x + Math.cos(angle) * r,
            center.y + Math.sin(angle) * r * 0.72,
            center.z + (rng() - 0.5) * 4.4,
          );
          const idx = nodes.length;
          satIndices.push(idx);
          nodes.push({
            pos,
            size: 0.12 + rng() * 0.1,
            group: 1,
            accent: rng() > 0.78 ? 1 : 0,
            order: 0.22 + (s / satellitesPerCluster) * 0.55,
            cluster: ci,
            phase: rng() * Math.PI * 2,
          });
          // Intra-cluster edge (Group 1)
          edges.push({
            a: hubIdx,
            b: idx,
            group: 1,
            accent: s % 4 === 0 ? 1 : 0,
            order: s / satellitesPerCluster,
            phase: rng(),
          });
        }

        // Neighbor satellite ring links inside cluster
        for (let s = 0; s < satIndices.length; s++) {
          const next = satIndices[(s + 1) % satIndices.length];
          if (rng() > 0.25) {
            edges.push({
              a: satIndices[s],
              b: next,
              group: 1,
              accent: 0,
              order: 0.4 + s * 0.08,
              phase: rng(),
            });
          }
        }
      });

      // Group 2: Workflow Comparison Bridges (disconnected silos <-> connected AI)
      const bridgePairs = [
        [clusterHubIndices[0], clusterHubIndices[1]],
        [clusterHubIndices[0], clusterHubIndices[2]],
        [clusterHubIndices[1], clusterHubIndices[3]],
        [clusterHubIndices[2], clusterHubIndices[3]],
      ];
      bridgePairs.forEach(([a, b], i) => {
        edges.push({
          a,
          b,
          group: 2,
          accent: i === 0 || i === 3 ? 1 : 0,
          order: i * 0.2,
          phase: rng(),
        });
      });
      // Additional satellite-to-satellite cross-silo bridges
      if (!isMobile) {
        const c0 = nodes.map((n, i) => (n.cluster === 0 ? i : -1)).filter((i) => i > 0);
        const c1 = nodes.map((n, i) => (n.cluster === 1 ? i : -1)).filter((i) => i > 0);
        const c2 = nodes.map((n, i) => (n.cluster === 2 ? i : -1)).filter((i) => i > 0);
        const c3 = nodes.map((n, i) => (n.cluster === 3 ? i : -1)).filter((i) => i > 0);
        if (c0[1] && c1[2]) edges.push({ a: c0[1], b: c1[2], group: 2, accent: 0, order: 0.35, phase: rng() });
        if (c2[2] && c3[1]) edges.push({ a: c2[2], b: c3[1], group: 2, accent: 0, order: 0.55, phase: rng() });
        if (c0[3] && c3[2]) edges.push({ a: c0[3], b: c3[2], group: 2, accent: 1, order: 0.72, phase: rng() });
        if (c1[3] && c2[1]) edges.push({ a: c1[3], b: c2[1], group: 2, accent: 0, order: 0.85, phase: rng() });
      }

      // Group 3: Constructed Workflow Spur (#builder — sequential 6-node path)
      const spurIndices = [];
      const spurCoords = [
        [-11.2, -1.6, 2.5],
        [-7.2, -0.4, 3.2],
        [-3.2, 1.3, 3.4],
        [0.0, 0.2, 0.0], // links cleanly through the Central Intelligence Layer
        [4.2, -0.6, 3.0],
        [8.6, 0.6, 2.8],
        [11.8, 1.8, 1.8],
      ];
      spurCoords.forEach(([x, y, z], i) => {
        if (i === 3) {
          spurIndices.push(0); // reuse central hub!
          return;
        }
        const idx = nodes.length;
        spurIndices.push(idx);
        nodes.push({
          pos: new THREE.Vector3(x, y, z),
          size: i === 0 || i === 6 ? 0.24 : 0.19,
          group: 3,
          accent: 1,
          order: i / (spurCoords.length - 1),
          cluster: -2,
          phase: i * 0.65,
        });
      });
      for (let i = 0; i < spurIndices.length - 1; i++) {
        edges.push({
          a: spurIndices[i],
          b: spurIndices[i + 1],
          group: 3,
          accent: 1,
          order: i,
          phase: i * 0.14,
        });
      }

      // Group 4: Macro Ecosystem Cross-Links (#approach Engineer -> Final CTA)
      edges.push({ a: clusterHubIndices[0], b: clusterHubIndices[3], group: 4, accent: 0, order: 0.1, phase: rng() });
      edges.push({ a: clusterHubIndices[1], b: clusterHubIndices[2], group: 4, accent: 0, order: 0.35, phase: rng() });
      // Connect spur ends back to operational clusters
      edges.push({ a: spurIndices[0], b: clusterHubIndices[2], group: 4, accent: 1, order: 0.5, phase: rng() });
      edges.push({ a: spurIndices[spurIndices.length - 1], b: clusterHubIndices[1], group: 4, accent: 1, order: 0.72, phase: rng() });

      // ----------------------------------------------------------------
      // Instanced Nodes + Crisp Halo Rings
      // ----------------------------------------------------------------
      const nodeGeo = trackGeo(new THREE.SphereGeometry(1, isMobile ? 10 : 14, isMobile ? 8 : 12));
      const nodeMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
      const nodeMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, nodes.length);
      world.add(nodeMesh);

      const haloGeo = trackGeo(new THREE.RingGeometry(1.38, 1.56, isMobile ? 18 : 28));
      const haloMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: isLight ? 0.42 : 0.48,
          side: THREE.DoubleSide,
          depthWrite: false,
          blending: pal.blending,
        }),
      );
      const haloMesh = new THREE.InstancedMesh(haloGeo, haloMat, nodes.length);
      world.add(haloMesh);

      // ----------------------------------------------------------------
      // Edge LineSegments with Custom Progressive GLSL Shader
      // ----------------------------------------------------------------
      const segPos = [];
      const segProgress = [];
      const segGroup = [];
      const segPhase = [];
      const segAccent = [];
      const segOrder = [];

      // Subdivide edges so dashed/progressive draws are super smooth
      const SUBDIV = 6;
      edges.forEach((e) => {
        const pA = nodes[e.a].pos;
        const pB = nodes[e.b].pos;
        for (let s = 0; s < SUBDIV; s++) {
          const t0 = s / SUBDIV;
          const t1 = (s + 1) / SUBDIV;
          segPos.push(
            THREE.MathUtils.lerp(pA.x, pB.x, t0),
            THREE.MathUtils.lerp(pA.y, pB.y, t0),
            THREE.MathUtils.lerp(pA.z, pB.z, t0),
            THREE.MathUtils.lerp(pA.x, pB.x, t1),
            THREE.MathUtils.lerp(pA.y, pB.y, t1),
            THREE.MathUtils.lerp(pA.z, pB.z, t1),
          );
          segProgress.push(t0, t1);
          segGroup.push(e.group, e.group);
          segPhase.push(e.phase, e.phase);
          segAccent.push(e.accent, e.accent);
          segOrder.push(e.order, e.order);
        }
      });

      const edgeGeo = trackGeo(new THREE.BufferGeometry());
      edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(segPos, 3));
      edgeGeo.setAttribute('aProgress', new THREE.Float32BufferAttribute(segProgress, 1));
      edgeGeo.setAttribute('aGroup', new THREE.Float32BufferAttribute(segGroup, 1));
      edgeGeo.setAttribute('aPhase', new THREE.Float32BufferAttribute(segPhase, 1));
      edgeGeo.setAttribute('aAccent', new THREE.Float32BufferAttribute(segAccent, 1));
      edgeGeo.setAttribute('aOrder', new THREE.Float32BufferAttribute(segOrder, 1));

      const edgeMat = trackMat(
        new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 },
            uLightMode: { value: isLight ? 1 : 0 },
            uFormation: { value: 0.55 },
            uActivity: { value: 0.2 },
            uBridgeConnect: { value: 0.15 },
            uBuilderDraw: { value: 0 },
            uMacroDraw: { value: 0 },
            uEcosystem: { value: 0 },
            uIdentify: { value: 0 },
            uColorBlue: { value: new THREE.Color(pal.blue) },
            uColorCyan: { value: new THREE.Color(pal.cyan) },
            uColorOrange: { value: new THREE.Color(pal.orange) },
            uColorNavy: { value: new THREE.Color(pal.navy) },
          },
          vertexShader: EDGE_VERT,
          fragmentShader: EDGE_FRAG,
          transparent: true,
          depthWrite: false,
          blending: pal.blending,
        }),
      );
      const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
      world.add(edgeLines);

      // ----------------------------------------------------------------
      // Moving Data Packets (Instanced elongated optical slugs)
      // ----------------------------------------------------------------
      const packetCount = isMobile ? 42 : isTablet ? 72 : 110;
      const packetGeo = trackGeo(new THREE.BoxGeometry(0.08, 0.08, 0.62));
      const packetMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
      const packetMesh = new THREE.InstancedMesh(packetGeo, packetMat, packetCount);
      const packets = Array.from({ length: packetCount }, (_, i) => {
        const edgeIdx = i % edges.length;
        const e = edges[edgeIdx];
        return {
          edgeIdx,
          group: e.group,
          accent: e.accent,
          t: rng(),
          dir: rng() > 0.35 ? 1 : -1,
          speed: 0.1 + rng() * 0.14,
        };
      });
      world.add(packetMesh);

      // Restrained ambient atmospheric dust motes
      const moteCount = isMobile ? 18 : isTablet ? 32 : 54;
      const motePos = new Float32Array(moteCount * 3);
      for (let i = 0; i < moteCount; i++) {
        motePos[i * 3] = (rng() - 0.5) * 34;
        motePos[i * 3 + 1] = (rng() - 0.5) * 16;
        motePos[i * 3 + 2] = (rng() - 0.5) * 20;
      }
      const moteGeo = trackGeo(new THREE.BufferGeometry());
      moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
      const moteMat = trackMat(
        new THREE.PointsMaterial({
          color: pal.mote,
          size: isMobile ? 0.15 : 0.12,
          transparent: true,
          opacity: pal.moteOpacity,
          depthWrite: false,
          blending: pal.blending,
        }),
      );
      const motes = new THREE.Points(moteGeo, moteMat);
      world.add(motes);

      // ----------------------------------------------------------------
      // Scroll State driven by GSAP ScrollTrigger over real DOM sections
      // ----------------------------------------------------------------
      const scrollState = {
        formation: 0.55,
        activity: 0.12,
        workflowProgress: 0.0,
        builderProgress: 0.0,
        approachProgress: 0.0,
        ecosystem: 0.0,
        stageIndex: 0,
      };

      const triggers = [];
      const addRange = (selector, onUpdate) => {
        const el = document.querySelector(selector);
        if (!el) return;
        triggers.push(
          ScrollTrigger.create({
            trigger: el,
            start: 'top 82%',
            end: 'bottom 25%',
            onUpdate: (self) => onUpdate(self.progress),
            onLeave: () => onUpdate(1),
            onLeaveBack: () => onUpdate(0),
          }),
        );
      };

      addRange('.gl-hero', (p) => {
        scrollState.formation = Math.min(1, 0.5 + p * 0.5);
        if (p < 0.85) scrollState.stageIndex = 0;
      });
      addRange('#impact', (p) => {
        scrollState.activity = p;
        if (p > 0.08 && p < 0.96) scrollState.stageIndex = 1;
      });
      addRange('#workflow', (p) => {
        scrollState.workflowProgress = p;
        if (p > 0.06 && p < 0.96) scrollState.stageIndex = 2;
      });
      addRange('#builder', (p) => {
        scrollState.builderProgress = p;
        if (p > 0.06 && p < 0.96) scrollState.stageIndex = 3;
      });
      addRange('.gl-approach', (p) => {
        scrollState.approachProgress = p;
        if (p > 0.06 && p < 0.96) scrollState.stageIndex = 4;
      });
      addRange('.gl-final', (p) => {
        scrollState.ecosystem = p;
        if (p > 0.06) scrollState.stageIndex = 5;
      });

      // Fallback continuous scroll progress read (keeps transitions silky during fast scroll)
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
      // Theme Observer (reuses existing data-theme on :root)
      // ----------------------------------------------------------------
      const applyTheme = () => {
        isLight = getIsLight();
        pal = isLight ? PALETTES.light : PALETTES.dark;
        fog.color.setHex(pal.bg);
        fog.density = pal.fogDensity;
        scene.background.setHex(pal.bg);
        renderer.setClearColor(pal.bg, 1);

        gridMat.uniforms.uLightMode.value = isLight ? 1 : 0;
        gridMat.uniforms.uBaseColor.value.setHex(pal.gridBase);
        gridMat.uniforms.uLineColor.value.setHex(pal.gridLine);
        gridMat.uniforms.uAccentColor.value.setHex(pal.gridAccent);
        gridMat.uniforms.uFogColor.value.setHex(pal.bg);
        gridMat.uniforms.uFogDensity.value = pal.fogDensity;

        edgeMat.uniforms.uLightMode.value = isLight ? 1 : 0;
        edgeMat.uniforms.uColorBlue.value.setHex(pal.blue);
        edgeMat.uniforms.uColorCyan.value.setHex(pal.cyan);
        edgeMat.uniforms.uColorOrange.value.setHex(pal.orange);
        edgeMat.uniforms.uColorNavy.value.setHex(pal.navy);
        edgeMat.blending = pal.blending;
        edgeMat.needsUpdate = true;

        coreWireMat.color.setHex(pal.coreWire);
        coreWireMat.blending = pal.blending;
        coreWireMat.needsUpdate = true;
        coreAccentMat.color.setHex(pal.orange);
        coreAccentMat.blending = pal.blending;
        coreAccentMat.needsUpdate = true;

        haloMat.opacity = isLight ? 0.42 : 0.48;
        haloMat.blending = pal.blending;
        haloMat.needsUpdate = true;

        moteMat.color.setHex(pal.mote);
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

      // Pointer Parallax (desktop only)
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

      // Resize Handling
      const onResize = () => {
        if (disposed) return;
        const w = host.clientWidth || window.innerWidth;
        const h = Math.max(host.clientHeight || window.innerHeight, 1);
        const nowMob = w < 768;
        camera.fov = nowMob ? 54 : 44;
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

      // Pause loop when tab is hidden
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
      // Imperative Frame Renderer (zero allocations inside loop)
      // ----------------------------------------------------------------
      const dummy = new THREE.Object3D();
      const tmpA = new THREE.Vector3();
      const tmpB = new THREE.Vector3();
      const tmpPos = new THREE.Vector3();
      const tmpDir = new THREE.Vector3();
      const zAxis = new THREE.Vector3(0, 0, 1);
      const quat = new THREE.Quaternion();
      const cBlue = new THREE.Color();
      const cCyan = new THREE.Color();
      const cOrange = new THREE.Color();
      const cDim = new THREE.Color();
      const cOut = new THREE.Color();

      let sFormation = 0.52;
      let sActivity = 0.12;
      let sBridge = 0.1;
      let sBuilder = 0.0;
      let sMacro = 0.0;
      let sEcosystem = 0.0;
      let sIdentify = 0.0;
      let elapsed = 0;
      let lastTime = performance.now();
      let lastPhaseLabel = '';

      function renderFrame(dt, snap = false) {
        const damp = snap ? 1 : 1 - Math.exp(-dt * 3.8);
        const fast = snap ? 1 : 1 - Math.exp(-dt * 6.0);

        const sig = signalsRef.current;
        const calcEnergy = Math.max(0, Math.min(1, sig.automation / 90 * 0.65 + sig.uplift / 10 * 0.35));
        const wfSimBoost = sig.workflowStep >= 0 ? (sig.workflowStep + 1) / 5 : 0;

        // Smooth narrative state targets
        const tFormation = isReduced() ? 1 : Math.min(1, Math.max(scrollState.formation, globalScroll * 3.5 + 0.42));
        const tActivity = Math.min(1, scrollState.activity * 0.72 + calcEnergy * 0.38);
        const tBridge = Math.min(1, Math.max(
          wfSimBoost,
          scrollState.workflowProgress * 1.15 - 0.1,
          globalScroll > 0.56 ? 0.92 : 0,
        ));
        const tBuilder = Math.min(1, Math.max(
          sig.blueprintReady ? 1 : 0,
          scrollState.builderProgress * 1.15,
          globalScroll > 0.72 ? 1 : 0,
        ));
        const tIdentify = scrollState.approachProgress > 0.02 && scrollState.approachProgress < 0.45 ? 1 : 0;
        const tMacro = Math.min(1, Math.max(
          (scrollState.approachProgress - 0.25) * 1.5,
          scrollState.ecosystem,
        ));
        const tEcosystem = Math.max(scrollState.ecosystem, globalScroll > 0.88 ? (globalScroll - 0.88) / 0.12 : 0);

        sFormation += (tFormation - sFormation) * damp;
        sActivity += (tActivity - sActivity) * damp;
        sBridge += (tBridge - sBridge) * damp;
        sBuilder += (tBuilder - sBuilder) * damp;
        sIdentify += (tIdentify - sIdentify) * damp;
        sMacro += (tMacro - sMacro) * damp;
        sEcosystem += (tEcosystem - sEcosystem) * damp;

        spx += (px - spx) * fast;
        spy += (py - spy) * fast;

        // Subtle continuous camera evolution through the business ecosystem
        const targetYaw = -0.14 + globalScroll * 0.42 + spx * 0.08 + (snap ? 0 : Math.sin(elapsed * 0.14) * 0.03);
        const targetPitch = 0.12 - globalScroll * 0.06 - spy * 0.05;
        world.rotation.y += (targetYaw - world.rotation.y) * damp;
        world.rotation.x += (targetPitch - world.rotation.x) * damp;

        const targetCamZ = 23.0 - globalScroll * 2.2 - sEcosystem * 1.2 + sBuilder * 1.5;
        const targetCamY = 3.2 - globalScroll * 1.4 + sEcosystem * 1.6;
        camera.position.z += (targetCamZ - camera.position.z) * damp;
        camera.position.y += (targetCamY - camera.position.y) * damp;
        camera.lookAt(0, 0, 0);

        // Central intelligence core gentle rotation
        const coreRate = 0.14 + sActivity * 0.1 + sEcosystem * 0.08;
        coreInner.rotation.y = elapsed * coreRate;
        coreInner.rotation.x = elapsed * (coreRate * 0.65);
        coreRingA.rotation.z = elapsed * 0.12;
        coreRingB.rotation.z = -elapsed * 0.09;
        const coreScale = 0.85 + sFormation * 0.15 + Math.sin(elapsed * 1.1) * (0.02 + sEcosystem * 0.025);
        coreGroup.scale.setScalar(coreScale);

        // Update horizon grid uniforms
        gridMat.uniforms.uTime.value = elapsed;
        gridMat.uniforms.uScanRadius.value = sIdentify > 0.15 ? 4.0 + ((elapsed * 4.5) % 16.0) : -20.0;
        gridMat.uniforms.uPulseWave.value = sEcosystem > 0.25 ? (elapsed * 5.2) % 24.0 : -20.0;

        // Update edge shader uniforms
        edgeMat.uniforms.uTime.value = elapsed;
        edgeMat.uniforms.uFormation.value = sFormation;
        edgeMat.uniforms.uActivity.value = sActivity;
        edgeMat.uniforms.uBridgeConnect.value = sBridge;
        edgeMat.uniforms.uBuilderDraw.value = sBuilder;
        edgeMat.uniforms.uMacroDraw.value = sMacro;
        edgeMat.uniforms.uEcosystem.value = sEcosystem;
        edgeMat.uniforms.uIdentify.value = sIdentify;

        // Colors
        cBlue.setHex(pal.nodeBase);
        cCyan.setHex(pal.nodeCore);
        cOrange.setHex(pal.nodeAccent);
        cDim.setHex(pal.nodeDim);

        // Update instanced nodes & billboard halo rings
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          let vis = 1;
          if (n.group === 1) {
            vis = Math.max(0, Math.min(1, sFormation * 1.4 - n.order * 0.45));
          } else if (n.group === 3) {
            vis = Math.max(0, Math.min(1, sBuilder * 1.35 - n.order * 0.55));
          }
          const pulse = snap ? 1 : 0.92 + 0.12 * Math.sin(elapsed * (1.2 + sActivity * 0.9) + n.phase);
          const scale = Math.max(0.001, n.size * vis * pulse);

          dummy.position.copy(n.pos);
          dummy.quaternion.identity();
          dummy.scale.setScalar(scale);
          dummy.updateMatrix();
          nodeMesh.setMatrixAt(i, dummy.matrix);

          // Halo faces camera cleanly
          dummy.quaternion.copy(camera.quaternion);
          dummy.scale.setScalar(scale * (1.0 + sEcosystem * 0.18 + (n.group === 0 ? 0.3 : 0)));
          dummy.updateMatrix();
          haloMesh.setMatrixAt(i, dummy.matrix);

          const activeGlow = Math.min(1, vis * (0.42 + sActivity * 0.38 + sEcosystem * 0.4));
          if (n.accent || (sIdentify > 0.3 && i % 3 === 0)) {
            cOut.copy(cDim).lerp(cOrange, activeGlow);
          } else {
            cOut.copy(cDim).lerp(n.group === 0 || n.group === 3 ? cCyan : cBlue, activeGlow);
          }
          nodeMesh.setColorAt(i, cOut);
          haloMesh.setColorAt(i, cOut);
        }
        nodeMesh.instanceMatrix.needsUpdate = true;
        haloMesh.instanceMatrix.needsUpdate = true;
        if (nodeMesh.instanceColor) nodeMesh.instanceColor.needsUpdate = true;
        if (haloMesh.instanceColor) haloMesh.instanceColor.needsUpdate = true;

        // Update moving optical data slugs along network edges
        for (let i = 0; i < packetCount; i++) {
          const pkt = packets[i];
          const e = edges[pkt.edgeIdx];
          let active = 0.35 + sActivity * 0.5 + sEcosystem * 0.4;
          let speedMult = 0.6 + sActivity * 0.9;

          if (e.group === 0) {
            active = sFormation;
          } else if (e.group === 2) {
            active = Math.max(0.08, sBridge);
            speedMult = 0.25 + sBridge * 1.15;
          } else if (e.group === 3) {
            active = sBuilder;
            speedMult = 0.85 + sEcosystem * 0.3;
          } else if (e.group === 4) {
            active = sMacro;
          }

          if (!snap) {
            pkt.t = (pkt.t + pkt.dir * pkt.speed * speedMult * dt + 1) % 1;
          }

          tmpA.copy(nodes[e.a].pos);
          tmpB.copy(nodes[e.b].pos);
          tmpPos.lerpVectors(tmpA, tmpB, pkt.t);
          tmpDir.subVectors(tmpB, tmpA);
          if (tmpDir.lengthSq() > 0.0001) {
            tmpDir.normalize();
            quat.setFromUnitVectors(zAxis, tmpDir);
          } else {
            quat.identity();
          }

          const s = active < 0.08 ? 0.001 : (0.65 + active * 0.55);
          dummy.position.copy(tmpPos);
          dummy.quaternion.copy(quat);
          dummy.scale.set(s, s, s * (0.9 + sBridge * 0.35));
          dummy.updateMatrix();
          packetMesh.setMatrixAt(i, dummy.matrix);

          if (pkt.accent) {
            cOut.copy(cDim).lerp(cOrange, Math.min(1, active));
          } else {
            cOut.copy(cDim).lerp(cCyan, Math.min(1, active));
          }
          packetMesh.setColorAt(i, cOut);
        }
        packetMesh.instanceMatrix.needsUpdate = true;
        if (packetMesh.instanceColor) packetMesh.instanceColor.needsUpdate = true;

        // Gentle atmospheric drift
        motes.rotation.y = elapsed * 0.015;

        // Update minimal corner stage label directly (no React re-render)
        const nextLabel = STAGE_LABELS[scrollState.stageIndex] || STAGE_LABELS[0];
        if (phaseRef.current && nextLabel !== lastPhaseLabel) {
          lastPhaseLabel = nextLabel;
          phaseRef.current.textContent = nextLabel;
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
    <div className="bgn-root" ref={rootRef} aria-hidden="true">
      <div className="bgn-fallback" />
      <div className="bgn-canvas-host" ref={hostRef} />
      <div className="bgn-scrim" />
      <div className="bgn-status">
        <span className="bgn-status-dot" />
        <span>BUSINESS NETWORK</span>
        <span className="bgn-status-sep">|</span>
        <span className="bgn-status-phase" ref={phaseRef}>
          {STAGE_LABELS[0]}
        </span>
      </div>
    </div>
  );
}

export default BusinessGrowthNetwork;
