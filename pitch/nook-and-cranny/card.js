import { T, half, spread, seeds, print, stage } from './bagel.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches, S = { mx: 0, my: 0 };
addEventListener('pointermove', e => { if (e.pointerType !== 'touch') { S.mx = e.clientX / innerWidth * 2 - 1; S.my = e.clientY / innerHeight * 2 - 1 } }, { passive: true });
/* the bagel card */
const B = ['Plain', 'White sesame', 'Black sesame'], TP = ['Cucumber', 'Tomato', 'Red onion', 'Fresh strawberry', 'Pickled vegetables', 'Olives', 'Jalapeño', 'Caramelised onion', 'Sautéed mushroom'];
const SP = [['Cream cheese', '#F8EED2'], ['Salted butter', '#F6D777'], ['Herbed butter', '#E3D67E'], ['Basil pesto', '#8E9E45'], ['Sun-dried tomato pesto', '#C4552F'], ['Hummus', '#E4C48C'], ['Guacamole', '#B1C364'], ['Mixed berry compote', '#8E2F55'], ['Strawberry compote', '#D0454A']];
const O = { b: 2, t: [0, 1, 5], s: 0 }, marks = ['M8 22 18 34 42 6', 'M6 19C12 24 14 30 18 35 24 22 32 11 44 5', 'M9 24 17 33C24 19 34 10 41 7']; let build = () => { };
[B, TP, SP.map(x => x[0])].forEach((arr, g) => arr.forEach((t, i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<i></i><span></span><svg viewBox="0 0 50 42" aria-hidden="true"><path pathLength="1" d="${marks[(i + g) % 3]}"/></svg>`; $('span', b).textContent = t; b.onclick = () => { let n = -1; if (g === 0) O.b = i; else if (g === 2) O.s = i; else if (O.t.includes(i)) O.t = O.t.filter(x => x !== i); else { O.t = [...O.t, i].slice(-3); n = i } card(); build(g, n) }; $('#g' + g).append(b) }));
function card() { [i => i === O.b, i => O.t.includes(i), i => i === O.s].forEach((f, g) => $$('button', $('#g' + g)).forEach((b, i) => b.setAttribute('aria-pressed', f(i)))); const t = O.t.map(i => TP[i].toLowerCase()), l = 3 - t.length, sp = SP[O.s][0];
  $('#say').textContent = l ? `${l} more topping${l > 1 ? 's' : ''}, take your time.` : `One ${B[O.b].toLowerCase()} with ${sp.toLowerCase()}, ${t[0]}, ${t[1]} and ${t[2]}.`;
  $('#wa').href = 'https://wa.me/?text=' + encodeURIComponent(`Hi Nook & Cranny! One ${B[O.b].toLowerCase()} bagel please.\nSpread: ${sp}\nToppings: ${O.t.map(i => TP[i]).join(', ') || 'none'}\nTotal: ₹320`) }
card(); $('#paper').onsubmit = e => e.preventDefault();

function bagelCard() {
  const cv = $('#bz'); let st; try { st = stage(cv, 30) } catch (e) { cv.outerHTML = '<img src="img/bagel-3d.webp" alt="An illustrated bagel" style="width:100%">'; return }
  const g = new T.Group, base = half(false, .02), lid = half(true, .02), face = new T.Mesh(new T.RingGeometry(.5, 1.5, 120, 1), print('#F6DDAA', '#FBE9C2', { freq: 40, cut: .3 })), lg = new T.Group, tops = new T.Group; face.position.z = .0; lg.add(lid); g.add(base, face, tops); const all = new T.Group; all.add(g, lg); st.scene.add(all);
  lg.position.set(.55, 1.15, 1.25); lg.rotation.set(-.5, .42, 0);
  const sA = seeds(lid.geometry, 420, '#FBF1D0'), sB = seeds(lid.geometry, 460, '#2B1A16'); lg.add(sA, sB); let sp;
  const cyl = (r, h, c, hi, o) => { const m = new T.Mesh(new T.CylinderGeometry(r, r, h, 40), print(c, hi, { freq: 14, cut: .36, ...o })); m.rotation.x = Math.PI / 2; return m }, tor = (R, r, c, hi, arc = 6.284) => new T.Mesh(new T.TorusGeometry(R, r, 14, 48, arc), print(c, hi, { freq: 26, cut: .42 })), grp = (...m) => { const x = new T.Group; x.add(...m); return x }, at = (m, x, y, z = 0) => { m.position.set(x, y, z); return m };
  const make = [
    () => grp(cyl(.27, .06, '#7FA650', '#96B962'), at(cyl(.225, .07, '#DCE8AE', '#F0F4CF'), 0, 0, .008)),
    () => grp(cyl(.29, .08, '#C9382B', '#E05A43'), ...[0, 1, 2, 3].map(i => at(cyl(.075, .09, '#EFA268', '#F6C08C'), Math.cos(i * 1.57 + .4) * .155, Math.sin(i * 1.57 + .4) * .155, .008))),
    () => grp(tor(.25, .038, '#A33C72', '#D788AE'), at(tor(.15, .032, '#B9578A', '#ECC1D7'), .02, .01, .02)),
    () => { const m = new T.Mesh(new T.SphereGeometry(.23, 32, 24), print('#C92F35', '#E4605A', { freq: 14, cut: .45 })); m.scale.set(.85, 1.12, .5); const f = new T.Mesh(new T.CircleGeometry(.12, 30), print('#F6C1B4', '#FBE0D4', { freq: 10, cut: .1 })); f.scale.set(.8, 1.3, 1); return grp(m, at(f, 0, 0, .117)) },
    () => grp(...[['#E8883A', '#F5AE64', -.12], ['#CF5B84', '#EC9AB6', 0], ['#E8C24A', '#F6DD86', .12]].map(([c, h, y], i) => { const m = new T.Mesh(new T.CapsuleGeometry(.045, .38, 6, 14), print(c, h, { freq: 8, cut: .4 })); m.rotation.z = 1.35 + i * .2; return at(m, 0, y, i * .02) })),
    () => grp(at(tor(.105, .06, '#3A2A2C', '#7b6064'), -.1, .06), at(tor(.1, .058, '#5E6634', '#97a05a'), .13, -.07)),
    () => grp(tor(.16, .042, '#4F8A35', '#86B75A'), at(cyl(.14, .03, '#D3E3A2', '#EDF3CC'), 0, 0, -.01)),
    () => grp(tor(.2, .035, '#9A5524', '#CF8B4B', 4.2), at(tor(.13, .035, '#B56A2E', '#DF9F5C', 3.6), .07, .04, .03), at(tor(.24, .03, '#7F4219', '#B9722F', 2.2), -.04, -.05, .02)),
    () => { const s = new T.Shape; s.moveTo(-.25, 0); s.bezierCurveTo(-.25, .3, .25, .3, .25, 0); s.quadraticCurveTo(.1, -.06, .07, -.02); s.lineTo(.07, -.2); s.quadraticCurveTo(0, -.26, -.07, -.2); s.lineTo(-.07, -.02); s.quadraticCurveTo(-.1, -.06, -.25, 0); return new T.Mesh(new T.ExtrudeGeometry(s, { depth: .05, bevelSize: .02, bevelThickness: .02, bevelSegments: 3 }), print('#C69B6C', '#EBD2AA', { freq: 3, cut: .35 })) }];
  build = (what = 9, fresh = -1) => { sA.visible = O.b === 1; sB.visible = O.b === 2;
    if (what === 2 || what === 9) { if (sp) { g.remove(sp); sp.geometry.dispose() } sp = spread(SP[O.s][1], .06, .13); g.add(sp); if (!calm && what === 2) gsap.from(sp.scale, { x: .82, y: .82, z: .2, duration: .7, ease: 'back.out(2)' }) }
    if (what === 1 || what === 9) { tops.clear(); const n = O.t.length; for (let i = 0; i < n * 3; i++) { const k = O.t[i % n], a = i / (n * 3) * 6.283 + .35, m = make[k](), r = 1 + (i % 2 ? .1 : -.08); m.position.set(Math.cos(a) * r, Math.sin(a) * r, .24); m.rotation.z = i * 2.1; m.rotation.x += .16 * Math.sin(i * 3); tops.add(m); if (!calm && k === fresh) gsap.from(m.position, { z: 1.5, duration: .75, delay: i * .035, ease: 'bounce.out' }) } }
    if (!calm && what === 0) gsap.fromTo(lg.rotation, { z: -.7 }, { z: 0, duration: 1.1, ease: 'power3.out' }) };
  build(); let on = false, sx = 0, sy = 0; new IntersectionObserver(e => on = e[0].isIntersecting).observe(cv); let W, H; const fit = () => [W, H] = st.size(); fit(); addEventListener('resize', fit);
  gsap.ticker.add(t => { if (!on) return; sx += (S.mx - sx) * .05; sy += (S.my - sy) * .05; const a = W / H, z = Math.max(9.2, 7.4 / a); st.cam.position.z = z; all.position.set(-.1, -.62, 0); all.rotation.set(-.78 + sy * .1, sx * .16, 0); g.rotation.z = calm ? .3 : Math.sin(t * .25) * .35; lg.position.y = 1.15 + (calm ? 0 : Math.sin(t * .8) * .05); st.r.render(st.scene, st.cam) });
}
bagelCard();
