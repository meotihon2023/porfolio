import * as THREE from "three";

export type Rect = { x: number; y: number; w: number; h: number };

const TWO_PI = Math.PI * 2;
const FOV = 35;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
export const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Scroll beats, as fractions of the stage's scroll distance. */
export const BEAT = { nameOut: 0.3, land: 0.46, step: 0.045, flight: 0.2, landed: 0.9 };

const vertex = /* glsl */ `
  uniform float uAngle, uArc, uRadius, uHeight, uWave, uTwist, uLand, uSide, uHover;
  uniform vec2 uTilt;
  uniform vec4 uSlot;
  uniform mat4 uRing;
  varying vec2 vUv;
  varying vec3 vPos, vNormal3;

  vec3 place(vec2 at) {
    vec2 q = at - .5;

    // Pose 1: a strip bent around a tilted, waving ring.
    float a = uAngle + q.x * uArc;
    vec3 n = vec3(sin(a), 0., cos(a));
    float tw = uTwist * sin(a + .9);
    vec3 up = vec3(0., cos(tw), 0.) + n * sin(tw);
    vec3 ring = n * uRadius + vec3(0., uWave * sin(2. * a + .6), 0.) + up * q.y * uHeight;
    ring = (uRing * vec4(ring, 1.)).xyz;

    // Pose 2: flat in its grid slot, in CSS pixels.
    vec3 flat_ = vec3(uSlot.xy + q * uSlot.zw * (1. + .035 * uHover), 0.);
    flat_.z += uHover * (26. + dot(q, uTilt) * 130.);

    // One edge leaves first, so the plate peels off the ribbon.
    float lag = mix(at.x, 1. - at.x, step(0., uSide));
    float t = clamp(uLand * 1.35 - lag * .35, 0., 1.);
    t = t * t * t * (t * (t * 6. - 15.) + 10.);
    vec3 p = mix(ring, flat_, t);
    p.z += sin(t * 3.14159) * 90.;
    return p;
  }

  void main() {
    vUv = uv;
    vec3 p = place(uv);
    // Smooth normal from neighbours, so the gloss does not show facets.
    vec2 e = vec2(.01, 0.);
    vNormal3 = normalize(cross(place(uv + e.xy) - place(uv - e.xy), place(uv + e.yx) - place(uv - e.yx)));
    vPos = p;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  }
`;

const fragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec2 uBeam;
  uniform vec2 uSize;
  uniform float uLand, uCorner, uDpr;
  varying vec2 vUv;
  varying vec3 vPos, vNormal3;

  // Honeycomb of retroreflective sign sheeting.
  float hexEdge(vec2 p) {
    const vec2 s = vec2(1., 1.7320508);
    vec4 c = floor(vec4(p, p - vec2(.5, 1.)) / s.xyxy) + .5;
    vec4 h = vec4(p - c.xy * s, p - (c.zw + .5) * s);
    vec2 k = abs(dot(h.xy, h.xy) < dot(h.zw, h.zw) ? h.xy : h.zw);
    return .5 - max(dot(k, s * .5), k.x);
  }

  void main() {
    vec2 px = (vUv - .5) * uSize;
    vec2 d = abs(px) - uSize * .5 + uCorner;
    float sd = length(max(d, 0.)) + min(max(d.x, d.y), 0.) - uCorner;
    float aa = max(fwidth(sd), .0001);
    float alpha = 1. - smoothstep(-aa, 0., sd);
    if (alpha < .02) discard;

    vec3 view = normalize(cameraPosition - vPos);
    vec3 n = normalize(vNormal3) * (gl_FrontFacing ? 1. : -1.);
    float ring = 1. - uLand;

    vec3 col;
    if (gl_FrontFacing) {
      col = texture2D(uMap, vUv).rgb;
    } else {
      // The back of the sign is road hatching.
      float s = (px.x + px.y * .7) / (uSize.y * .13);
      float w = fwidth(s);
      float tri = abs(fract(s) - .5) * 2.;
      float line = smoothstep(.5 - w, .5 + w, tri);
      line = mix(line, .5, clamp(w * 1.2 - .3, 0., 1.));
      col = mix(vec3(.020, .149, .533), vec3(.922, .941, .976), line);
    }

    // Key light beside the viewer. Shadows fall towards the page's deep blue
    // instead of grey, so colours stay clean as they turn away.
    float key = dot(n, normalize(vec3(.35, -.05, .9)));
    float dark = (1. - smoothstep(-.1, .7, key)) * ring;
    col = mix(col, col * vec3(.38, .46, .74), dark * (gl_FrontFacing ? .7 : .55));

    // A long softbox mirrored in the curve.
    vec3 r = reflect(-view, n);
    float box = smoothstep(.10, .34, r.y) * (1. - smoothstep(.44, .80, r.y)) * smoothstep(-.5, .5, r.x);
    float fresnel = pow(1. - max(dot(n, view), 0.), 4.);
    col = mix(col, vec3(1.), ring * (box * .20 + fresnel * .22) * (gl_FrontFacing ? 1. : .35));

    // The pointer is a headlight: sheeting glows where the beam lands.
    vec2 frag = gl_FragCoord.xy / uDpr;
    float beam = exp(-dot(frag - uBeam, frag - uBeam) / 42000.);
    float cell = hexEdge(px / 9.);
    float hw = fwidth(cell);
    float comb = smoothstep(.03 - hw, .07 + hw, cell);
    col += beam * (.04 + .10 * comb) * (1. - .55 * uLand);

    gl_FragColor = vec4(col, alpha);
  }
