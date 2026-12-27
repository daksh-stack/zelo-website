import { useEffect, useRef } from "react";
import * as THREE from "three";
import { motion, useReducedMotion } from "framer-motion";
import "./AiCore.css";

/* Soft radial glow sprite texture for optical flares and orbiting nodes */
function createGlowSpriteTexture(innerColor, midColor, outerColor) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(
    size / 2,
    size / 2,
    1,
    size / 2,
    size / 2,
    size / 2
  );
  g.addColorStop(0, innerColor);
  g.addColorStop(0.14, midColor);
  g.addColorStop(0.42, outerColor);
  g.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* Horizontal anamorphic lens flare streak texture */
function createFlareStreakTexture() {
  const w = 512;
  const h = 64;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, "rgba(40, 160, 255, 0)");
  grad.addColorStop(0.28, "rgba(65, 185, 255, 0.25)");
  grad.addColorStop(0.46, "rgba(195, 240, 255, 0.85)");
  grad.addColorStop(0.5, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.54, "rgba(195, 240, 255, 0.85)");
  grad.addColorStop(0.72, "rgba(65, 185, 255, 0.25)");
  grad.addColorStop(1, "rgba(40, 160, 255, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Soft vertical falloff mask
  ctx.globalCompositeOperation = "destination-in";
  const vGrad = ctx.createLinearGradient(0, 0, 0, h);
  vGrad.addColorStop(0, "rgba(0, 0, 0, 0)");
  vGrad.addColorStop(0.36, "rgba(0, 0, 0, 0.35)");
  vGrad.addColorStop(0.5, "rgba(0, 0, 0, 1)");
  vGrad.addColorStop(0.64, "rgba(0, 0, 0, 0.35)");
  vGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = vGrad;
  ctx.fillRect(0, 0, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* Smooth elliptical arc line with optional variable opacity fade at ends */
function createOrbitLine(rx, ry, color, opacity, arc = Math.PI * 2, start = 0, segments = 180) {
  const positions = new Float32Array((segments + 1) * 3);
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const angle = start + t * arc;
    positions[i * 3] = Math.cos(angle) * rx;
    positions[i * 3 + 1] = Math.sin(angle) * ry;
    positions[i * 3 + 2] = 0;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const material = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  return new THREE.Line(geometry, material);
}

/* Crisp segmented arc mesh for bright glowing HUD rings */
function createGlowArc(radius, tube, color, opacity, arc = Math.PI * 1.4, start = 0) {
  const geometry = new THREE.TorusGeometry(
    radius,
    tube,
    8,
    Math.max(110, Math.floor(radius * 0.9)),
    arc
  );
  const material = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.rotation.z = start;
  return mesh;
}

/* Fine radial HUD tick ring */
function createTickRing(count, innerR, minorLen, majorLen, majorEvery, colorA, colorB, opacity) {
  const positions = [];
  const colors = [];
  const cA = new THREE.Color(colorA);
  const cB = new THREE.Color(colorB);

  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    // Leave subtle organic gaps like technical reticles
    const isGap = (i > count * 0.42 && i < count * 0.46) || (i > count * 0.88 && i < count * 0.92);
    if (isGap) continue;

    const len = i % majorEvery === 0 ? majorLen : minorLen;
    const x1 = Math.cos(angle) * innerR;
    const y1 = Math.sin(angle) * innerR;
    const x2 = Math.cos(angle) * (innerR + len);
    const y2 = Math.sin(angle) * (innerR + len);
    positions.push(x1, y1, 0, x2, y2, 0);

    const c = i % 5 === 0 ? cA : cB;
    colors.push(c.r, c.g, c.b, c.r, c.g, c.b);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  const mat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  return new THREE.LineSegments(geo, mat);
}

/* Deterministic PRNG so the portal always looks balanced & art-directed */
function createRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/* GLSL volumetric plasma & concentric portal ring shader */
const PORTAL_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PORTAL_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uLightMode;
  varying vec2 vUv;

  const float PI = 3.14159265359;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04;
      a *= 0.5;
    }
    return v;
  }

  float gaussian(float x, float w) {
    return exp(-(x * x) / max(w * w, 0.00001));
  }

  // Smooth angular crescent mask around center angle (in radians)
  float arcMask(float a, float center, float width, float feather) {
    float d = abs(atan(sin(a - center), cos(a - center)));
    return 1.0 - smoothstep(width, width + feather, d);
  }

  // Fine dashed technical ring
  float dashedRing(float r, float radius, float thickness, float a, float freq, float duty, float spin) {
    float band = gaussian(r - radius, thickness);
    float dash = smoothstep(duty - 0.06, duty + 0.06, fract((a + spin) * freq / (2.0 * PI)));
    return band * dash;
  }

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    float a = atan(p.y, p.x);

    // Subtle organic warp so plasma feels alive, never flat geometry
    float n1 = fbm(vec2(cos(a) * 2.1 + uTime * 0.12, sin(a) * 2.1 - uTime * 0.1) + r * 2.2);
    float n2 = fbm(p * 3.8 + vec2(uTime * 0.18, -uTime * 0.14));
    float warp = (n1 - 0.5) * 0.022;

    // Color palette adapts cleanly between dark (additive neon) and light (crisp daylight filaments)
    vec3 orangeHot = mix(vec3(1.0, 0.88, 0.62), vec3(1.0, 0.42, 0.04), uLightMode);
    vec3 orangeMid = mix(vec3(1.0, 0.36, 0.05), vec3(0.92, 0.26, 0.0), uLightMode);
    vec3 orangeDeep = mix(vec3(0.88, 0.14, 0.01), vec3(0.78, 0.16, 0.02), uLightMode);

    vec3 cyanHot = mix(vec3(0.82, 0.96, 1.0), vec3(0.06, 0.45, 0.98), uLightMode);
    vec3 cyanMid = mix(vec3(0.11, 0.58, 1.0), vec3(0.05, 0.33, 0.92), uLightMode);
    vec3 blueDeep = mix(vec3(0.03, 0.24, 0.88), vec3(0.05, 0.21, 0.72), uLightMode);

    vec3 col = vec3(0.0);

    // --- 1. MAIN FIERY ORANGE UPPER-LEFT & LOWER-RIGHT CRESCENT (r ~ 0.51) ---
    float mainOrangeR = 0.51 + warp * 0.65;
    float orangeArcA = arcMask(a, 2.18 + sin(uTime * 0.25) * 0.06, 0.88, 0.62); // ~10:30 to 1:30
    float orangeArcB = arcMask(a, -0.58 - cos(uTime * 0.22) * 0.05, 0.58, 0.58); // ~3:30 to 5:00
    float orangeArcMask = clamp(orangeArcA + orangeArcB * 0.82, 0.0, 1.0);

    float oCore = gaussian(r - mainOrangeR, 0.0085);
    float oMid = gaussian(r - mainOrangeR, 0.028);
    float oBloom = gaussian(r - mainOrangeR, 0.088);

    col += orangeArcMask * (
      orangeHot * oCore * 1.45 +
      orangeMid * oMid * 1.15 +
      orangeDeep * oBloom * 0.42
    );

    // Secondary blazing orange inner crescent (r ~ 0.38)
    float innerOrangeArc = arcMask(a, 2.45 + uTime * 0.08, 1.15, 0.55) +
                           arcMask(a, -0.85 + uTime * 0.08, 0.72, 0.55) * 0.7;
    col += clamp(innerOrangeArc, 0.0, 1.0) * (
      orangeHot * gaussian(r - (0.375 + warp * 0.4), 0.0065) * 1.05 +
      orangeMid * gaussian(r - (0.375 + warp * 0.4), 0.024) * 0.75 +
      orangeDeep * gaussian(r - 0.375, 0.06) * 0.26
    );

    // --- 2. MAIN ELECTRIC BLUE BOTTOM & RIGHT CRESCENT (r ~ 0.505 & 0.43) ---
    float mainBlueR = 0.50 + warp * 0.55;
    float blueArcBottom = arcMask(a, -1.62 + sin(uTime * 0.2) * 0.06, 0.85, 0.58); // ~5:30 to 8:00
    float blueArcRight = arcMask(a, 0.42 - uTime * 0.06, 0.7, 0.52); // ~1:30 to 3:00
    float blueArcMask = clamp(blueArcBottom + blueArcRight * 0.65, 0.0, 1.0);

    col += blueArcMask * (
      cyanHot * gaussian(r - mainBlueR, 0.0075) * 1.2 +
      cyanMid * gaussian(r - mainBlueR, 0.026) * 1.05 +
      blueDeep * gaussian(r - mainBlueR, 0.082) * 0.44
    );

    // Inner bright electric blue ring (r ~ 0.32 & 0.425)
    float blueRing32 = gaussian(r - (0.315 - warp * 0.35), 0.006);
    float blueRing32Halo = gaussian(r - 0.315, 0.022);
    float blueSideMask = 0.45 + 0.55 * clamp(
      arcMask(a, -1.45 - uTime * 0.14, 1.2, 0.6) + arcMask(a, 0.55 - uTime * 0.14, 0.85, 0.6),
      0.0, 1.0
    );
    col += blueSideMask * (cyanHot * blueRing32 * 0.72 + cyanMid * blueRing32Halo * 0.68);

    // Outer razor-thin subtle cyan & orange contour arcs
    float outerThinBlue = dashedRing(r, 0.575, 0.0028, a, 3.0, 0.38, uTime * 0.04) *
                          (0.35 + 0.65 * arcMask(a, -1.5, 1.35, 0.6));
    float outerThinOrange = dashedRing(r, 0.615, 0.0025, a, 4.0, 0.44, -uTime * 0.03) *
                            (0.28 + 0.72 * arcMask(a, 1.9, 1.5, 0.6));
    col += cyanMid * outerThinBlue * 0.75;
    col += orangeMid * outerThinOrange * 0.52;

    // --- 3. CONCENTRIC INNER RETICLE & PORTAL RINGS (r: 0.09 -> 0.27) ---
    // Ring 0.265 (fiery amber-orange accent)
    float r265 = gaussian(r - 0.265, 0.0055);
    float r265Mask = 0.35 + 0.65 * arcMask(a, 2.0 + uTime * 0.25, 1.4, 0.6);
    col += r265 * r265Mask * mix(orangeMid, orangeHot, 0.45) * 0.9;
    col += gaussian(r - 0.265, 0.022) * r265Mask * orangeDeep * 0.38;

    // Ring 0.22 (crisp cyan technical ring)
    float r22 = gaussian(r - 0.22, 0.0045);
    float r22Dash = 0.38 + 0.62 * smoothstep(0.25, 0.35, fract((a - uTime * 0.22) * 8.0 / (2.0 * PI)));
    col += r22 * r22Dash * mix(cyanMid, cyanHot, 0.42) * 0.95;

    // Ring 0.175 (bright alternating orange & cyan segmented ring)
    float r175 = gaussian(r - 0.175, 0.0042);
    float mixOC = 0.5 + 0.5 * sin(a * 2.0 - uTime * 0.38 + 1.0);
    col += r175 * mix(cyanHot, orangeHot, mixOC) * 0.75;
    col += gaussian(r - 0.175, 0.016) * mix(cyanMid, orangeMid, mixOC) * 0.38;

    // Ring 0.125 (tight white-cyan inner lens ring)
    float r125 = gaussian(r - 0.125, 0.0038);
    float r125Dash = 0.45 + 0.55 * smoothstep(0.2, 0.3, fract((a + uTime * 0.45) * 12.0 / (2.0 * PI)));
    col += r125 * r125Dash * cyanHot * 0.95;
    col += gaussian(r - 0.125, 0.014) * cyanMid * 0.48;

    // Ring 0.088 (crisp sapphire micro ring)
    col += gaussian(r - 0.088, 0.0034) * cyanHot * 0.78;

    // Fine dashed technical bands between rings
    col += cyanMid * dashedRing(r, 0.352, 0.0024, a, 28.0, 0.48, uTime * 0.06) * 0.55;
    col += orangeMid * dashedRing(r, 0.462, 0.0024, a, 36.0, 0.52, -uTime * 0.05) * 0.5;
    col += cyanMid * dashedRing(r, 0.288, 0.0022, a, 20.0, 0.42, -uTime * 0.14) * 0.45;

    // --- 4. DRAMATIC DIAGONAL ELECTRIC-BLUE ENERGY STREAM (signature lower-left comet) ---
    // Sweeps from (-0.68, -0.32) curving into (0.04, -0.02) and fading past (0.48, 0.14)
    vec2 sp = p;
    float curveY = -0.34 * sp.x + 0.26 * sp.x * sp.x - 0.16;
    float dStream = abs(sp.y - curveY);
    // Active mostly on left side curving into center
    float alongX = smoothstep(-0.78, -0.18, sp.x) * (1.0 - smoothstep(0.18, 0.62, sp.x));
    float sNoise = 0.55 + 0.65 * fbm(vec2(sp.x * 5.2 - uTime * 0.65, sp.y * 8.0));
    float streamBeam = gaussian(dStream, 0.016 + max(0.0, -sp.x) * 0.018) * alongX * sNoise;
    float streamGlow = gaussian(dStream, 0.075) * alongX * 0.42;
    col += cyanHot * streamBeam * 0.85 + cyanMid * streamBeam * 1.15 + blueDeep * streamGlow * 0.8;

    // Secondary swirling fiery orange plasma wisps on the outer upper-left & mid-right
    float wispL = gaussian(r - 0.49, 0.14) * arcMask(a, 2.35, 1.15, 0.8) * n2;
    float wispR = gaussian(r - 0.48, 0.13) * arcMask(a, -0.35, 0.9, 0.75) * n2;
    col += orangeMid * (wispL * 0.48 + wispR * 0.34);

    // Subtle deep atmospheric ambient aura inside the ring
    float ambientOrange = exp(-pow(length(p - vec2(-0.18, 0.24)) * 1.85, 2.0)) * 0.18;
    float ambientBlue = exp(-pow(length(p - vec2(0.08, -0.2)) * 1.75, 2.0)) * 0.2;
    col += orangeDeep * ambientOrange + blueDeep * ambientBlue;

    // --- 5. BLAZING WHITE-CYAN SINGULARITY CORE & ANAMORPHIC FLARE ---
    float coreDot = exp(-r * r * 340.0);
    float coreInner = exp(-r * r * 58.0);
    float coreHalo = exp(-r * 6.8);
    // Subtle pulse
    float pulse = 0.94 + 0.06 * sin(uTime * 2.2);

    vec3 coreColor = mix(vec3(1.0, 1.0, 1.0), vec3(0.07, 0.35, 0.92), uLightMode);

    col += (
      coreColor * coreDot * 1.65 +
      cyanHot * coreInner * 0.85 +
      cyanMid * coreHalo * 0.42
    ) * pulse;

    // Subtle cross-flare spike at core
    float flareH = gaussian(p.y, 0.0065) * exp(-abs(p.x) * 4.4);
    float flareV = gaussian(p.x, 0.005) * exp(-abs(p.y) * 6.8);
    col += cyanHot * (flareH * 0.55 + flareV * 0.32) * pulse;

    // Smooth vignette to guaranteed 0 before plane edge (never clips!)
    float edgeFade = 1.0 - smoothstep(0.68, 0.96, r);
    col *= edgeFade;

    if (uLightMode < 0.5) {
      // Soft highlight shoulder to preserve glowing color saturation on dark canvas
      col = col / (1.0 + col * 0.28);
      float alpha = clamp(max(max(col.r, col.g), col.b) * 1.15, 0.0, 1.0) * edgeFade;
      gl_FragColor = vec4(col, alpha);
    } else {
      // Non-premultiplied straight RGB for crisp NormalBlending on warm cream #FAF9F6
      float energy = max(max(col.r, col.g), col.b);
      vec3 hue = col / max(energy, 0.0008);
      vec3 lightCol = clamp(pow(clamp(hue, 0.0001, 1.0), vec3(1.12)) * 0.95, 0.0, 1.0);
      float lightAlpha = clamp(pow(clamp(energy, 0.0001, 1.0), 0.82) * 0.86, 0.0, 0.92) * edgeFade;
      // Add luminous crisp cobalt-white eye right at the singularity
      float eyeRing = gaussian(r - 0.036, 0.012);
      lightCol = mix(lightCol, vec3(0.05, 0.28, 0.86), eyeRing * 0.6);
      lightAlpha = max(lightAlpha, eyeRing * 0.72 * edgeFade);
      gl_FragColor = vec4(lightCol, lightAlpha);
    }
  }
