import './card.js?v=4';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, touch = matchMedia('(hover:none)').matches;
gsap.registerPlugin(ScrollTrigger, SplitText); ScrollTrigger.config({ ignoreMobileResize: true });
let lenis; if (!calm && !touch) { lenis = new Lenis({ lerp: .1 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0) }
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (!t) return; e.preventDefault(); const y = t.getBoundingClientRect().top + scrollY; lenis ? lenis.scrollTo(y, { duration: 1.4 }) : scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' }) }));

/* shapes: scallops, petals, and the two circles from their logo */
const lobes = (n, R = 92, k = .56, turn = 0) => { let d = ''; const r = 2 * R * Math.sin(Math.PI / n) * k; for (let i = 0; i <= n; i++) { const a = i / n * 6.28319 + turn, x = 100 + Math.cos(a) * R, y = 100 + Math.sin(a) * R; d += i ? `A${r} ${r} 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}` : `M${x.toFixed(2)} ${y.toFixed(2)}` } return d + 'Z' };
const svg = b => `<svg viewBox="0 0 200 200" aria-hidden="true">${b}</svg>`;
const shapes = {
  ging: `<defs><pattern id="gg" width="25" height="25" patternUnits="userSpaceOnUse"><rect width="25" height="25" fill="#FBF6DE"/><path d="M0 0h12.500v25H0z" fill="#D2402F" opacity=".62"/><path d="M0 0h25v12.500H0z" fill="#D2402F" opacity=".62"/></pattern></defs><path d="${lobes(16)}" fill="url(#gg)"/>`,
  flower: `<path d="${lobes(8, 84, .58)}" fill="#7A1E1B"/>`, nc: '<g fill="#C5CF86"><circle cx="72" cy="88" r="74"/><circle cx="130" cy="114" r="74"/></g>', scal: `<path d="${lobes(12, 90)}" fill="#F0A08C"/>` };
$$('.sh').forEach(e => e.innerHTML = svg(shapes[e.dataset.sh]));
$$('.stick').forEach(e => e.insertAdjacentHTML('afterbegin', svg(`<path d="${lobes(18, 91)}" fill="${{ cherry: '#D2402F', green: '#C5CF86' }[e.dataset.st]}"/>`)));

/* header */
const bar = $('#bar'), col = { butter: '#FBF6DE', toast: '#E9B872', ox: '#7A1E1B' }; let ly = 0;
const head = () => { const y = scrollY, s = $$('[data-c]').filter(e => e.getBoundingClientRect().top <= 34).pop(); if (s) { bar.classList.toggle('lite', s.dataset.c === 'ox'); bar.style.setProperty('--b', col[s.dataset.c]) } bar.classList.toggle('solid', y > innerHeight * .7 && s?.id !== 'nook'); if (Math.abs(y - ly) > 6) { bar.classList.toggle('up', y > ly && y > innerHeight * .4); ly = y } };
addEventListener('scroll', head, { passive: true }); head(); bar.addEventListener('focusin', () => bar.classList.remove('up'));

/* orders */
$$('[data-w]').forEach(a => a.href = 'https://wa.me/?text=' + encodeURIComponent(`Hi Nook & Cranny! I would like one ${a.dataset.w.toLowerCase()} please.`));
const row = $('#row'), st = d => row.scrollBy({ left: d * (row.children[0].offsetWidth + 22), behavior: calm ? 'auto' : 'smooth' }); $('#pv').onclick = () => st(-1); $('#nx').onclick = () => st(1);
row.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); st(e.key === 'ArrowRight' ? 1 : -1) } });
$('#fm').onsubmit = e => { e.preventDefault(); e.target.reset(); $('#ok').textContent = 'Lovely. On the real website you would be on the list now. This is a concept, so nothing was saved.' };

