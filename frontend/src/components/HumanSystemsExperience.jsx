import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HumanSystemsExperience.css';

/* ============================================================================
 * ZELO — HUMAN SYSTEMS (/about)
 * Persistent, scroll-responsive 3D digital identity environment.
 *
 * Distinct visual language (different from /services PCB & /demo graph):
 *   A. Abstract Architectural Forms — Sculptural cantilevered slabs & frames
 *   B. Procedural Topographic Surfaces — Fine contour planes with subtle scan
 *   C. Technical Geometry — Precision architectural grid & coordinate ticks
 *   D. Light & Shadow — Editorial cyan/blue highlights, deep navy & orange
 *   E. Human Identity Transition — Calms & frames portraits in #team
 *
 * Six persistent scroll-linked states via GSAP ScrollTrigger:
 *   1. .ab-hero       — The Identity
 *   2. #why-we-exist  — From Complexity to Clarity
 *   3. #principles    — Engineering Philosophy (6 activation beacons)
 *   4. #process       — Progressive Construction (stepped geometric layers)
 *   5. #team          — Human Identity (calm framing behind portraits)
 *   6. #founder       — Founder & Closing CTA (deliberate settled composition)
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
 * GLSL — Procedural Topographic Surface with Subtle Scanning Contours
 * ---------------------------------------------------------------------------- */
const TOPO_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uClarity;
  uniform float uTeamCalm;

  varying vec2 vUv;
  varying float vElev;
  varying float vDist;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Evolves from complex terrain in Hero/WhyWeExist to ordered, calm contours
    float complexity = mix(1.0, 0.34, clamp(uClarity * 0.65 + uTeamCalm * 0.35, 0.0, 1.0));
    float speed = mix(0.24, 0.08, uTeamCalm);

    float h1 = sin(pos.x * 0.14 + uTime * speed) * cos(pos.z * 0.13 - uTime * speed * 0.8);
    float h2 = sin((pos.x * 0.27 - pos.z * 0.22) + uTime * speed * 1.1) * 0.55 * complexity;
    float h3 = cos(length(pos.xz) * 0.18 - uTime * speed * 0.6) * 0.4 * complexity;

    float elev = (h1 * 1.45 + h2 + h3) * mix(1.0, 0.55, uTeamCalm);
    pos.y += elev;
    vElev = elev;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const TOPO_FRAG = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uLightMode;
  uniform float uClarity;
  uniform float uTeamCalm;
  uniform vec3 uColorBlue;
  uniform vec3 uColorCyan;
  uniform vec3 uColorOrange;
  uniform vec3 uColorNavy;

  varying vec2 vUv;
  varying float vElev;
  varying float vDist;

  void main() {
    // Crisp topographic contour lines
    float freq = mix(2.6, 3.4, uClarity);
    float contour = abs(fract(vElev * freq) - 0.5);
    float line = 1.0 - smoothstep(0.0, 0.045, contour);

    // Subtle editorial scanning wave sweeping across the surface
    float scanPos = fract(uTime * 0.055);
    float scan = exp(-abs(vUv.y - scanPos) * 18.0) * (1.0 - uTeamCalm * 0.65);

    // Radial falloff so edges blend seamlessly into fog
    float radial = smoothstep(0.52, 0.12, length(vUv - 0.5));

    vec3 darkCol = mix(uColorBlue, uColorCyan, clamp(vElev * 0.35 + 0.5, 0.0, 1.0));
    darkCol = mix(darkCol, uColorOrange, scan * 0.32);

    vec3 lightCol = mix(uColorNavy, uColorBlue, clamp(vElev * 0.35 + 0.5, 0.0, 1.0));
    lightCol = mix(lightCol, uColorOrange, scan * 0.28);

    vec3 col = mix(darkCol, lightCol, uLightMode);

    float calmAlpha = mix(1.0, 0.58, uTeamCalm);
    float alpha = (0.015 + line * 0.095 + scan * 0.065) * radial * calmAlpha;
    float distFade = 1.0 - smoothstep(28.0, 84.0, vDist);
    alpha *= (0.25 + 0.75 * distFade);
    if (uLightMode > 0.5) alpha *= 0.85;

    gl_FragColor = vec4(col, alpha);
  }
