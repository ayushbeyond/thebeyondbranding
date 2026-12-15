// AURAKIYA interactive 3D "A" monogram (ember brushed-metal look-dev, ported from the render studio)
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Shape, ExtrudeGeometry, MeshPhysicalMaterial,
  MeshBasicMaterial, PlaneGeometry, Color, PMREMGenerator, CanvasTexture, ClampToEdgeWrapping,
  DirectionalLight, SpotLight, PointLight, AmbientLight, ACESFilmicToneMapping, SRGBColorSpace, Box3, Vector3, MathUtils
} from 'three';

const OUTER_A = [[285,306],[418,492],[372,492],[285,370],[198,492],[152,492]];
const RIDGE = [[206,492],[241,446],[253,459],[269,440],[282,454],[308,416],[370,492],[357,492],[310,441],[305,455],[298,448],[283,473],[269,462],[253,474],[241,464],[213,492]];

export function mountA(el, opts = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia('(max-width: 900px)').matches;
  let renderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!opts.preserve });
  } catch (e) { return null; }
  const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.outputColorSpace = SRGBColorSpace;
  el.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 8.4);

  // ── radial brushed-metal maps ──
  const S = small ? 512 : 768, H = S / 2;
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = S; return c; };
  const rc = mk(), bc = mk(), ac = mk();
  const r = rc.getContext('2d'), b = bc.getContext('2d'), a = ac.getContext('2d');
  r.fillStyle = b.fillStyle = '#808080'; r.fillRect(0, 0, S, S); b.fillRect(0, 0, S, S);
  const rays = small ? 1400 : 2200;
  for (let i = 0; i < rays; i++) {
    const ang = (i / rays) * Math.PI * 2 + (Math.random() - .5) * .004, inner = Math.random() * 10, outer = H * 1.48;
    const al = .14 + Math.random() * .22, v = 92 + Math.random() * 120 | 0, bv = 78 + Math.random() * 140 | 0;
    const x0 = H + Math.cos(ang) * inner, y0 = H + Math.sin(ang) * inner, x1 = H + Math.cos(ang) * outer, y1 = H + Math.sin(ang) * outer;
    r.strokeStyle = `rgba(${v},${v},${v},${al})`; r.lineWidth = .55 + Math.random(); r.beginPath(); r.moveTo(x0, y0); r.lineTo(x1, y1); r.stroke();
    b.strokeStyle = `rgba(${bv},${bv},${bv},${al * .9})`; b.lineWidth = .5 + Math.random() * .9; b.beginPath(); b.moveTo(x0, y0); b.lineTo(x1, y1); b.stroke();
  }
  const img = a.createImageData(S, S), d = img.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = x - H, dy = y - H, dist = Math.hypot(dx, dy) + 1e-5, k = (y * S + x) * 4;
    d[k] = ((-dy / dist) * .5 + .5) * 255; d[k + 1] = ((dx / dist) * .5 + .5) * 255; d[k + 2] = Math.min(1, dist / 6) * 255; d[k + 3] = 255;
  }
  a.putImageData(img, 0, 0);
  const tex = c => { const t = new CanvasTexture(c); t.wrapS = t.wrapT = ClampToEdgeWrapping; t.anisotropy = 8; return t; };
  const roughnessMap = tex(rc), bumpMap = tex(bc), anisotropyMap = tex(ac);

  // ── ember studio environment ──
  const pmrem = new PMREMGenerator(renderer);
  const env = new Scene(); env.background = new Color(0x040202);
  const box = (c, i, p, s) => { const m = new Mesh(new PlaneGeometry(s[0], s[1]), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(i), side: 2 })); m.position.set(...p); m.lookAt(0, 0, 0); env.add(m); };
  box('#ff5510', 6.8, [-8, -3, 6], [10, 9]); box('#ff8f3a', 5.2, [9, 4, 4], [7.5, 12]); box('#ff4808', 4.6, [0, -9, 5], [14, 5.5]);
  box('#ffd6ad', 7.2, [-6, 8, -4], [10, 2]); box('#ff9d52', 4.2, [6, -6, -5], [9, 2.6]); box('#050303', 1, [0, 1.5, 9.5], [9, 9]);
  scene.environment = pmrem.fromScene(env, .035).texture;

  const key = new DirectionalLight(0xff5510, 3.6); key.position.set(-5.5, -2.6, 5.5);
  const rimA = new SpotLight(0xff8f3a, 24, 26, Math.PI / 3.2, .7, 1.5); rimA.position.set(6.5, 4.5, -2.5);
  const rimB = new SpotLight(0xffd6ad, 13, 26, Math.PI / 3.5, .8, 1.5); rimB.position.set(-5.5, 6.5, -3.5);
  const rimC = new PointLight(0xff4500, 8, 18, 1.6); rimC.position.set(3.5, -5, 3.5);
  scene.add(key, rimA, rimB, rimC, new AmbientLight(0x2a0d05, .24));

  const metal = new MeshPhysicalMaterial({ color: 0x181718, metalness: .96, roughness: .26, roughnessMap, bumpMap, bumpScale: .011, anisotropy: 1, anisotropyMap, clearcoat: .22, clearcoatRoughness: .2, envMapIntensity: 1.5 });
  const copper = new MeshPhysicalMaterial({ color: 0xe0581c, metalness: .95, roughness: .22, roughnessMap, bumpMap, bumpScale: .008, anisotropy: .85, anisotropyMap, clearcoat: .35, clearcoatRoughness: .16, envMapIntensity: 1.45 });

  // ── geometry ──
  const sc = 4 / 266, depth = .56;
  const shape = pts => { const s = new Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return s; };
  const extrude = (pts, bevel, segs, mat) => {
    const g = new ExtrudeGeometry(shape(pts), { depth: depth / sc, bevelEnabled: true, bevelThickness: bevel / sc, bevelSize: bevel / sc, bevelSegments: segs, curveSegments: 8 });
    g.scale(sc, -sc, sc); g.translate(0, 0, -depth / 2); return new Mesh(g, mat);
  };
  const root = new Group();
  const outer = extrude(OUTER_A, .065, 8, metal), ridge = extrude(RIDGE, .016, 4, copper);
  root.add(outer, ridge);
  const bb = new Box3().setFromObject(root), c = new Vector3(), sz = new Vector3(); bb.getCenter(c); bb.getSize(sz);
  const span = Math.max(sz.x, sz.y), ox = 285 * sc - c.x, oy = -420 * sc - c.y;
  [outer, ridge].forEach(m => {
    m.geometry.translate(-c.x, -c.y, -c.z);
    const p = m.geometry.attributes.position, uv = m.geometry.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - ox) / span + .5, (p.getY(i) - oy) / span + .5);
    uv.needsUpdate = true; m.geometry.computeVertexNormals();
  });
  ridge.position.z = .02;
  const pivot = new Group(); pivot.add(root); scene.add(pivot);

  // ── sizing ──
  function size() {
    const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); renderer.domElement.style.width = w + 'px'; renderer.domElement.style.height = h + 'px';
    camera.aspect = w / h;
    // fit the A (≈4 × 2.8 units) inside the box with margin
    const fitH = 4.1, fitW = 5.3, vFov = MathUtils.degToRad(camera.fov);
    const distH = fitH / (2 * Math.tan(vFov / 2)), distW = fitW / (2 * Math.tan(vFov / 2) * camera.aspect);
    camera.position.z = Math.max(distH, distW);
    camera.updateProjectionMatrix();
  }
  size(); addEventListener('resize', size);

  // ── interaction ──
  const st = { px: 0, py: 0, sx: 0, sy: 0, spin: 0, spinV: 0, intro: 0 };
  const onMove = (x, y) => { const rr = el.getBoundingClientRect(); st.px = MathUtils.clamp(((x - rr.left) / rr.width) * 2 - 1, -1.4, 1.4); st.py = MathUtils.clamp(((y - rr.top) / rr.height) * 2 - 1, -1.4, 1.4); };
  addEventListener('pointermove', e => onMove(e.clientX, e.clientY), { passive: true });
  el.addEventListener('pointerdown', () => { st.spinV += 0.22; });   // tap / click: a quick turn
  let running = !reduce, visible = true, t0 = performance.now();
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !reduce) loop(); }, { threshold: 0 }).observe(el);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !reduce) loop(); });

  let raf = 0;
  function frame(now) {
    const t = (now - t0) / 1000;
    st.intro = Math.min(1, t / 1.8); const e = 1 - Math.pow(1 - st.intro, 3);
    st.sx += (st.px - st.sx) * .06; st.sy += (st.py - st.sy) * .06;
    st.spin += st.spinV; st.spinV *= .94;
    pivot.rotation.y = (-0.34 - (1 - e) * 1.1) + st.sx * .38 + Math.sin(t * .55) * .04 + st.spin;
    pivot.rotation.x = .12 + st.sy * .22 + Math.cos(t * .45) * .025;
    pivot.position.y = Math.sin(t * .9) * .06 - (1 - e) * .5;
    pivot.scale.setScalar(.86 + .14 * e);
    renderer.render(scene, camera);
  }
  function loop() { cancelAnimationFrame(raf); const step = now => { if (!visible || document.hidden) return; frame(now); raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); }
  if (reduce) { t0 = performance.now() - 5000; frame(performance.now()); } else loop();
  el.classList.add('live');
  return { renderer, frame };
}