`;

/** Soft shadow under a landed plate: a blurred box, tinted deep blue. */
const shadowFragment = /* glsl */ `
  uniform vec2 uSize, uFrame;
  uniform float uAlpha;
  varying vec2 vUv;
  void main() {
    vec2 px = abs(vUv - .5) * uFrame;
    float blur = uSize.x * .09;
    vec2 edge = 1. - smoothstep(uSize * .5 - blur, uSize * .5 + blur * .9, px);
    gl_FragColor = vec4(.012, .075, .33, edge.x * edge.y * uAlpha);
  }
`;
const shadowVertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }
`;

export type Ribbon = {
  /**
   * `room` is the free band, in pixels from the top, that the resting ribbon
   * has to itself. It keeps the ribbon off the headline on short screens.
   */
  resize(w: number, h: number, dpr: number, slots: Rect[], room?: [number, number]): void;
  /** Returns true while something is still moving. */
  frame(now: number, target: number, pointer: { x: number; y: number }): boolean;
  progress(): number;
  hover(index: number, x: number, y: number): void;
  dispose(): void;
};

/**
 * "stage" plays the full sequence and lands in the slots; "loop" keeps the
 * ribbon whole and turns it with the scroll position.
 */
export function createRibbon(
  canvas: HTMLCanvasElement,
  art: HTMLCanvasElement[],
  mode: "stage" | "loop" = "stage",
): Ribbon {
  const loop = mode === "loop";
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setClearColor(0, 0);
  // Plates are already in sRGB; pass their colours straight through.
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 10, 9000);
  const geometry = new THREE.PlaneGeometry(1, 1, 40, 4);
  // The landing set and its duplicates leave the ring separately.
  const ringMain = new THREE.Matrix4();
  const ringExtra = new THREE.Matrix4();
  const beam = new THREE.Vector2(-9999, -9999);
  const dprU = { value: 1 };

  const textures = art.map((source) => {
    const t = new THREE.CanvasTexture(source);
    t.colorSpace = THREE.NoColorSpace;
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    return t;
  });

  // Every project appears twice around the ring; the first set lands.
  const n = art.length;
  const count = n * 2;
  const step = TWO_PI / count;
  const cards = Array.from({ length: count }, (_, i) => {
    const material = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      side: THREE.DoubleSide,
      alphaToCoverage: true,
      uniforms: {
        uMap: { value: textures[i % n] },
        uAngle: { value: 0 },
        uArc: { value: step * 0.965 },
        uRadius: { value: 1 },
        uHeight: { value: 1 },
        uWave: { value: 0 },
        uTwist: { value: 0 },
        uLand: { value: 0 },
        uSide: { value: i % 3 === 0 ? -1 : 1 },
        uHover: { value: 0 },
        uTilt: { value: new THREE.Vector2() },
        uSlot: { value: new THREE.Vector4(0, 0, 1, 1) },
        uRing: { value: i < n ? ringMain : ringExtra },
        uSize: { value: new THREE.Vector2(1, 1) },
        uCorner: { value: 10 },
        uBeam: { value: beam },
        uDpr: dprU,
      },
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    scene.add(mesh);
    return { mesh, u: material.uniforms, main: i < n, hover: 0 };
  });

  const shadows = loop
    ? []
    : art.map(() => {
        const material = new THREE.ShaderMaterial({
          vertexShader: shadowVertex,
          fragmentShader: shadowFragment,
          transparent: true,
          depthWrite: false,
          uniforms: {
            uSize: { value: new THREE.Vector2(1, 1) },
            uFrame: { value: new THREE.Vector2(1, 1) },
            uAlpha: { value: 0 },
          },
        });
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);
        return { mesh, u: material.uniforms };
      });

  let W = 1;
  let H = 1;
  let rest: [number, number] = [0, 1];
  let camZ = 1;
  let p = -1;
  let start = 0;
  let last = 0;
  let hoverIndex = -1;
  const lean = { x: 0, y: 0 };
  const euler = new THREE.Euler();
  const quat = new THREE.Quaternion();
  const pos = new THREE.Vector3();
  const one = new THREE.Vector3(1, 1, 1);

  return {
    progress: () => Math.max(0, p),

    hover(index, x, y) {
      hoverIndex = index;
      if (index >= 0) cards[index].u.uTilt.value.set(x, y);
    },

    resize(w, h, dpr, slots, room = [0, h]) {
      W = w;
      H = h;
      rest = room;
      dprU.value = dpr;
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      // At z = 0 one unit is one CSS pixel, so slots map straight to the DOM.
      camZ = h / 2 / Math.tan(THREE.MathUtils.degToRad(FOV / 2));
      camera.position.z = camZ;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      slots.forEach((r, i) => {
        const x = r.x + r.w / 2 - w / 2;
        const y = h / 2 - r.y - r.h / 2;
        cards[i].u.uSlot.value.set(x, y, r.w, r.h);
        const { mesh, u } = shadows[i];
        mesh.position.set(x, y - r.h * 0.07, -2);
        mesh.scale.set(r.w * 1.3, r.h * 1.4, 1);
        u.uFrame.value.set(r.w * 1.3, r.h * 1.4);
        u.uSize.value.set(r.w * 0.97, r.h * 0.97);
      });
    },

    frame(now, target, pointer) {
      if (!start) start = now;
      const dt = Math.min(50, now - (last || now));
      last = now;
      const k = 1 - Math.exp(-dt / 110);
      if (p < 0) p = target;
      p += (target - p) * k;
      if (Math.abs(target - p) < 0.0002) p = target;

      const inside = pointer.x >= 0;
      const lx = inside ? pointer.x / W - 0.5 : 0;
      const ly = inside ? pointer.y / H - 0.5 : 0;
      lean.x += (lx - lean.x) * k * 0.6;
      lean.y += (ly - lean.y) * k * 0.6;
      beam.set(inside ? pointer.x : -9999, inside ? H - pointer.y : -9999);

      // One entrance: the ribbon spins up and settles.
      const intro = clamp((now - start) / 2600);
      const settle = 1 - (1 - intro) ** 4;

      const tall = !loop && W < H * 0.85;
      const near = loop ? 0 : ease(span(p, 0.02, 0.4));
      const away = loop ? 0 : ease(span(p, BEAT.land, 0.8));

      // At rest the ribbon stands about as tall as its radius.
      const full = tall ? W * 0.46 : loop ? Math.min(W * 0.36, H * 0.6) : Math.min(W * 0.27, H * 0.5);
      const resting = loop ? full : Math.min(full, (rest[1] - rest[0]) * 1.04);
      const R = mix(resting, full * (tall ? 1.6 : 1.5), near) * mix(0.8, 1, settle);
      const height = (R * step * 0.965) / 1.6;

      pos.set(
        loop ? 0 : mix(tall ? W * 0.06 : W * 0.2, 0, near),
        loop ? 0 : mix(H / 2 - (rest[0] + rest[1]) / 2, 0, near),
        mix(-R * 0.5, tall ? -R * 0.2 : -R * 0.05, near),
      );
      euler.set(
        mix(0.42, tall ? 0.5 : 0.3, near) + lean.y * 0.22,
        lean.x * 0.3,
        mix(tall ? -0.3 : -0.36, tall ? 0.3 : 0.1, near),
      );
      ringMain.compose(pos, quat.setFromEuler(euler), one);
      pos.y -= away * H * 1.5;
      ringExtra.compose(pos, quat, one);

      // One and a bit turns, ending with the landing set at the front.
      const turn = 1 - (1 - span(p, 0, BEAT.land + 0.08)) ** 1.6;
      const spin = loop
        ? p * TWO_PI * 0.6 - (1 - settle) * 1.6
        : -TWO_PI * 1.08 * (1 - turn) - (1 - settle) * 3.4;

      let moving = p !== target || intro < 1;
      if (Math.abs(lx - lean.x) + Math.abs(ly - lean.y) > 0.001) moving = true;

      cards.forEach((card, i) => {
        const { u } = card;
        u.uAngle.value = spin + (i - (n - 1) / 2) * step;
        u.uArc.value = step * 0.965 * mix(0.25, 1, settle);
        u.uRadius.value = R;
        u.uHeight.value = height;
        u.uWave.value = R * mix(0.13, 0.1, near);
        u.uTwist.value = mix(0.5, 0.18, near);

        const at = BEAT.land + (i % n) * BEAT.step;
        const land = card.main && !loop ? span(p, at, at + BEAT.flight) : 0;
        u.uLand.value = land;

        if (i < shadows.length) {
          shadows[i].u.uAlpha.value = 0.55 * ease(span(land, 0.7, 1));
          shadows[i].mesh.visible = land > 0.7;
        }

        const want = card.main && i === hoverIndex && land === 1 ? 1 : 0;
        card.hover += (want - card.hover) * k;
        if (Math.abs(want - card.hover) < 0.002) card.hover = want;
        else moving = true;
        u.uHover.value = card.hover;

        const slot = u.uSlot.value as THREE.Vector4;
        u.uSize.value.set(mix(R * step * 0.965, slot.z, land), mix(height, slot.w, land));
        u.uCorner.value = mix(height * 0.06, slot.w * 0.045, land);
        card.mesh.visible = card.main || away < 1;
      });

      renderer.render(scene, camera);
      return moving;
    },

    dispose() {
      textures.forEach((t) => t.dispose());
      cards.forEach((c) => (c.mesh.material as THREE.Material).dispose());
      shadows.forEach((c) => (c.mesh.material as THREE.Material).dispose());
      geometry.dispose();
      renderer.dispose();
    },
  };
}