`;

/* ----------------------------------------------------------------------------
 * GLSL — Precision Technical Grid & Coordinate Markers
 * ---------------------------------------------------------------------------- */
const GRID_VERT = /* glsl */ `
  attribute float aOrder;
  uniform float uClarity;
  varying float vOrder;
  varying float vDist;

  void main() {
    vOrder = aOrder;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const GRID_FRAG = /* glsl */ `
  precision highp float;

  uniform float uLightMode;
  uniform float uClarity;
  uniform float uTeamCalm;
  uniform vec3 uColorCyan;
  uniform vec3 uColorNavy;

  varying float vOrder;
  varying float vDist;

  void main() {
    float reveal = smoothstep(0.0, 0.85, 0.35 + uClarity * 0.75 - vOrder * 0.25);
    float calm = mix(1.0, 0.55, uTeamCalm);
    vec3 col = mix(uColorCyan, uColorNavy, uLightMode);
    float distFade = 1.0 - smoothstep(24.0, 76.0, vDist);
    float alpha = 0.095 * reveal * calm * (0.2 + 0.8 * distFade);
    if (uLightMode > 0.5) alpha *= 0.8;
    gl_FragColor = vec4(col, alpha);
  }
`;

const PALETTES = {
  dark: {
    bg: 0x050811,
    fogDensity: 0.016,
    slab: 0x101828,
    slabTrim: 0x3b5375,
    glass: 0x2f6096,
    glassOpacity: 0.16,
    blue: 0x2f5bff,
    cyan: 0x4fd6ec,
    orange: 0xff7b38,
    navy: 0x152b4c,
    dim: 0x182842,
    hemiSky: 0x8bb6ed,
    hemiGround: 0x070e1b,
    hemiInt: 0.9,
    keyColor: 0xdbeaff,
    keyInt: 1.55,
    rimColor: 0x3c94ee,
    rimInt: 0.9,
    ptBlue: 0x46b0ff,
    ptOrange: 0xff7c38,
    ptInt: 18,
    blending: THREE.AdditiveBlending,
    exposure: 1.02,
  },
  light: {
    bg: 0xf6f5f1,
    fogDensity: 0.013,
    slab: 0xdbe2ec,
    slabTrim: 0x7b90ab,
    glass: 0x5280b2,
    glassOpacity: 0.18,
    blue: 0x1e44cc,
    cyan: 0x0b7b99,
    orange: 0xb53400,
    navy: 0x162c4d,
    dim: 0x768ca8,
    hemiSky: 0xffffff,
    hemiGround: 0xc8d2e0,
    hemiInt: 1.35,
    keyColor: 0xfff8ee,
    keyInt: 1.35,
    rimColor: 0x8fb8ea,
    rimInt: 0.65,
    ptBlue: 0x3b80de,
    ptOrange: 0xd96026,
    ptInt: 8,
    blending: THREE.NormalBlending,
    exposure: 0.98,
  },
};

export function HumanSystemsExperience() {
  const rootRef = useRef(null);
  const hostRef = useRef(null);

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

      const rng = createRng(44192027);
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
      renderer.domElement.className = 'hs-canvas';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const fog = new THREE.FogExp2(pal.bg, pal.fogDensity);
      scene.fog = fog;
      scene.background = new THREE.Color(pal.bg);

      const camera = new THREE.PerspectiveCamera(
        isMobile ? 54 : 40,
        (host.clientWidth || window.innerWidth) / Math.max(host.clientHeight || window.innerHeight, 1),
        0.5,
        150,
      );
      camera.position.set(11, 8.5, 28);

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

      // Editorial Lighting Rig
      const hemi = new THREE.HemisphereLight(pal.hemiSky, pal.hemiGround, pal.hemiInt);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(pal.keyColor, pal.keyInt);
      keyLight.position.set(20, 32, 18);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(pal.rimColor, pal.rimInt);
      rimLight.position.set(-24, 14, -22);
      scene.add(rimLight);

      const ptBlue = new THREE.PointLight(pal.ptBlue, pal.ptInt, 50, 1.45);
      ptBlue.position.set(-8, 4, -8);
      scene.add(ptBlue);

      const ptOrange = new THREE.PointLight(pal.ptOrange, pal.ptInt * 0.65, 38, 1.5);
      ptOrange.position.set(9, 2, -14);
      scene.add(ptOrange);

      // ----------------------------------------------------------------
      // Layer B — Procedural Topographic Surfaces
      // ----------------------------------------------------------------
      const topoGeo = trackGeo(new THREE.PlaneGeometry(76, 68, isMobile ? 32 : 64, isMobile ? 28 : 56));
      topoGeo.rotateX(-Math.PI * 0.48);

      const topoMat = trackMat(
        new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 },
            uLightMode: { value: isLight ? 1 : 0 },
            uClarity: { value: 0 },
            uTeamCalm: { value: 0 },
            uColorBlue: { value: new THREE.Color(pal.blue) },
            uColorCyan: { value: new THREE.Color(pal.cyan) },
            uColorOrange: { value: new THREE.Color(pal.orange) },
            uColorNavy: { value: new THREE.Color(pal.navy) },
          },
          vertexShader: TOPO_VERT,
          fragmentShader: TOPO_FRAG,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: pal.blending,
        }),
      );

      const lowerTopo = new THREE.Mesh(topoGeo, topoMat);
      lowerTopo.position.set(0, -6.4, -14);
      scene.add(lowerTopo);

      const upperTopo = new THREE.Mesh(topoGeo, topoMat);
      upperTopo.position.set(0, 7.8, -26);
      upperTopo.rotation.z = 0.06;
      scene.add(upperTopo);

      // ----------------------------------------------------------------
      // Layer C — Precision Technical Grid & Coordinate Ticks
      // ----------------------------------------------------------------
      const gridPos = [];
      const gridOrder = [];
      const span = 34;
      const step = isMobile ? 6.8 : 4.25;
      for (let x = -span; x <= span; x += step) {
        const ord = Math.abs(x) / span;
        gridPos.push(x, -6.8, 8, x, -6.8, -36);
        gridOrder.push(ord, ord);
      }
      for (let z = -36; z <= 8; z += step) {
        const ord = (z + 36) / 44;
        gridPos.push(-span, -6.8, z, span, -6.8, z);
        gridOrder.push(ord, ord);
      }

      const gridGeo = trackGeo(new THREE.BufferGeometry());
      gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPos, 3));
      gridGeo.setAttribute('aOrder', new THREE.Float32BufferAttribute(gridOrder, 1));
      const gridMat = trackMat(
        new THREE.ShaderMaterial({
          uniforms: {
            uLightMode: topoMat.uniforms.uLightMode,
            uClarity: topoMat.uniforms.uClarity,
            uTeamCalm: topoMat.uniforms.uTeamCalm,
            uColorCyan: topoMat.uniforms.uColorCyan,
            uColorNavy: topoMat.uniforms.uColorNavy,
          },
          vertexShader: GRID_VERT,
          fragmentShader: GRID_FRAG,
          transparent: true,
          depthWrite: false,
          blending: pal.blending,
        }),
      );
      const gridLines = new THREE.LineSegments(gridGeo, gridMat);
      scene.add(gridLines);

      // ----------------------------------------------------------------
      // Layer A — Abstract Architectural Forms & Progressive Formations
      // ----------------------------------------------------------------
      const unitBox = trackGeo(new THREE.BoxGeometry(1, 1, 1));
      const dummy = new THREE.Object3D();

      const slabMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: pal.slab,
          metalness: 0.56,
          roughness: 0.42,
        }),
      );
      const trimMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: pal.slabTrim,
          metalness: 0.82,
          roughness: 0.24,
        }),
      );
      const glassMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: pal.glass,
          metalness: 0.1,
          roughness: 0.2,
          transparent: true,
          opacity: pal.glassOpacity,
          depthWrite: false,
        }),
      );
      const beaconMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          toneMapped: false,
        }),
      );

      // Cantilevered architectural monoliths (move from offset -> aligned as Clarity increases)
      const monolithSpecs = [
        { base: new THREE.Vector3(-12.5, 0.5, -10), offset: new THREE.Vector3(-2.8, 1.6, 1.2), size: new THREE.Vector3(3.2, 8.8, 0.65), ry: 0.18 },
        { base: new THREE.Vector3(-6.8, -1.2, -14), offset: new THREE.Vector3(-1.4, -1.8, 0.8), size: new THREE.Vector3(4.6, 5.4, 0.55), ry: -0.12 },
        { base: new THREE.Vector3(7.2, 0.8, -13), offset: new THREE.Vector3(2.4, 1.9, -1.0), size: new THREE.Vector3(4.2, 7.6, 0.6), ry: -0.16 },
        { base: new THREE.Vector3(13.2, -0.6, -18), offset: new THREE.Vector3(3.0, -1.4, 1.4), size: new THREE.Vector3(3.6, 9.4, 0.7), ry: 0.14 },
        { base: new THREE.Vector3(0.0, 2.2, -22), offset: new THREE.Vector3(0.0, 2.6, -2.0), size: new THREE.Vector3(12.5, 1.1, 0.8), ry: 0.0 },
      ];
      if (!isMobile) {
        monolithSpecs.push(
          { base: new THREE.Vector3(-16.0, 2.6, -22), offset: new THREE.Vector3(-2.2, 1.2, 0.6), size: new THREE.Vector3(2.6, 10.5, 0.55), ry: 0.24 },
          { base: new THREE.Vector3(16.5, 2.2, -24), offset: new THREE.Vector3(2.2, -1.1, -0.6), size: new THREE.Vector3(2.8, 10.2, 0.55), ry: -0.22 },
        );
      }

      const monolithMesh = new THREE.InstancedMesh(unitBox, slabMat, monolithSpecs.length);
      const monolithGlassMesh = new THREE.InstancedMesh(unitBox, glassMat, monolithSpecs.length);
      scene.add(monolithMesh, monolithGlassMesh);

      // State 3: 6 Principles architectural activation beacons (subtle vertical light slits)
      const principleCount = 6;
      const principleMesh = new THREE.InstancedMesh(unitBox, beaconMat, principleCount);
      const principlePos = Array.from({ length: principleCount }, (_, i) => {
        const f = i / (principleCount - 1);
        return new THREE.Vector3(
          THREE.MathUtils.lerp(-11.5, 11.5, f),
          -2.4 + Math.sin(f * Math.PI) * 1.4,
          -12.5 - (i % 2) * 2.2,
        );
      });
      scene.add(principleMesh);

      // State 4: 6 Progressive Process Construction layers (assemble sequentially)
      const processCount = 6;
      const processFrameMesh = new THREE.InstancedMesh(unitBox, trimMat, processCount);
      const processSpecs = Array.from({ length: processCount }, (_, i) => ({
        pos: new THREE.Vector3(-8.5 + i * 3.4, -0.8 + i * 0.65, -16.5 - (i % 2) * 1.8),
        size: new THREE.Vector3(2.6, 0.35 + (i % 3) * 0.2, 2.2),
        order: i / (processCount - 1),
      }));
      scene.add(processFrameMesh);

      // ----------------------------------------------------------------
      // Continuous Cinematic Camera Sweep Across the 6 States
      // ----------------------------------------------------------------
      const camCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(11.5, 8.2, 27.5),  // 01 Hero — Identity
        new THREE.Vector3(-9.5, 4.6, 22.0),  // 02 Why We Exist — Complexity to Clarity
        new THREE.Vector3(0.0, 3.2, 18.5),   // 03 Principles — Editorial Balance
        new THREE.Vector3(-6.0, 5.4, 15.5),  // 04 Process — Progressive Construction
        new THREE.Vector3(0.0, 3.8, 20.5),   // 05 Meet the Team — Calm Portrait Framing
        new THREE.Vector3(4.5, 5.0, 23.5),   // 06 Founder & Closing — Settled Focal State
      ]);

      const lookCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.0, -0.8, -12.0),
        new THREE.Vector3(-1.5, -0.5, -13.0),
        new THREE.Vector3(0.0, -0.8, -14.0),
        new THREE.Vector3(0.5, 0.6, -16.0),
        new THREE.Vector3(0.0, 0.0, -16.0),
        new THREE.Vector3(0.0, 0.2, -15.0),
      ]);

      // ----------------------------------------------------------------
      // GSAP ScrollTrigger Section Hooks
      // ----------------------------------------------------------------
      const scrollState = {
        hero: 0.4,
        clarity: 0.0,
        principles: 0.0,
        process: 0.0,
        team: 0.0,
        founder: 0.0,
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

      hook('.ab-hero', (p) => {
        scrollState.hero = 0.4 + p * 0.6;
      });
      hook('#why-we-exist', (p) => {
        scrollState.clarity = p;
      });
      hook('#principles', (p) => {
        scrollState.principles = p;
      });
      hook('#process', (p) => {
        scrollState.process = p;
      });
      hook('#team', (p) => {
        scrollState.team = p;
      });
      hook('#founder', (p) => {
        scrollState.founder = p;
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

        slabMat.color.setHex(pal.slab);
        trimMat.color.setHex(pal.slabTrim);
        glassMat.color.setHex(pal.glass);
        glassMat.opacity = pal.glassOpacity;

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
        ptOrange.intensity = pal.ptInt * 0.65;

        topoMat.uniforms.uLightMode.value = isLight ? 1 : 0;
        topoMat.uniforms.uColorBlue.value.setHex(pal.blue);
        topoMat.uniforms.uColorCyan.value.setHex(pal.cyan);
        topoMat.uniforms.uColorOrange.value.setHex(pal.orange);
        topoMat.uniforms.uColorNavy.value.setHex(pal.navy);
        topoMat.blending = pal.blending;
        topoMat.needsUpdate = true;

        gridMat.blending = pal.blending;
        gridMat.needsUpdate = true;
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

      // Subtle desktop pointer parallax (calmed in Team section)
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
        camera.fov = nowMob ? 54 : 40;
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
      const cBlue = new THREE.Color();
      const cCyan = new THREE.Color();
      const cOrange = new THREE.Color();
      const cDim = new THREE.Color();
      const cOut = new THREE.Color();

      let sClarity = 0.0;
      let sPrinciples = 0.0;
      let sProcess = 0.0;
      let sTeam = 0.0;
      let sFounder = 0.0;
      let elapsed = 0;
      let lastTime = performance.now();

      function renderFrame(dt, snap = false) {
        const damp = snap ? 1 : 1 - Math.exp(-dt * 3.0);
        const fast = snap ? 1 : 1 - Math.exp(-dt * 5.0);

        const tClarity = Math.min(1, Math.max(scrollState.clarity, globalScroll > 0.25 ? 1 : 0));
        const tPrinciples = Math.min(1, Math.max(scrollState.principles, globalScroll > 0.42 ? 1 : 0));
        const tProcess = Math.min(1, Math.max(scrollState.process, globalScroll > 0.58 ? 1 : 0));
        const tTeam = Math.max(scrollState.team, scrollState.founder * 0.85);
        const tFounder = Math.max(scrollState.founder, globalScroll > 0.88 ? (globalScroll - 0.88) / 0.12 : 0);

        sClarity += (tClarity - sClarity) * damp;
        sPrinciples += (tPrinciples - sPrinciples) * damp;
        sProcess += (tProcess - sProcess) * damp;
        sTeam += (tTeam - sTeam) * damp;
        sFounder += (tFounder - sFounder) * damp;

        spx += (px - spx) * fast;
        spy += (py - spy) * fast;

        // Smooth camera travel; dampens parallax when Team portraits are in focus
        const parallaxScale = 1 - sTeam * 0.65;
        camCurve.getPointAt(globalScroll, camPos);
        lookCurve.getPointAt(globalScroll, lookPos);
        camPos.x += spx * 1.15 * parallaxScale + (snap ? 0 : Math.sin(elapsed * 0.14) * 0.2 * parallaxScale);
        camPos.y += -spy * 0.65 * parallaxScale + (snap ? 0 : Math.cos(elapsed * 0.18) * 0.15 * parallaxScale);
        camera.position.copy(camPos);
        camera.lookAt(lookPos);

        // Update topographic & grid uniforms
        topoMat.uniforms.uTime.value = elapsed;
        topoMat.uniforms.uClarity.value = sClarity;
        topoMat.uniforms.uTeamCalm.value = sTeam;

        // Update architectural monoliths (Complexity -> Clarity alignment)
        const disorder = 1 - sClarity;
        for (let i = 0; i < monolithSpecs.length; i++) {
          const m = monolithSpecs[i];
          dummy.position.copy(m.base).addScaledVector(m.offset, disorder);
          dummy.rotation.set(0, m.ry * (0.35 + disorder * 0.65), 0);
          dummy.scale.copy(m.size);
          dummy.updateMatrix();
          monolithMesh.setMatrixAt(i, dummy.matrix);

          dummy.position.z += 0.42;
          dummy.scale.set(m.size.x * 1.04, m.size.y * 0.94, 0.12);
          dummy.updateMatrix();
          monolithGlassMesh.setMatrixAt(i, dummy.matrix);
        }
        monolithMesh.instanceMatrix.needsUpdate = true;
        monolithGlassMesh.instanceMatrix.needsUpdate = true;

        // Update 6 Principle activation slits
        cBlue.setHex(pal.blue);
        cCyan.setHex(pal.cyan);
        cOrange.setHex(pal.orange);
        cDim.setHex(pal.dim);

        for (let i = 0; i < principleCount; i++) {
          const p = principlePos[i];
          const order = i / (principleCount - 1);
          const act = Math.max(0, Math.min(1, (sPrinciples - order * 0.45) / 0.55));
          const calmFade = 1 - sTeam * 0.55;
          const h = 0.4 + act * 2.2;

          dummy.position.set(p.x, p.y + h * 0.5, p.z);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(0.14, h, 0.14);
          dummy.updateMatrix();
          principleMesh.setMatrixAt(i, dummy.matrix);

          const targetCol = i % 3 === 1 ? cOrange : cCyan;
          cOut.copy(cDim).lerp(targetCol, act * calmFade);
          principleMesh.setColorAt(i, cOut);
        }
        principleMesh.instanceMatrix.needsUpdate = true;
        if (principleMesh.instanceColor) principleMesh.instanceColor.needsUpdate = true;

        // Update 6 Process progressive construction layers
        for (let i = 0; i < processCount; i++) {
          const ps = processSpecs[i];
          const localP = Math.max(0, Math.min(1, (sProcess - ps.order * 0.5) / 0.5));
          const eased = 1 - Math.pow(1 - localP, 3);
          dummy.position.set(ps.pos.x, ps.pos.y - (1 - eased) * 2.8, ps.pos.z);
          dummy.rotation.set(0, (1 - eased) * 0.25, 0);
          dummy.scale.set(ps.size.x * (0.3 + 0.7 * eased), ps.size.y, ps.size.z * (0.3 + 0.7 * eased));
          dummy.updateMatrix();
          processFrameMesh.setMatrixAt(i, dummy.matrix);
        }
        processFrameMesh.instanceMatrix.needsUpdate = true;

        // Subtle editorial lighting shift
        ptBlue.position.x = -8 + Math.sin(elapsed * 0.18) * 2.2;
        ptOrange.position.x = 9 + Math.cos(elapsed * 0.15) * 2.0;
        ptOrange.intensity = pal.ptInt * (0.5 + sFounder * 0.35);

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
    <div className="hs-root" ref={rootRef} aria-hidden="true">
      <div className="hs-fallback" />
      <div className="hs-canvas-host" ref={hostRef} />
      <div className="hs-scrim" />
    </div>
  );
}

export default HumanSystemsExperience;