`;

/* GPU-driven soft glowing spark particle shaders */
const PARTICLE_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aOrbitTilt;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;

    vec3 pos = position;

    // Orbital spin around Z axis, gently modulated by distance/speed
    float angle = uTime * aSpeed;
    float c = cos(angle);
    float s = sin(angle);
    vec2 rotated = mat2(c, -s, s, c) * pos.xy;
    pos.xy = rotated;

    // Subtle breathing oscillation along Z
    pos.z += sin(uTime * 1.1 + aPhase) * aOrbitTilt;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float twinkle = 0.62 + 0.38 * sin(uTime * 2.4 + aPhase * 3.1);
    float distAtten = 860.0 / max(-mvPosition.z, 120.0);
    gl_PointSize = clamp(aSize * uPixelRatio * distAtten * (0.85 + 0.25 * twinkle), 1.2, 22.0);
    vAlpha = twinkle;
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  uniform float uLightMode;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp hot pinpoint center + soft circular halo
    float core = exp(-d * d * 42.0);
    float halo = exp(-d * d * 11.0);
    float intensity = core * 0.9 + halo * 0.55;

    if (uLightMode < 0.5) {
      vec3 col = mix(vColor, vec3(1.0, 0.98, 0.95), core * 0.45);
      gl_FragColor = vec4(col * intensity, intensity * vAlpha);
    } else {
      // Straight RGB (no darkening fringe) with rich orange & cobalt tones on cream
      vec3 deepCol = pow(clamp(vColor, 0.0001, 1.0), vec3(1.22)) * 0.88;
      float alpha = clamp((core * 0.92 + halo * 0.24) * vAlpha, 0.0, 0.88);
      gl_FragColor = vec4(deepCol, alpha);
    }
  }
`;

