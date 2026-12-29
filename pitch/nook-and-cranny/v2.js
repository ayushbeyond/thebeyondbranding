(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, touch = matchMedia('(hover:none)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v) };
gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });
if (calm) document.body.classList.add('calm');

/* ---------- smooth scroll ---------- */
let lenis;
if (!calm && !touch) { lenis = new Lenis({ lerp: .09 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0) }
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (!t) return; e.preventDefault();
  const off = t.id === 'card' ? innerHeight * (t.offsetHeight / innerHeight - 1) * .84 : 0, y = t.getBoundingClientRect().top + scrollY + (calm ? 0 : off);
  lenis ? lenis.scrollTo(y, { duration: 1.6 }) : scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' }) }));

/* ---------- the trip: one shader, two of their photos ----------
   mask.r = hand and bagel, mask.g = the real hole in the bagel */
const cv = $('#gl'), gl = cv.getContext('webgl', { antialias: false, alpha: false });
const T = { p: 0, iris: 0, mx: 0, my: 0, dim: 0, gz: 0 };
const HOLE = [.5382, .5639];
let U = {}, tex = {}, ready = false, seen = true;
const vs = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const fs = `precision highp float;
uniform vec2 R,A,H,PS,GS,M;uniform float Z,iris,dim,gz,time,open,blur;uniform sampler2D P,K,G,W;
float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
 vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 d=p-A;
 vec2 uv=H+(d+M*10.)/(PS*Z);
 vec3 c=vec3(0.);float w=0.;float j=n(p)*.8;
 for(int i=0;i<8;i++){float s=1.-blur*(float(i)+j)/8.;c+=texture2D(P,H+(uv-H)*s).rgb;w+=1.;}c/=w;
 vec4 k=texture2D(K,uv);
 vec2 tuv=(A+d/pow(Z,.55)-M*16.)/R;
 vec4 t=texture2D(W,tuv);
 float inT=step(0.,tuv.x)*step(tuv.x,1.)*step(0.,tuv.y)*step(tuv.y,1.);
 float am=clamp(t.r-t.g,0.,1.);c=mix(c,vec3(.984,.965,.871),t.g*inT*(1.-k.r)*open);
 vec2 g=vec2(.5,.60)+(p-R*.5-M*22.)/(GS*gz);
 vec3 gc=texture2D(G,clamp(g,0.,1.)).rgb;
 float fl=.96+.04*sin(time*2.1)*sin(time*3.7);gc*=fl*1.06;
 float e=smoothstep(.25,.75,k.g);float rim=smoothstep(.5,1.,k.g);
 gc=mix(gc*.25,gc,mix(rim,1.,smoothstep(2.,9.,Z)));
 c=mix(c,gc,e*open);
 c=mix(c,vec3(.984,.965,.871),am*inT*(1.-smoothstep(1.2,2.6,Z)));
 float full=smoothstep(14.,22.,Z);c=mix(c,gc,full);
 float v=length((p-R*.5)/R);c*=1.-v*v*.55;
 c=mix(c,c*vec3(.30,.22,.19),dim);
 c+=(n(p+fract(time)*91.)-.5)*.055;
 float r=length(d)/length(R);c=mix(c,vec3(.478,.118,.106),smoothstep(iris-.004,iris,r));
 gl_FragColor=vec4(c,1.);}`;
function sh(t, s) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o }
function mkTex(unit, src) { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); if (src) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); return t }
const img = s => new Promise((y, n) => { const i = new Image; i.onload = () => y(i); i.onerror = n; i.src = s });
const word = document.createElement('canvas');
let L = {};
function layout() {
  if (!gl) return;
  const w = cv.clientWidth, h = cv.clientHeight, q = Math.min(devicePixelRatio || 1, 1.75), port = w < h * .85;
  cv.width = w * q; cv.height = h * q; const W = cv.width, H = cv.height;
  const hr = 2160 / 1620, s0 = Math.max(W, H / hr) * (port ? 1.16 : 1), pw = s0, ph = s0 * hr;
  const ax = clamp(W * .5, pw * HOLE[0] - (pw - W) >= 0 ? Math.max(0, W - pw * (1 - HOLE[0])) : 0, pw * HOLE[0]);
  const ay = clamp(H * (port ? .5 : .46), Math.max(0, H - ph * (1 - HOLE[1])), ph * HOLE[1]);
  const g0 = Math.max(W, H * .75), hw = .047 * pw;
  L = { W, H, ax, ay, pw, ph, gw: g0, gh: g0 / .75, port, max: Math.hypot(W, H) / hw * 1.5 };
  word.width = W; word.height = H; const c = word.getContext('2d'); c.fillStyle = '#fff'; c.textBaseline = 'alphabetic';
  if (port) { const f = W * .345; c.font = `400 ${f}px NS`; c.textAlign = 'right'; c.fillText('nook', W * .965, ay - pw * .27); c.textAlign = 'center'; c.fillText('cranny', W * .5, ay + pw * .26 + f * .4) }
  else { const b = pw * .182, bl = pw * .206, f = Math.min((ax - bl) * .96 / 1.86, (W - ax - b) * .97 / 2.42, H * .42); c.font = `400 ${f}px NS`; c.textAlign = 'right'; c.fillText('nook', ax - bl, ay + f * .22); c.textAlign = 'left'; c.fillText('cranny', ax + b, ay + f * .22) }
  c.fillStyle = '#f00'; c.textAlign = 'center'; const af = pw * .075; c.font = `italic 400 ${af}px NS`; c.fillText('&', ax, ay + af * .3);
  gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, tex.W); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, word); gl.viewport(0, 0, W, H);
}
let sm = { x: 0, y: 0 };
function draw(t) {
  if (!ready || !seen) return;
  sm.x += (T.mx - sm.x) * .06; sm.y += (T.my - sm.y) * .06;
  const p = clamp(T.p), z = Math.exp(Math.pow(p, 1.25) * Math.log(L.max)), a = ss(0, .55, p), q = cv.width / cv.clientWidth;
  gl.uniform2f(U.R, L.W, L.H); gl.uniform2f(U.A, lerp(L.ax, L.W / 2, a), lerp(L.ay, L.H / 2, a)); gl.uniform2f(U.H, ...HOLE); gl.uniform2f(U.PS, L.pw, L.ph); gl.uniform2f(U.GS, L.gw, L.gh); gl.uniform2f(U.M, sm.x * q, sm.y * q);
  gl.uniform1f(U.Z, z); gl.uniform1f(U.iris, T.iris); gl.uniform1f(U.dim, T.dim); gl.uniform1f(U.gz, lerp(1.5, 1.08, ss(.1, 1, p)) + T.gz); gl.uniform1f(U.time, t % 100); gl.uniform1f(U.open, 1); gl.uniform1f(U.blur, .16 * ss(.05, .5, p));
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
async function trip() {
  if (!gl) { cv.style.display = 'none'; cv.insertAdjacentHTML('afterend', '<div class="fb" aria-hidden="true"><img src="ph/garden.webp" alt=""><i></i><img src="ph/hero.webp" alt=""><b><span>nook</span><em>&amp;</em><span>cranny</span></b></div>'); return }
  const [a, k, g] = await Promise.all([img('ph/hero.webp'), img('ph/mask.png'), img('ph/garden.webp'), document.fonts.load('400 100px NS', 'nook'), document.fonts.load('italic 400 100px NS', '&')]);
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  for (const u of ['R', 'A', 'H', 'PS', 'GS', 'M', 'Z', 'iris', 'dim', 'gz', 'time', 'open', 'blur', 'P', 'K', 'G', 'W']) U[u] = gl.getUniformLocation(pr, u);
  [['P', a], ['K', k], ['G', g], ['W', null]].forEach(([n, s], i) => { tex[n] = mkTex(i, s); gl.uniform1i(U[n], i) });
  layout(); ready = true; gsap.ticker.add(draw);
  new IntersectionObserver(e => seen = e[0].isIntersecting).observe(cv);
  let lw = innerWidth, lh = innerHeight; addEventListener('resize', () => { if (innerWidth === lw && Math.abs(innerHeight - lh) < 130 && touch) return; lw = innerWidth; lh = innerHeight; layout() });
}
addEventListener('pointermove', e => { if (e.pointerType !== 'touch') { T.mx = e.clientX / innerWidth * 2 - 1; T.my = e.clientY / innerHeight * 2 - 1 } }, { passive: true });

/* ---------- photo walk ---------- */
const walk = $('#walk'), W = [['live', -.33, .02, 'a'], ['plate', .34, -.12, ''], ['napkins', -.27, .16, 'c'], ['chefs', .32, .1, 'a'], ['soup', -.36, -.14, ''], ['bar', .3, .04, ''], ['dessert', -.3, .08, 'c'], ['place', .35, -.06, 'a']];
W.forEach(([n, , , c]) => { const i = new Image; i.src = `ph/${n}.webp`; i.alt = ''; i.className = c; walk.append(i) });
const last = new Image; last.src = 'ph/guests.webp'; last.alt = ''; walk.append(last);
const N = W.length;
function walkTo(t) { // t 0..1 moves the camera past every picture
  const cam = t * (N * 620 + 4500), wd = innerWidth, port = wd < innerHeight * .85;
  [...walk.children].forEach((el, i) => { const end = i === N, z = -3600 - i * 620 + cam + (end ? -900 : 0), zz = end ? Math.min(z, 0) : z;
    if (zz > 1000 || zz < -3600) { el.style.opacity = 0; return }
    const x = end ? 0 : W[i][1] * wd * (port ? .95 : 1.02), y = end ? 0 : W[i][2] * innerHeight * (port ? 1.7 : 1);
    el.style.transform = `translate3d(${x}px,${y}px,${zz}px) rotateY(${end ? 0 : (W[i][1] > 0 ? -1 : 1) * 16}deg)`;
    el.style.opacity = ss(-3500, -2300, zz) * (end ? 1 : 1 - ss(620, 960, zz)); el.style.zIndex = Math.round(zz + 4000) });
}

/* ---------- crayon ticks + bagel card ---------- */
const B = ['Plain', 'White sesame', 'Black sesame'], TP = ['Cucumber', 'Tomato', 'Red onion', 'Fresh strawberry', 'Pickled vegetables', 'Olives', 'Jalapeño', 'Caramelised onion', 'Sautéed mushroom'], SP = ['Cream cheese', 'Salted butter', 'Herbed butter', 'Basil pesto', 'Sun-dried tomato pesto', 'Hummus', 'Guacamole', 'Mixed berry compote', 'Strawberry compote'];
const S = { b: 2, t: [0, 7], s: 3 }, marks = ['M8 24 18 36 42 6', 'M6 20C12 26 14 32 18 37 24 24 32 12 44 4', 'M9 26 17 34C24 20 34 10 40 8'];
[B, TP, SP].forEach((arr, g) => arr.forEach((t, i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<i></i><span></span><svg viewBox="0 0 50 42" aria-hidden="true"><path pathLength="1" d="${marks[(i + g) % 3]}"/></svg>`; $('span', b).textContent = t;
  b.onclick = () => { if (g === 0) S.b = i; else if (g === 2) S.s = i; else S.t = S.t.includes(i) ? S.t.filter(x => x !== i) : [...S.t, i].slice(-3); card(); if (!calm) gsap.fromTo('#paper', { y: 3, scale: .997 }, { y: 0, scale: 1, duration: .4, ease: 'elastic.out(1,.4)' }) }; $('#g' + g).append(b) }));
function card() {
  [[0, i => i === S.b], [1, i => S.t.includes(i)], [2, i => i === S.s]].forEach(([g, f]) => $$('button', $('#g' + g)).forEach((b, i) => b.setAttribute('aria-pressed', f(i))));
  const n = $('#nm').value.trim(), t = S.t.map(i => TP[i].toLowerCase()), left = 3 - t.length;
  $('#say').textContent = left ? `${left} more topping${left > 1 ? 's' : ''}, take your time.` : `${n ? n + ', one' : 'One'} ${B[S.b].toLowerCase()} with ${SP[S.s].toLowerCase()}, ${t[0]}, ${t[1]} and ${t[2]}.`;
  $('#wa').href = 'https://wa.me/?text=' + encodeURIComponent(`Hi Nook & Cranny! ${n ? 'This is ' + n + '. ' : ''}One ${B[S.b].toLowerCase()} bagel please.\nSpread: ${SP[S.s]}\nToppings: ${S.t.map(i => TP[i]).join(', ') || 'none'}\nTotal: ₹320`);
}
$('#nm').oninput = card; $('#paper').onsubmit = e => e.preventDefault(); card();

/* ---------- counter ---------- */
// x,y = where the food is in the photo: each picture opens out of the last one's hole
const C = [['black', 'Seeded <em>bagels</em>', '₹320', 'live from the bagel bar', .45, .6], ['bomb', 'Mango <em>bombolone</em>', 'Seasonal', 'only when mangoes are good', .66, .54], ['marble', 'Marble <em>tea cake</em>', 'By the slice', 'baked in small batches', .5, .45], ['pesto', 'Pesto, <em>spooned</em>', '9 spreads', 'you choose, we build', .5, .4], ['dessert', 'Slow <em>dinners</em>', 'Five courses', 'plated in the garden', .5, .66]];
$('#counter .pin').innerHTML = C.map(([f, n, p, d], i) => `<article class="sl" style="z-index:${i}"><img src="ph/${f}.webp" alt="" ${i ? 'loading="lazy"' : ''}><h2>${n.replace(' <em>', '<br><em>')}</h2><p class="d"><span><b>${p}</b>${d}</span></p></article>`).join('');
$$('.sl img').forEach((im, i) => im.style.objectPosition = `${C[i][4] * 100}% ${C[i][5] * 100}%`);

/* ---------- scroll scenes ---------- */
function scenes() {
  const O = { trigger: '#trip', start: 'top top', end: 'bottom bottom', scrub: true };
  const tl = gsap.timeline({ scrollTrigger: O, defaults: { ease: 'none' } });
  if (!gl) tl.to('.fb img:last-of-type', { scale: 14, duration: 24, ease: 'power3.in' }, 0).to('.fb img:last-of-type', { opacity: 0, duration: 6, ease: 'power1.in' }, 17).to('.fb b', { opacity: 0, scale: 2.2, duration: 9, ease: 'power2.in' }, 0).fromTo('.fb img:first-child', { scale: 1.4 }, { scale: 1.05, duration: 27 }, 0).to('.fb i', { opacity: .72, duration: 9 }, 37);
  tl.to(T, { p: 1, duration: 27 }, 0).to('#hint', { autoAlpha: 0, duration: 3 }, 0);
  const s1 = new SplitText('#st1', { type: 'chars' }), s2 = new SplitText('#st2', { type: 'chars' }), s3 = new SplitText('#st3', { type: 'chars' });
  const come = (id, sp, at) => tl.set(id, { visibility: 'visible' }, at).from(sp.chars, { opacity: 0, scale: .2, filter: 'blur(12px)', duration: 4, stagger: { amount: 3, from: 'center' }, ease: 'power2.out' }, at);
  const go = (id, sp, at) => tl.to(sp.chars, { opacity: 0, scale: 2.4, duration: 3.5, stagger: { amount: 1.5, from: 'center' }, ease: 'power2.in' }, at).set(id, { visibility: 'hidden' }, at + 5);
  come('#st1', s1, 25); go('#st1', s1, 37);
  tl.to(T, { dim: 1, gz: .35, duration: 9 }, 37);
  const w = { t: 0 }; tl.to(w, { t: 1, duration: 52, onUpdate: () => walkTo(w.t) }, 40);
  come('#st2', s2, 46); go('#st2', s2, 66); come('#st3', s3, 82); tl.to({}, { duration: 9 }, 91);

  gsap.to('#prog', { strokeDashoffset: 0, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

  ScrollTrigger.create({ trigger: '#no', start: 'top 50px', end: 'bottom 50px', toggleClass: { targets: '#bar', className: 'on' } });
  // the bagel rolls down the list and crosses things out
  const li = $$('#no li span'), roll = $('#roll'), no = $('#no');
  const path = () => { const r = no.getBoundingClientRect(), rw = roll.offsetWidth, pts = [[r.width * .72, -rw * .2]]; li.forEach((s, i) => { const b = s.getBoundingClientRect(), y = b.top - r.top + b.height * .56 - rw * .46; const a = [b.left - r.left - rw * .5, y], z = [Math.min(b.right - r.left - rw * .45, r.width - rw * .7), y]; pts.push(a, z) }); pts.push([r.width + rw, r.height * .95]); return pts };
  let pts = path(); addEventListener('resize', () => pts = path());
  ScrollTrigger.create({ trigger: no, start: 'top 45%', end: 'bottom 75%', scrub: true, onUpdate: s => { const f = s.progress * (pts.length - 1), i = Math.min(pts.length - 2, f | 0), k = f - i, e = ss(0, 1, k), a = pts[i], b = pts[i + 1], hop = i % 2 === 0 ? Math.sin(k * Math.PI) * 46 : 0;
    const x = lerp(a[0], b[0], e), y = lerp(a[1], b[1], e) - hop; roll.style.transform = `translate3d(${x}px,${y}px,0) rotate(${x / roll.offsetWidth * 115}deg)`;
    li.forEach((el, n) => el.style.setProperty('--k', clamp(f - (n * 2 + 1)) === 0 ? 0 : ss(0, 1, clamp(f - (n * 2 + 1))))) } });
  gsap.from(li, { yPercent: 60, opacity: 0, stagger: .08, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '#no ul', start: 'top 80%' } });

  // counter: iris from the food
  const sl = $$('.sl'), ct = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#counter', start: 'top top', end: 'bottom bottom', scrub: true } });
  sl.forEach((s, i) => { const im = $('img', s), h = new SplitText($('h2', s), { type: 'lines', mask: 'lines', linesClass: 'ln' }), at = i * 10;
    if (i) { const [, , , , x, y] = C[i - 1], o = { r: 0 }, set = () => { s.style.clipPath = `circle(${o.r}% at ${lerp(x, .5, .4) * 100}% ${lerp(y, .5, .5) * 100}%)` }; set(); ct.to(o, { r: 125, duration: 7, ease: 'power2.in', onUpdate: set }, at - 5) }
    ct.fromTo(im, { scale: i ? 1.7 : 1.15 }, { scale: 1, duration: 9, ease: 'power1.out' }, at - 4).to(im, { scale: 1.14, duration: 6 }, at + 5);
    if (i) ct.from(h.lines, { yPercent: 110, duration: 3, stagger: .8, ease: 'power3.out' }, at).from($('.d', s), { scale: 0, rotate: -50, duration: 3, ease: 'back.out(1.5)' }, at + .8) });
  ct.to({}, { duration: 3 });

  // photo -> card
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#card', start: 'top top', end: 'bottom bottom', scrub: true } })
    .fromTo('.zoom', { scale: 1.02, rotate: 0 }, { scale: 4.2, rotate: -13, duration: 5, ease: 'power2.in' }, 0).to('.zoom', { filter: 'blur(10px)', opacity: 0, duration: 1.3 }, 4)
    .set('.desk', { visibility: 'visible' }, 4).fromTo('.desk', { opacity: 0 }, { opacity: 1, duration: 1.1 }, 4).from('#paper', { scale: .82, rotate: 9, duration: 2, ease: 'power2.out' }, 4).from('.say', { y: 60, opacity: 0, duration: 1.2 }, 5).to({}, { duration: 3.5 });
  if (!touch) $('.desk').addEventListener('pointermove', e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; gsap.to('#paper', { rotateY: x * 9, rotateX: -y * 7, transformPerspective: 1200, duration: .7, overwrite: 'auto' }) });

  gsap.from(new SplitText('#end h2', { type: 'chars' }).chars, { yPercent: 90, opacity: 0, stagger: .035, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '#end', start: 'top 55%' } });
}

/* ---------- secret: find the nook with a light ---------- */
{ const sec = $('#secret'), pin = $('.pin', sec), dk = $('.dark'), key = $('#key'), inv = $('#inv'), k = { x: 0, y: 0 }, c = { x: .5, y: .4, tx: .5, ty: .4 }; let found = false, near = 0, on = false, used = false;
  const spots = [[.8, .36], [.17, .3], [.7, .62], [.88, .22]], sp = spots[Math.random() * spots.length | 0]; k.x = sp[0]; k.y = sp[1]; key.style.left = k.x * 100 + '%'; key.style.top = k.y * 100 + '%';
  const reveal = () => { if (found) return; found = true; inv.inert = false; const o = { r: rad() }; gsap.to(o, { r: Math.hypot(innerWidth, innerHeight) * 1.5, duration: calm ? 0 : 1.5, ease: 'power2.inOut', onUpdate: () => dk.style.setProperty('--r', o.r + 'px') }); gsap.to('.ask,#key', { autoAlpha: 0, duration: .4 }); gsap.fromTo(inv, { y: 80, scale: .7, rotate: -5 }, { autoAlpha: 1, y: 0, scale: 1, rotate: 0, duration: calm ? 0 : 1.1, delay: calm ? 0 : .5, ease: 'back.out(1.3)' }) };
  const rad = () => Math.max(190, Math.min(innerWidth, innerHeight) * .4);
  const mv = e => { const r = pin.getBoundingClientRect(); c.tx = (e.clientX - r.left) / r.width; c.ty = (e.clientY - r.top) / r.height; used = true }; pin.addEventListener('pointermove', mv, { passive: true }); pin.addEventListener('pointerdown', mv, { passive: true });
  pin.addEventListener('touchmove', e => mv(e.touches[0]), { passive: true });
  $('#give').onclick = reveal; key.onclick = reveal; if (touch) $('#tip').textContent = 'Drag the light around the garden.';
  new IntersectionObserver(e => on = e[0].isIntersecting).observe(sec);
  gsap.ticker.add(t => { if (!on || found) return; if (!used && !calm) { c.tx = .5 + Math.sin(t * .6) * .22; c.ty = .4 + Math.sin(t * .9) * .1 } c.x += (c.tx - c.x) * .11; c.y += (c.ty - c.y) * .11;
    dk.style.setProperty('--x', c.x * 100 + '%'); dk.style.setProperty('--y', c.y * 100 + '%'); dk.style.setProperty('--r', rad() * (1 + Math.sin(t * 9) * .012) + 'px');
    const d = Math.hypot((c.x - k.x) * pin.clientWidth, (c.y - k.y) * pin.clientHeight), q = 1 - ss(rad() * .2, rad() * .6, d); key.style.opacity = q; near = used && d < Math.min(110, rad() * .3) ? near + 1 : 0; if (near > 24) reveal() });
  $('#fm').onsubmit = e => { e.preventDefault(); e.target.reset(); $('#ok').textContent = 'Lovely. On the real website you would be on the list now. This is a concept, so nothing was saved.' };
}

/* ---------- throw the bakes ---------- */
function toss() {
  const box = $('#toss'), M = Matter, eng = M.Engine.create({ gravity: { y: 1.15 } }), kinds = ['c-sesame', 'c-bomb', 'c-bagel', 'c-cup', 'c-sesame', 'c-bowl', 'c-bomb', 'c-bagel', 'c-sesame'], size = Math.min(250, Math.max(112, innerWidth * .155)); let w = box.clientWidth, h = box.clientHeight, walls = [], on = false, held = null;
  const wall = () => { M.Composite.remove(eng.world, walls); const o = { isStatic: true, friction: .6 }; walls = [M.Bodies.rectangle(w / 2, h + 100, w * 3, 200, o), M.Bodies.rectangle(-100, h / 2 - 600, 200, h * 4, o), M.Bodies.rectangle(w + 100, h / 2 - 600, 200, h * 4, o)]; M.Composite.add(eng.world, walls) }; wall();
  const list = kinds.slice(0, innerWidth < 800 ? 7 : 9).map((n, i) => { const e = new Image; e.src = `ph/${n}.webp`; e.alt = ''; e.draggable = false; const s = size * (n === 'c-cup' ? .92 : n === 'c-bowl' ? 1 : .9 + (i % 3) * .09); e.style.width = s + 'px'; box.append(e);
    const r = s * (n === 'c-cup' ? .36 : .43), b = M.Bodies.circle(w * (.12 + .76 * ((i * .37) % 1)), -size - i * size * .9, r, { restitution: .45, friction: .4, frictionAir: .008, density: .002, angle: i }); b.el = e; b.s = s; e.body = b;
    e.addEventListener('pointerdown', v => { v.preventDefault(); e.setPointerCapture(v.pointerId); const q = box.getBoundingClientRect(); held = M.Constraint.create({ pointA: { x: v.clientX - q.left, y: v.clientY - q.top }, bodyB: b, pointB: { x: v.clientX - q.left - b.position.x, y: v.clientY - q.top - b.position.y }, stiffness: .14, damping: .08, length: 0 }); M.Composite.add(eng.world, held) });
    e.addEventListener('pointermove', v => { if (held && held.bodyB === b) { const q = box.getBoundingClientRect(); held.pointA = { x: v.clientX - q.left, y: v.clientY - q.top } } });
    for (const k of ['pointerup', 'pointercancel']) e.addEventListener(k, () => { if (held) { M.Composite.remove(eng.world, held); held = null } }); return b });
  let started = false; new IntersectionObserver(e => { on = e[0].isIntersecting; if (e[0].intersectionRatio > .25 && !started) { started = true; M.Composite.add(eng.world, list) } }, { threshold: [0, .25] }).observe(box);
  list.forEach(b => b.el.style.transform = 'translate(-999px,-999px)');
  gsap.ticker.add((t, d) => { if (!on || !started) return; const n = Math.min(3, Math.max(1, Math.round(d / 8.33))); for (let i = 0; i < n; i++)M.Engine.update(eng, 8.33); list.forEach(b => { if (b.position.y > h + 400 || b.position.x < -400 || b.position.x > w + 400) { M.Body.setPosition(b, { x: w / 2, y: -200 }); M.Body.setVelocity(b, { x: 0, y: 0 }) } b.el.style.transform = `translate3d(${b.position.x - b.s / 2}px,${b.position.y - b.el.offsetHeight / 2}px,0) rotate(${b.angle}rad)` }) });
  addEventListener('resize', () => { w = box.clientWidth; h = box.clientHeight; wall() });
}

/* ---------- go ---------- */
const t0 = performance.now();
Promise.race([Promise.all([trip(), document.fonts.ready]), new Promise(r => setTimeout(r, 9000))]).catch(e => console.error(e)).then(() => {
  walkTo(0); if (calm) { T.iris = 2; $('#hint .go').remove() } else { scenes(); toss() }
  setTimeout(() => { $('#load').classList.add('off'); if (!calm) { gsap.fromTo(T, { iris: 0 }, { iris: 1.3, duration: 1.9, ease: 'power3.inOut' }); gsap.from('#bar,#hint', { opacity: 0, duration: .9, delay: 1.2 }) } }, calm ? 0 : Math.max(0, 1250 - (performance.now() - t0)));
});
window.__nc = { T };
})();