if (!calm) document.fonts.ready.then(() => {
  /* the croissant bursts, floats, follows the pointer a little, and scatters as you leave */
  const boom = $('#boom'), main = $('.main', boom), fl = $$('.fl', boom), info = fl.map((e, i) => { const x = parseFloat(e.style.left) + parseFloat(e.style.width) / 2 - 50, y = parseFloat(e.style.top) + 3 - 52, w = parseFloat(e.style.width); return { e, x, y, z: .5 + (i * 7 % 10) / 9 + Math.min(1, w / 30), s: i * 1.7, r: (i % 2 ? 1 : -1) * (6 + i % 5 * 3) } });
  const H = { b: 0, sc: 0, mx: 0, my: 0, x: 0, y: 0 }; let on = true; new IntersectionObserver(e => on = e[0].isIntersecting).observe($('#hero'));
  gsap.from('#hero h1>*', { yPercent: 110, opacity: 0, duration: 1.1, stagger: .1, ease: 'power4.out' }); gsap.from(main, { scale: .3, rotate: -40, duration: 1.3, ease: 'back.out(1.5)', delay: .15 }); gsap.to(H, { b: 1, duration: 1.5, ease: 'elastic.out(1,.62)', delay: .45 }); gsap.from('.s1', { scale: 0, duration: .8, ease: 'back.out(2)', delay: .9 }); gsap.from('#hero .tape', { xPercent: -110, duration: 1.3, ease: 'power3.out', delay: .1 });
  if (!touch) addEventListener('pointermove', e => { H.mx = e.clientX / innerWidth * 2 - 1; H.my = e.clientY / innerHeight * 2 - 1 }, { passive: true });
  gsap.to(H, { sc: 1, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.ticker.add(t => { if (!on) return; H.x += (H.mx - H.x) * .06; H.y += (H.my - H.y) * .06; const u = boom.offsetWidth / 100;
    boom.style.transform = `translate3d(${H.x * -10}px,${H.y * -8 + Math.sin(t * .9) * 7 + H.sc * 60}px,0) rotate(${H.x * 1.6 + H.sc * -9}deg)`;
    info.forEach(f => { const k = H.b - 1 + H.sc * .75 * f.z; f.e.style.transform = `translate3d(${(f.x * k) * u - H.x * 24 * f.z}px,${(f.y * k) * u - H.y * 20 * f.z + Math.sin(t * .8 + f.s) * 6 * f.z}px,0) rotate(${Math.sin(t * .5 + f.s) * 7 + H.sc * f.r * 9}deg)`; f.e.style.opacity = Math.min(1, H.b * 1.6) }) });

  /* picks: the shape turns, the food settles */
  $$('.pick').forEach((p, i) => { gsap.fromTo($('.sh', p), { rotate: i % 2 ? 26 : -26 }, { rotate: i % 2 ? -26 : 26, ease: 'none', scrollTrigger: { trigger: p, scrub: true } }); gsap.fromTo($('.art>img', p), { yPercent: 9 }, { yPercent: -9, ease: 'none', scrollTrigger: { trigger: p, scrub: true } });
    gsap.from($('.art', p), { scale: .6, opacity: 0, duration: 1, ease: 'back.out(1.6)', scrollTrigger: { trigger: p, start: 'top 82%' } }); gsap.from($('.tag', p), { y: 50, opacity: 0, duration: .7, delay: .25, ease: 'back.out(1.8)', scrollTrigger: { trigger: p, start: 'top 60%' } }) });

  /* words fill with colour as you read */
  const w = new SplitText('.fill', { type: 'words' }); gsap.fromTo(w.words, { color: '#e4d3b4' }, { color: '#7A1E1B', stagger: .1, ease: 'none', scrollTrigger: { trigger: '.fill', start: 'top 78%', end: 'bottom 48%', scrub: true } });
  $$('.ln').forEach((e, i) => gsap.to(e, { rotate: i ? -9 : 12, y: i ? -60 : 60, ease: 'none', scrollTrigger: { trigger: '#say2', scrub: true } }));

  /* tapes speed up with the scroll */
  $$('.tape').forEach((e, i) => gsap.fromTo(e, { x: i % 2 ? '-5vw' : '4vw' }, { x: i % 2 ? '4vw' : '-5vw', ease: 'none', scrollTrigger: { trigger: e, scrub: true } }));
  $$('#pick h2,#menu h2,#card h2,#people h2,.sbox h2,#end h2').forEach(h => { const s = new SplitText(h, { type: 'chars' }); gsap.from(s.chars, { yPercent: 60, opacity: 0, rotate: 7, duration: .8, stagger: .022, ease: 'back.out(1.7)', scrollTrigger: { trigger: h, start: 'top 84%' } }) });
  gsap.from('#row li', { y: 120, rotate: 4, opacity: 0, duration: .9, stagger: .09, ease: 'back.out(1.3)', scrollTrigger: { trigger: '#row', start: 'top 78%' } });

  /* a scalloped nook opens on to the garden */
  const win = $('.win'), im = $('.win img'), n = { r: .26 }, set = () => { const W = win.clientWidth, Hh = win.clientHeight, m = Math.min(W, Hh), R = m * n.r, k = 14, rr = 2 * R * Math.sin(Math.PI / k) * .56, tr = (n.r - .26) * .35; let d = ''; for (let i = 0; i <= k; i++) { const a = i / k * 6.28319 + tr, x = W / 2 + Math.cos(a) * R, y = Hh / 2 + Math.sin(a) * R; d += i ? `A${rr.toFixed(1)} ${rr.toFixed(1)} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}` : `M${x.toFixed(1)} ${y.toFixed(1)}` } win.style.clipPath = `path("${d}Z")` }; set(); addEventListener('resize', set);
  const far = () => Math.hypot(innerWidth, innerHeight) / Math.min(innerWidth, innerHeight) * .56;
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#nook', start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } }).to(n, { r: far, duration: 6, ease: 'power2.in', onUpdate: set }, 0).fromTo(im, { scale: 1.35 }, { scale: 1.04, duration: 6 }, 0).to(win, { '--o': 1, duration: 2 }, 4.4).fromTo('#nook h2 em', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1.6, ease: 'power2.out' }, 4.8).to({}, { duration: 1.4 });

  $$('#people figure').forEach((f, i) => gsap.from(f, { y: 110 + i * 24, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: f, start: 'top 90%' } }));
  gsap.from('.s2', { scale: 0, duration: .8, ease: 'back.out(2)', scrollTrigger: { trigger: '.s2', start: 'top 88%' } });
  gsap.fromTo('#secret .big', { rotate: 26, y: 120 }, { rotate: -4, y: -60, ease: 'none', scrollTrigger: { trigger: '#secret', scrub: true } });
  ScrollTrigger.refresh();
});
