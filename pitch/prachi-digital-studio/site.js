/* Lenis drives one frame loop for scroll, progress, lens depth and the marquee. Honours prefers-reduced-motion. */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(pointer: fine)').matches;

  $$('[data-split]').forEach(el => {
    let i = 0;
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 1) return walk(c);
      if (c.nodeType !== 3) return;
      const f = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) return f.append(' ');
        const w = document.createElement('span'), s = document.createElement('span');
        w.className = 'w'; s.textContent = p; s.style.setProperty('--i', i++); w.append(s); f.append(w);
      });
      c.replaceWith(f);
    });
    walk(el);
  });

  const lenis = !reduce && window.Lenis ? new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false }) : null;
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'), t = id === '#top' ? document.body : $(id);
    if (!t) return;
    e.preventDefault(); setMenu(false);
    const off = id === '#top' ? 0 : -(parseFloat(getComputedStyle(t).scrollMarginTop) || 70);
    if (lenis) lenis.scrollTo(id === '#top' ? 0 : t.getBoundingClientRect().top + scrollY + off, { duration: 1.3, easing: x => 1 - Math.pow(1 - x, 4) });
    else t.scrollIntoView({ block: 'start' });
    if (id !== '#top') { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); t.style.outline = 'none'; }
    if (a.dataset.need) { const r = $(`input[name=need][value="${a.dataset.need}"]`); if (r) r.checked = true; }
  }));

  const hdr = $('.hdr'), bar = $('.progress'), nav = $('#nav'), menu = $('.menu');
  function setMenu(open) {
    if (!menu || open === nav.classList.contains('open')) return;
    nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu';
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });

  /* marquee */
  const track = $('.track ul'); let half = 0, mx = 0, paused = false;
  if (track && !reduce) {
    [...track.children].forEach(li => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.append(c); });
    track.parentElement.addEventListener('mouseenter', () => paused = true); track.parentElement.addEventListener('mouseleave', () => paused = false);
  }
  /* lens layers drift with pointer and scroll */
  const layers = $$('[data-z]').map(el => ({ el, z: +el.dataset.z })), art = $('.hero, .t-hero');
  let px = 0, py = 0, tx = 0, ty = 0;
  if (fine && !reduce && art) {
    art.addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; });
    art.addEventListener('pointerleave', () => { tx = ty = 0; });
  }
  let max = 1, y = scrollY, last = y, prev = performance.now();
  const measure = () => { max = Math.max(1, document.documentElement.scrollHeight - innerHeight); if (track) half = track.scrollWidth / 2; };

  const scope = $('.scope'), stages = $$('.stage');
  const frame = t => {
    const dt = Math.min(50, t - prev); prev = t;
    if (lenis) lenis.raf(t);
    y = scrollY;
    if (y !== last) {
      hdr.classList.toggle('scrolled', y > 16);
      if (y < last - 2 || y < 500) hdr.classList.remove('hide'); else if (y > last + 2 && !nav.classList.contains('open')) hdr.classList.add('hide');
      bar.style.transform = `scaleX(${Math.min(1, y / max)})`;
      last = y;
      if (scope) {
        const line = innerWidth > 900 ? innerHeight * .5 : 320; let s = 0;
        stages.forEach((el, i) => { if (el.getBoundingClientRect().top < line) s = i; });
        if (scope.dataset.s !== String(s)) scope.dataset.s = s;
      }
    }
    if (layers.length && !reduce && y < innerHeight * 1.3) {
      px += (tx - px) * Math.min(1, dt * .005); py += (ty - py) * Math.min(1, dt * .005);
      layers.forEach(l => { l.el.style.translate = `${(-px * l.z).toFixed(2)}px ${(-py * l.z + y * l.z * .0016).toFixed(2)}px`; });
    }
    if (half && !paused) { mx -= .042 * dt; if (-mx >= half) mx += half; track.style.transform = `translate3d(${mx.toFixed(2)}px,0,0)`; }
    requestAnimationFrame(frame);
  };

  const targets = $$('.rv, .split:not(#hero-title), .rmap');
  if (reduce || !('IntersectionObserver' in window)) targets.forEach(e => e.classList.add('in'));
  else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px', threshold: .08 }); targets.forEach(e => io.observe(e)); }

  /* audit request: opens the visitor's email app */
  const form = $('#audit-form');
  if (form) {
    const rules = { name: v => v.length > 1, site: v => /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(v), contact: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$|^[+\d][\d\s-]{7,}$/.test(v) };
    const check = n => { const ok = rules[n](form.elements[n].value.trim()); form.elements[n].setAttribute('aria-invalid', String(!ok)); return ok; };
    Object.keys(rules).forEach(n => form.elements[n].addEventListener('blur', () => form.elements[n].value.trim() && check(n)));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const bad = Object.keys(rules).filter(n => !check(n)); if (bad.length) return form.elements[bad[0]].focus();
      const v = n => form.elements[n].value.trim();
      const body = ['Hi Prachi,', '', "I'd like a free website audit.", '', `Name: ${v('name')}`, `Website: ${v('site')}`, `Reach me on: ${v('contact')}`, `Main interest: ${v('need')}`, v('message') && `\n${v('message')}`].filter(x => x !== '' || true).join('\n');
      location.href = `mailto:info@prachidigitalstudio.com?subject=${encodeURIComponent('Free website audit: ' + v('site'))}&body=${encodeURIComponent(body)}`;
      $('#sent').classList.add('on'); $('#sent').textContent = 'Your email app should open with this filled in. Press send there to reach Prachi.';
    });
  }

  /* together page: choose offers, send them on WhatsApp */
  const list = $('#picked');
  if (list) {
    const picks = $$('.pick'), none = $('#none'), send = $('#send');
    const draw = () => {
      const on = picks.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.pick);
      list.replaceChildren(...on.map(x => { const li = document.createElement('li'); li.textContent = x; return li; }));
      list.hidden = !on.length; none.hidden = !!on.length;
      send.textContent = on.length ? 'Send my picks on WhatsApp' : 'Message Ayush on WhatsApp';
      send.href = 'https://wa.me/19108301588?text=' + encodeURIComponent(on.length ? `Hi Ayush, I read the collaboration page. I'd like to talk about: ${on.join(', ')}.` : 'Hi Ayush, I read the collaboration page. Let’s talk.');
    };
    picks.forEach(b => b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = on ? 'Picked' : 'I’d like to sell this'; draw();
    }));
    draw();
  }

  /* studio film plays only while on screen */
  if (!reduce && 'IntersectionObserver' in window) { const vo = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .25 }); $$('video').forEach(v => vo.observe(v)); }
  else $$('video').forEach(v => { v.controls = true; });

  const boot = () => { document.body.classList.add('loaded'); $('#hero-title')?.classList.add('in'); measure(); last = -1; requestAnimationFrame(frame); };
  boot();
  addEventListener('resize', measure); addEventListener('load', () => { measure(); lenis && lenis.resize(); });
  document.fonts && document.fonts.ready.then(measure);
})();