export default function AiCore({ className = "" }) {
  const mountRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const reduceCardMotion = Boolean(prefersReducedMotion);

  useEffect(() => {
    const host = mountRef.current;
    if (!host) return undefined;

    const systemReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reducedMotion = prefersReducedMotion ?? systemReducedMotion;
    const compact = window.matchMedia("(max-width: 700px)").matches;
    const rng = createRng(42026);

    // --------------------------------------------------
    // THREE.JS SCENE & PERSPECTIVE CAMERA
    // --------------------------------------------------
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, 1, 10, 2600);
    camera.position.z = 920;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    const pixelRatio = Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = "ai-core-webgl-canvas";
    host.appendChild(renderer.domElement);

    // Scene hierarchy for layered 3D parallax
    const tiltGroup = new THREE.Group();
    const orbitLinesGroup = new THREE.Group();
    const ticksOuterGroup = new THREE.Group();
    const ticksInnerGroup = new THREE.Group();
    const coreRingsGroup = new THREE.Group();
    const flaresGroup = new THREE.Group();

    scene.add(tiltGroup);
    tiltGroup.add(orbitLinesGroup);
    tiltGroup.add(ticksOuterGroup);
    tiltGroup.add(ticksInnerGroup);
    tiltGroup.add(coreRingsGroup);
    tiltGroup.add(flaresGroup);

    let isLightMode = document.documentElement.dataset.theme === "light";

    // --------------------------------------------------
    // 1. VOLUMETRIC PLASMA & CONCENTRIC PORTAL SHADER
    // --------------------------------------------------
    const portalMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uLightMode: { value: isLightMode ? 1 : 0 },
      },
      vertexShader: PORTAL_VERTEX_SHADER,
      fragmentShader: PORTAL_FRAGMENT_SHADER,
      transparent: true,
      blending: isLightMode ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const portalPlane = new THREE.Mesh(new THREE.PlaneGeometry(680, 680), portalMaterial);
    portalPlane.position.z = 0;
    tiltGroup.add(portalPlane);

    // --------------------------------------------------
    // 1B. ROTATING ENERGY RADAR SWEEPS
    // --------------------------------------------------
    // Two subtle translucent scan wedges add motion without hiding the plasma.
    const radarSweepGroup = new THREE.Group();
    radarSweepGroup.position.z = 7;
    tiltGroup.add(radarSweepGroup);

    const radarBlueMaterial = new THREE.MeshBasicMaterial({
      color: 0x258cff,
      transparent: true,
      opacity: 0.045,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const radarBlue = new THREE.Mesh(
      new THREE.CircleGeometry(292, 100, 0, Math.PI / 6),
      radarBlueMaterial
    );
    radarSweepGroup.add(radarBlue);

    const radarEdgeMaterial = new THREE.MeshBasicMaterial({
      color: 0x7bd9ff,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const radarEdge = new THREE.Mesh(
      new THREE.RingGeometry(286, 288, 100, 1, 0, Math.PI / 6),
      radarEdgeMaterial
    );
    radarSweepGroup.add(radarEdge);

    const orangeSweepGroup = new THREE.Group();
    orangeSweepGroup.position.z = 5;
    tiltGroup.add(orangeSweepGroup);

    const orangeSweepMaterial = new THREE.MeshBasicMaterial({
      color: 0xff6427,
      transparent: true,
      opacity: 0.025,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const orangeSweep = new THREE.Mesh(
      new THREE.CircleGeometry(252, 80, Math.PI, Math.PI / 9),
      orangeSweepMaterial
    );
    orangeSweepGroup.add(orangeSweep);

    // --------------------------------------------------
    // 2. GPU-ANIMATED SOFT-GLOW PARTICLE SWARM
    // Desktop: 8,600 particles. Compact screens: 5,200.
    // --------------------------------------------------
    const totalParticles = compact ? 5200 : 8600;
    const positions = new Float32Array(totalParticles * 3);
    const colors = new Float32Array(totalParticles * 3);
    const sizes = new Float32Array(totalParticles);
    const phases = new Float32Array(totalParticles);
    const speeds = new Float32Array(totalParticles);
    const tilts = new Float32Array(totalParticles);

    const orangePalette = [
      new THREE.Color(0xff4208),
      new THREE.Color(0xff6b16),
      new THREE.Color(0xff9b3a),
      new THREE.Color(0xffd788),
    ];
    const bluePalette = [
      new THREE.Color(0x0b5eff),
      new THREE.Color(0x1f9bff),
      new THREE.Color(0x63d8ff),
      new THREE.Color(0xd2f5ff),
    ];

    for (let i = 0; i < totalParticles; i++) {
      const bucket = i / totalParticles;
      let x = 0;
      let y = 0;
      let z = 0;
      let col;
      let size = 3;
      let speed = 0.04;
      let tilt = 4;

      if (bucket < 0.34) {
        // Dense fiery orange & amber sparks hugging the main orbital crescents
        const cluster = rng() < 0.68 ? 2.22 : -0.58;
        const spreadAngle = (rng() - 0.5) * (cluster > 0 ? 2.5 : 1.75);
        const angle = cluster + spreadAngle;
        const r = 148 + (rng() - 0.35) * 86 + (rng() * rng()) * 58;
        x = Math.cos(angle) * r;
        y = Math.sin(angle) * r;
        z = (rng() - 0.5) * 32;
        col = orangePalette[Math.floor(rng() * orangePalette.length)];
        size = 2.0 + Math.pow(rng(), 2.2) * 5.8;
        speed = 0.018 + rng() * 0.032;
        tilt = 3 + rng() * 6;
      } else if (bucket < 0.54) {
        // Dramatic diagonal electric-blue plasma comet stream (lower-left into core)
        const sx = -268 + Math.pow(rng(), 0.85) * 370;
        const curveY = -0.34 * sx + 0.00075 * sx * sx - 52;
        const scatter = (rng() - 0.5) * (16 + Math.max(0, -sx) * 0.14);
        x = sx;
        y = curveY + scatter;
        z = 8 + (rng() - 0.5) * 28;
        col = bluePalette[rng() < 0.25 ? 3 : Math.floor(rng() * 3)];
        size = 2.2 + Math.pow(rng(), 1.9) * 6.4;
        // Stream particles stay near the diagonal lane with tiny drift
        speed = (rng() - 0.5) * 0.01;
        tilt = 6 + rng() * 8;
      } else if (bucket < 0.82) {
        // Crisp concentric orbital dust micro-sparks (both orange and cyan)
        const angle = rng() * Math.PI * 2;
        const r = 64 + Math.pow(rng(), 0.72) * 145;
        x = Math.cos(angle) * r;
        y = Math.sin(angle) * r;
        z = (rng() - 0.5) * 24;
        const isBlue = Math.sin(angle + 1.0) < 0.08 ? rng() > 0.28 : rng() > 0.7;
        col = isBlue
          ? bluePalette[Math.floor(rng() * bluePalette.length)]
          : orangePalette[Math.floor(rng() * orangePalette.length)];
        size = 1.6 + Math.pow(rng(), 2.4) * 4.4;
        speed = (isBlue ? -1 : 1) * (0.025 + rng() * 0.045);
        tilt = 2.5 + rng() * 4;
      } else {
        // Wide delicate outer embers dispersing gracefully into dark obsidian space
        const angle = rng() * Math.PI * 2;
        const r = 185 + Math.pow(rng(), 0.9) * 145;
        x = Math.cos(angle) * r;
        y = Math.sin(angle) * r;
        z = (rng() - 0.5) * 58;
        const isBlue = rng() > 0.45;
        col = isBlue
          ? bluePalette[Math.floor(rng() * 3)]
          : orangePalette[Math.floor(rng() * 3)];
        size = 1.5 + Math.pow(rng(), 2.5) * 4.8;
        speed = (rng() - 0.5) * 0.02;
        tilt = 4 + rng() * 8;
      }

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;

      sizes[i] = size;
      phases[i] = rng() * Math.PI * 2;
      speeds[i] = speed;
      tilts[i] = tilt;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    particleGeo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    particleGeo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    particleGeo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
    particleGeo.setAttribute("aOrbitTilt", new THREE.BufferAttribute(tilts, 1));

    const particleMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uLightMode: { value: isLightMode ? 1 : 0 },
      },
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      blending: isLightMode ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMaterial);
    particles.position.z = 12;
    tiltGroup.add(particles);

    // --------------------------------------------------
    // 3. TILTED 3D ELLIPTICAL GYROSCOPIC ORBIT LINES
    // --------------------------------------------------
    const orbitSpecs = [
      { rx: 300, ry: 176, color: 0xff7b29, lightColor: 0xe64d00, opacity: 0.48, lightOpacity: 0.42, rot: [0.32, 0.25, 0.56], arc: Math.PI * 1.65, start: 0.35 },
      { rx: 282, ry: 158, color: 0x3baeff, lightColor: 0x0b58e8, opacity: 0.42, lightOpacity: 0.38, rot: [-0.28, 0.22, -0.44], arc: Math.PI * 1.55, start: 2.1 },
      { rx: 256, ry: 214, color: 0xff9d4a, lightColor: 0xd94800, opacity: 0.28, lightOpacity: 0.26, rot: [0.46, -0.2, 0.22], arc: Math.PI * 1.9, start: 1.0 },
      { rx: 244, ry: 196, color: 0x268cff, lightColor: 0x0d5eff, opacity: 0.3, lightOpacity: 0.28, rot: [-0.36, -0.28, -0.18], arc: Math.PI * 1.45, start: 4.1 },
      { rx: 318, ry: 242, color: 0x2890ff, lightColor: 0x1656d0, opacity: 0.16, lightOpacity: 0.16, rot: [0.16, 0.12, 0.08], arc: Math.PI * 2, start: 0 },
    ];

    const orbitEntries = orbitSpecs.map((spec, idx) => {
      const line = createOrbitLine(spec.rx, spec.ry, spec.color, spec.opacity, spec.arc, spec.start);
      line.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
      line.position.z = -10 + idx * 8;
      orbitLinesGroup.add(line);
      return { line, spec, baseZ: spec.rot[2], speed: (idx % 2 === 0 ? 1 : -1) * (0.045 + idx * 0.012) };
    });

    // Crisp elevated glowing neon rim arcs for true 3D depth over the plasma
    const arcUpperOrange = createGlowArc(176, 1.35, 0xff7b28, 0.65, Math.PI * 0.72, 1.25);
    arcUpperOrange.position.z = 16;
    arcUpperOrange.userData = { darkColor: 0xff7b28, lightColor: 0xeb4c00, darkOpacity: 0.65, lightOpacity: 0.68 };
    const arcLowerBlue = createGlowArc(172, 1.25, 0x3db5ff, 0.62, Math.PI * 0.68, -2.6);
    arcLowerBlue.position.z = 16;
    arcLowerBlue.userData = { darkColor: 0x3db5ff, lightColor: 0x0c5bff, darkOpacity: 0.62, lightOpacity: 0.64 };
    orbitLinesGroup.add(arcUpperOrange, arcLowerBlue);

    // --------------------------------------------------
    // 4. PRECISION RADIAL HUD TICK RINGS
    // --------------------------------------------------
    const outerTicks = createTickRing(220, 198, 4.5, 11.5, 11, 0xff8b3d, 0x3daaff, 0.42);
    outerTicks.position.z = 10;
    ticksOuterGroup.add(outerTicks);

    const innerTicks = createTickRing(120, 108, 3.2, 7.5, 10, 0x8adfff, 0xffaa62, 0.34);
    innerTicks.position.z = 18;
    ticksInnerGroup.add(innerTicks);

    // --------------------------------------------------
    // 5. FAST-SPINNING INNER CORE RETICLE ARCS
    // --------------------------------------------------
    const coreArcA = createGlowArc(44, 0.9, 0x8be4ff, 0.85, Math.PI * 1.15, 0.4);
    coreArcA.userData = { darkColor: 0x8be4ff, lightColor: 0x0c52e0, darkOpacity: 0.85, lightOpacity: 0.76 };
    const coreArcB = createGlowArc(56, 0.75, 0xff8f3d, 0.72, Math.PI * 0.82, 2.5);
    coreArcB.userData = { darkColor: 0xff8f3d, lightColor: 0xe64d00, darkOpacity: 0.72, lightOpacity: 0.72 };
    const coreArcC = createGlowArc(68, 0.65, 0x45b8ff, 0.58, Math.PI * 1.25, 4.2);
    coreArcC.userData = { darkColor: 0x45b8ff, lightColor: 0x1062ff, darkOpacity: 0.58, lightOpacity: 0.62 };
    coreRingsGroup.add(coreArcA, coreArcB, coreArcC);
    coreRingsGroup.position.z = 26;

    // --------------------------------------------------
    // 6. OPTICAL LENS FLARE & GLOWING ORBITAL NODES
    // --------------------------------------------------
    const whiteCyanTex = createGlowSpriteTexture(
      "rgba(255, 255, 255, 1)",
      "rgba(155, 232, 255, 0.82)",
      "rgba(22, 130, 255, 0.25)"
    );
    const orangeGlowTex = createGlowSpriteTexture(
      "rgba(255, 248, 225, 1)",
      "rgba(255, 138, 48, 0.78)",
      "rgba(255, 68, 8, 0.22)"
    );
    const streakTex = createFlareStreakTexture();

    // Central white-cyan singularity flare
    const centerFlare = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: whiteCyanTex,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    centerFlare.scale.set(138, 138, 1);
    centerFlare.position.z = 30;
    flaresGroup.add(centerFlare);

    // Anamorphic horizontal streak crossing the core
    const flareStreak = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: streakTex,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    flareStreak.scale.set(270, 26, 1);
    flareStreak.position.z = 32;
    flaresGroup.add(flareStreak);

    // Signature bright blue bokeh star-flare in bottom-right outer quadrant
    const cornerFlare = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: whiteCyanTex,
        transparent: true,
        opacity: 0.82,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    cornerFlare.scale.set(64, 64, 1);
    cornerFlare.position.set(218, -196, 18);
    flaresGroup.add(cornerFlare);

    // Soft glowing orbital nodes riding the portal rim
    const nodeData = [
      { radius: 176, angle: 1.9, size: 22, tex: orangeGlowTex, speed: 0.14, comet: true, tint: 0xffa04c, lightTint: 0xe64d00 },
      { radius: 172, angle: -1.35, size: 24, tex: whiteCyanTex, speed: -0.11, comet: true, tint: 0x78d8ff, lightTint: 0x0b58e8 },
      { radius: 228, angle: 0.55, size: 16, tex: orangeGlowTex, speed: 0.08, lightTint: 0xe64d00 },
      { radius: 214, angle: 3.55, size: 18, tex: whiteCyanTex, speed: -0.09, comet: true, tint: 0x4caaff, lightTint: 0x0d5eff },
      { radius: 132, angle: -0.4, size: 15, tex: whiteCyanTex, speed: 0.19, lightTint: 0x0d5eff },
    ];

    const orbitNodes = nodeData.map((d) => {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: d.tex,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      sprite.scale.set(d.size, d.size, 1);
      sprite.position.set(Math.cos(d.angle) * d.radius, Math.sin(d.angle) * d.radius, 22);
      flaresGroup.add(sprite);

      let cometTail = null;
      if (d.comet) {
        cometTail = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: streakTex,
            color: d.tint || 0xffffff,
            transparent: true,
            opacity: 0.5,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        cometTail.scale.set(92, 13, 1);
        cometTail.position.z = 20;
        flaresGroup.add(cometTail);
      }

      return { sprite, cometTail, ...d };
    });

    // Live theme synchronization (dark additive plasma <-> light daylight filaments)
    const applyTheme = (light) => {
      isLightMode = light;
      const blend = light ? THREE.NormalBlending : THREE.AdditiveBlending;

      portalMaterial.uniforms.uLightMode.value = light ? 1 : 0;
      portalMaterial.blending = blend;
      portalMaterial.needsUpdate = true;

      particleMaterial.uniforms.uLightMode.value = light ? 1 : 0;
      particleMaterial.blending = blend;
      particleMaterial.needsUpdate = true;

      radarBlueMaterial.blending = blend;
      radarBlueMaterial.color.setHex(light ? 0x0d5eff : 0x258cff);
      radarBlueMaterial.opacity = light ? 0.05 : 0.045;
      radarBlueMaterial.needsUpdate = true;

      radarEdgeMaterial.blending = blend;
      radarEdgeMaterial.color.setHex(light ? 0x0b58e8 : 0x7bd9ff);
      radarEdgeMaterial.opacity = light ? 0.34 : 0.25;
      radarEdgeMaterial.needsUpdate = true;

      orangeSweepMaterial.blending = blend;
      orangeSweepMaterial.color.setHex(light ? 0xe64d00 : 0xff6427);
      orangeSweepMaterial.opacity = light ? 0.045 : 0.025;
      orangeSweepMaterial.needsUpdate = true;

      orbitEntries.forEach(({ line, spec }) => {
        line.material.blending = blend;
        line.material.color.setHex(light ? spec.lightColor : spec.color);
        line.material.opacity = light ? spec.lightOpacity : spec.opacity;
        line.material.needsUpdate = true;
      });

      [arcUpperOrange, arcLowerBlue, coreArcA, coreArcB, coreArcC].forEach((arc) => {
        const u = arc.userData;
        arc.material.blending = blend;
        arc.material.color.setHex(light ? u.lightColor : u.darkColor);
        arc.material.opacity = light ? u.lightOpacity : u.darkOpacity;
        arc.material.needsUpdate = true;
      });

      outerTicks.material.blending = blend;
      outerTicks.material.color.setHex(light ? 0x3b4d7a : 0xffffff);
      outerTicks.material.opacity = light ? 0.56 : 0.42;
      outerTicks.material.needsUpdate = true;

      innerTicks.material.blending = blend;
      innerTicks.material.color.setHex(light ? 0x3b4d7a : 0xffffff);
      innerTicks.material.opacity = light ? 0.48 : 0.34;
      innerTicks.material.needsUpdate = true;

      centerFlare.material.blending = blend;
      centerFlare.material.color.setHex(light ? 0x1668ff : 0xffffff);
      centerFlare.material.opacity = light ? 0.46 : 0.92;
      centerFlare.material.needsUpdate = true;

      flareStreak.material.blending = blend;
      flareStreak.material.color.setHex(light ? 0x0d5eff : 0xffffff);
      flareStreak.material.opacity = light ? 0.36 : 0.72;
      flareStreak.material.needsUpdate = true;

      cornerFlare.material.blending = blend;
      cornerFlare.material.color.setHex(light ? 0x0b58e8 : 0xffffff);
      cornerFlare.material.opacity = light ? 0.42 : 0.82;
      cornerFlare.material.needsUpdate = true;

      orbitNodes.forEach((n) => {
        n.sprite.material.blending = blend;
        n.sprite.material.color.setHex(light ? n.lightTint : 0xffffff);
        n.sprite.material.opacity = light ? 0.78 : 0.9;
        n.sprite.material.needsUpdate = true;
        if (n.cometTail) {
          n.cometTail.material.blending = blend;
          n.cometTail.material.color.setHex(light ? (n.lightTint || n.tint) : (n.tint || 0xffffff));
          n.cometTail.material.opacity = light ? 0.34 : 0.5;
          n.cometTail.material.needsUpdate = true;
        }
      });

      renderer.render(scene, camera);
    };

    applyTheme(isLightMode);

    const themeObserver = new MutationObserver(() => {
      applyTheme(document.documentElement.dataset.theme === "light");
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    // --------------------------------------------------
    // 7. SMOOTH POINTER PARALLAX (LERP IN RAF)
    // --------------------------------------------------
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const onPointerMove = (e) => {
      if (reducedMotion) return;
      const bounds = host.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      pointerTarget.x = ((e.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointerTarget.y = ((e.clientY - bounds.top) / bounds.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };
    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerleave", onPointerLeave);

    // --------------------------------------------------
    // 8. RESPONSIVE CAMERA FITTING
    // --------------------------------------------------
    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height) return;

      renderer.setSize(width, height, false);
      const aspect = width / height;
      camera.aspect = aspect;

      const targetSpan = 650;
      const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
      const distForH = (targetSpan * 0.5) / tanHalfFov;
      const distForW = (targetSpan * 0.5) / (tanHalfFov * aspect);
      camera.position.z = Math.max(distForH, distForW);
      camera.updateProjectionMatrix();

      if (reducedMotion) {
        renderer.render(scene, camera);
      }
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    // --------------------------------------------------
    // 9. RENDER LOOP WITH VISIBILITY PAUSING
    // --------------------------------------------------
    let raf = 0;
    let running = false;
    let elapsed = 0;
    let lastTime = performance.now();

    const render = (now) => {
      if (!running) return;
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      if (!reducedMotion) {
        elapsed += dt;
        portalMaterial.uniforms.uTime.value = elapsed;
        particleMaterial.uniforms.uTime.value = elapsed;

        ticksOuterGroup.rotation.z = elapsed * 0.032;
        ticksInnerGroup.rotation.z = -elapsed * 0.058;
        coreRingsGroup.rotation.z = -elapsed * 0.34;
        arcUpperOrange.rotation.z = 1.25 + elapsed * 0.07;
        arcLowerBlue.rotation.z = -2.6 - elapsed * 0.055;

        orbitEntries.forEach((entry) => {
          entry.line.rotation.z = entry.baseZ + elapsed * entry.speed;
        });

        // Counter-rotating radar sweeps
        radarSweepGroup.rotation.z = elapsed * 0.32;
        orangeSweepGroup.rotation.z = -elapsed * 0.19;
        radarBlueMaterial.opacity = (isLightMode ? 0.045 : 0.035) + Math.sin(elapsed * 1.8) * 0.012;
        radarEdgeMaterial.opacity = (isLightMode ? 0.28 : 0.18) + Math.sin(elapsed * 2.1) * 0.09;

        // Orbital energy nodes and their aligned comet trails
        orbitNodes.forEach((n) => {
          const a = n.angle + elapsed * n.speed;
          const x = Math.cos(a) * n.radius;
          const y = Math.sin(a) * n.radius;

          n.sprite.position.set(x, y, 22);

          if (n.cometTail) {
            n.cometTail.position.set(x, y, 20);
            n.cometTail.material.rotation = a + Math.PI / 2;
            const baseTailOpacity = isLightMode ? 0.22 : 0.3;
            n.cometTail.material.opacity =
              baseTailOpacity + 0.2 * (0.5 + 0.5 * Math.sin(elapsed * 2.2 + n.angle));
          }
        });

        const pulse = 1 + Math.sin(elapsed * 2.2) * 0.08;
        centerFlare.scale.set(138 * pulse, 138 * pulse, 1);
        flareStreak.scale.set(270 * (0.95 + 0.08 * Math.sin(elapsed * 1.9)), 26 * pulse, 1);
        flareStreak.material.rotation = Math.sin(elapsed * 0.7) * 0.035;

        const cornerPulse = (isLightMode ? 0.36 : 0.65) + Math.sin(elapsed * 2.5) * 0.16;
        cornerFlare.material.opacity = cornerPulse;
        cornerFlare.scale.set(64 * (0.9 + cornerPulse * 0.12), 64 * (0.9 + cornerPulse * 0.12), 1);

        pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.06;
        pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.06;
        tiltGroup.rotation.x = -pointerCurrent.y * 0.095;
        tiltGroup.rotation.y = pointerCurrent.x * 0.125;
      }

      renderer.render(scene, camera);
      raf = requestAnimationFrame(render);
    };

    const start = () => {
      if (running) return;
      running = true;
      lastTime = performance.now();

      if (reducedMotion) {
        renderer.render(scene, camera);
        return;
      }

      raf = requestAnimationFrame(render);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    // Draw one initial frame immediately (even for reducedMotion)
    renderer.render(scene, camera);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) start();
        else stop();
      },
      { threshold: 0.01 }
    );
    observer.observe(host);

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else {
        const rect = host.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) start();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    // --------------------------------------------------
    // 10. CLEANUP
    // --------------------------------------------------
    return () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);

      whiteCyanTex.dispose();
      orangeGlowTex.dispose();
      streakTex.dispose();

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (m.map) m.map.dispose();
            m.dispose();
          });
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <div className={`ai-core-scene ${className}`}>
      {/* Portal viewport frame (clipped showcase card in light mode, seamless in dark mode) */}
      <div className="ai-core-portal-frame">
        {/* Fine cybernetic PCB / telemetry traces fanning out horizontally */}
        <svg
          className="ai-core-circuits"
          viewBox="0 0 920 680"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
        <defs>
          <linearGradient id="aiTraceOrangeL" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ff6a18" stopOpacity="0" />
            <stop offset="65%" stopColor="#ff6a18" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ff9b42" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="aiTraceBlueL" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1e9bff" stopOpacity="0" />
            <stop offset="60%" stopColor="#1e9bff" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#65d4ff" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="aiTraceBlueR" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#1e9bff" stopOpacity="0" />
            <stop offset="60%" stopColor="#1e9bff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#6ad9ff" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="aiTraceOrangeR" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#ff6a18" stopOpacity="0" />
            <stop offset="65%" stopColor="#ff6a18" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#ffaa55" stopOpacity="0.75" />
          </linearGradient>
        </defs>

        {/* Left traces */}
        <path d="M40 245 H175 L205 275 H290" stroke="url(#aiTraceOrangeL)" strokeWidth="1" />
        <path d="M12 260 H148 L170 282 H265" stroke="url(#aiTraceOrangeL)" strokeWidth="0.7" opacity="0.65" />
        <path d="M88 334 H210 L232 356 H288" stroke="url(#aiTraceBlueL)" strokeWidth="0.9" />
        <path d="M22 390 H164 L188 366 H276" stroke="url(#aiTraceBlueL)" strokeWidth="1" opacity="0.8" />
        <path d="M62 418 H192 L212 438 H282" stroke="url(#aiTraceOrangeL)" strokeWidth="0.7" opacity="0.55" />
        <path d="M110 538 H220 L250 508 H310" stroke="url(#aiTraceBlueL)" strokeWidth="0.8" opacity="0.6" />

        {/* Left circuit terminal dots */}
        <circle cx="175" cy="245" r="2" fill="#ff8f3a" opacity="0.7" />
        <circle cx="148" cy="260" r="1.6" fill="#ff7320" opacity="0.55" />
        <circle cx="164" cy="390" r="2" fill="#4ec3ff" opacity="0.75" />
        <circle cx="210" cy="334" r="1.8" fill="#52c8ff" opacity="0.65" />
        <circle cx="220" cy="538" r="1.8" fill="#3daaff" opacity="0.55" />

        {/* Right traces */}
        <path d="M880 180 H742 L714 208 H640" stroke="url(#aiTraceBlueR)" strokeWidth="0.9" opacity="0.7" />
        <path d="M895 292 H765 L736 321 H644" stroke="url(#aiTraceOrangeR)" strokeWidth="0.9" opacity="0.75" />
        <path d="M908 358 H748 L722 384 H628" stroke="url(#aiTraceBlueR)" strokeWidth="1.1" />
        <path d="M852 386 H760 L738 408 H642" stroke="url(#aiTraceBlueR)" strokeWidth="0.75" opacity="0.7" />
        <path d="M885 456 H758 L730 428 H650" stroke="url(#aiTraceOrangeR)" strokeWidth="0.85" opacity="0.68" />
        <path d="M842 488 H740 L712 516 H618" stroke="url(#aiTraceBlueR)" strokeWidth="0.8" opacity="0.6" />

        {/* Right circuit terminal dots */}
        <circle cx="742" cy="180" r="2" fill="#54cbff" opacity="0.75" />
        <circle cx="765" cy="292" r="2" fill="#ff8d38" opacity="0.72" />
        <circle cx="748" cy="358" r="2.3" fill="#63d6ff" opacity="0.85" />
        <circle cx="758" cy="456" r="1.8" fill="#ff7b24" opacity="0.62" />
        <circle cx="740" cy="488" r="2" fill="#46bdff" opacity="0.65" />

        {/* Delicate technical crosshair markers */}
        <g stroke="#6ed4ff" strokeWidth="1" opacity="0.55">
          <path d="M620 568 h10 M625 563 v10" />
          <path d="M294 128 h8 M298 124 v8" stroke="#ff9540" />
          <path d="M778 242 h8 M782 238 v8" />
        </g>

        {/* Outer faint guide circles */}
        <circle cx="460" cy="340" r="268" stroke="#3aa8ff" strokeWidth="0.6" strokeDasharray="3 9" opacity="0.22" />
        <circle cx="460" cy="340" r="292" stroke="#ff7a28" strokeWidth="0.5" strokeDasharray="18 22 4 14" opacity="0.18" />
      </svg>

        {/* 3D WebGL scene */}
        <div ref={mountRef} className="ai-core-webgl" aria-hidden="true" />

        {/* STATUS LABEL 1: AI CORE v2.4 */}
        <motion.div
          className="ai-hud-label ai-core-label"
          animate={reduceCardMotion ? { opacity: 1 } : { opacity: [0.78, 1, 0.78] }}
          transition={{ duration: 3.4, repeat: reduceCardMotion ? 0 : Infinity, ease: "easeInOut" }}
        >
          <strong>AI CORE v2.4</strong>
          <span className="ai-hud-sub">
            <i className="ai-status-dot ai-dot-blue" />
            ONLINE
          </span>
          <span className="ai-hud-bar" aria-hidden="true">
            <i />
          </span>
        </motion.div>

        {/* STATUS LABEL 2: AGENT STATUS */}
        <div className="ai-hud-label ai-agent-label">
          <strong>AGENT STATUS</strong>
          <span className="ai-hud-sub ai-hud-sub--green">
            <i className="ai-status-dot ai-dot-green" />
            ACTIVE
          </span>
        </div>

        {/* STATUS LABEL 3: AUTOMATION 99.9% */}
        <div className="ai-hud-label ai-uptime-label">
          <strong>AUTOMATION</strong>
          <small>99.9% UPTIME</small>
        </div>
      </div>

      {/* CARD 1: New lead captured (Upper-left perimeter) */}
      <div className="ai-orbit-card-slot ai-orbit-card-slot--lead">
        <motion.div
          className="ai-orbit-card ai-orbit-card--lead"
          initial={reduceCardMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
          animate={reduceCardMotion ? { opacity: 1, scale: 1, y: 0 } : { opacity: 1, scale: 1, y: [0, -7, 0] }}
          transition={{
            opacity: { duration: 0.85, ease: "easeOut" },
            scale: { duration: 0.85, ease: "easeOut" },
            y: { duration: 5.4, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <div className="ai-card-heading">
            <div className="ai-card-icon ai-orange">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="3.4" />
                <path d="M5 19.5c0-3.6 3-5.8 7-5.8s7 2.2 7 5.8" />
              </svg>
            </div>
            <div className="ai-card-copy">
              <strong>New lead captured</strong>
              <small>Meta Ads · Just now</small>
            </div>
          </div>

          <div className="ai-card-profile">
            <div className="ai-avatar ai-avatar--sarah" aria-hidden="true">S</div>
            <div className="ai-card-copy">
              <strong>Sarah M.</strong>
              <small>sarah@company.com</small>
            </div>
            <span className="ai-card-tag ai-orange-tag">New</span>
          </div>
        </motion.div>
      </div>

      {/* CARD 2: Meeting booked (Right perimeter) */}
      <div className="ai-orbit-card-slot ai-orbit-card-slot--meeting">
        <motion.div
          className="ai-orbit-card ai-orbit-card--meeting"
          initial={reduceCardMotion ? false : { opacity: 0, scale: 0.94, y: 14 }}
          animate={reduceCardMotion ? { opacity: 1, scale: 1, y: 0 } : { opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{
            opacity: { duration: 0.85, delay: 0.16, ease: "easeOut" },
            scale: { duration: 0.85, delay: 0.16, ease: "easeOut" },
            y: { duration: 6.0, repeat: Infinity, ease: "easeInOut", delay: 0.9 },
          }}
        >
          <div className="ai-card-heading">
            <div className="ai-card-icon ai-blue">
              <svg viewBox="0 0 24 24" fill="none">
                <rect x="3" y="5" width="18" height="16" rx="2.2" />
                <path d="M7.5 3v4M16.5 3v4M3 10h18" />
                <path d="M8 14h2M14 14h2M8 17.5h2" />
              </svg>
            </div>
            <div className="ai-card-copy">
              <strong>Meeting booked</strong>
              <small>Tomorrow · 10:00 AM</small>
            </div>
          </div>

          <div className="ai-card-profile">
            <div className="ai-avatar ai-avatar--alex" aria-hidden="true">A</div>
            <div className="ai-card-copy">
              <small className="ai-profile-inline">with Alex · Google Meet</small>
            </div>
            <span className="ai-card-tag ai-blue-tag">Confirmed</span>
          </div>
        </motion.div>
      </div>

      {/* CARD 3: CRM updated (Lower-left perimeter) */}
      <div className="ai-orbit-card-slot ai-orbit-card-slot--crm">
        <motion.div
          className="ai-orbit-card ai-orbit-card--crm"
          initial={reduceCardMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
          animate={reduceCardMotion ? { opacity: 1, scale: 1, y: 0 } : { opacity: 1, scale: 1, y: [0, -6, 0] }}
          transition={{
            opacity: { duration: 0.85, delay: 0.32, ease: "easeOut" },
            scale: { duration: 0.85, delay: 0.32, ease: "easeOut" },
            y: { duration: 4.9, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
          }}
        >
          <div className="ai-card-heading">
            <div className="ai-card-icon ai-blue">
              <svg viewBox="0 0 24 24" fill="none">
                <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
                <path d="M4.5 5.5v4.4c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V5.5" />
                <path d="M4.5 9.9v4.4c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V9.9" />
                <path d="M4.5 14.3v4.2c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-4.2" />
              </svg>
            </div>
            <div className="ai-card-copy">
              <strong>CRM updated</strong>
              <small>HubSpot · 2 min ago</small>
            </div>
          </div>

          <div className="ai-crm-rows">
            <div className="ai-card-status-row">
              <span className="ai-green-check" aria-hidden="true">✓</span>
              <span>Contact added</span>
              <span className="ai-check-right" aria-hidden="true">✓</span>
            </div>
            <div className="ai-card-status-row">
              <span className="ai-green-check" aria-hidden="true">✓</span>
              <span>Deal stage: Qualified</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
