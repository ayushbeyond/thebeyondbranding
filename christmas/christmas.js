(() => {
  'use strict';
  // Update only when a paid booking is confirmed. Keys are physical slot numbers.
  const booked = {}; // Example: { 3: 'Reserved' }
  const deadline = new Date('2026-12-31T23:59:59+05:30').getTime();
  const total = 10;
  const count = Math.max(0, total - Object.keys(booked).length);
  let selectedSlot = null;
  let selectedPackage = '';
  const wa = 'https://wa.me/19108301588?text=';
  const claim = document.getElementById('claim-link');
  const arrow = '<svg class="cta-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 18 18 6M8 6h10v10"/></svg>';
  const status = document.getElementById('selection-status');
  const feedback = document.getElementById('slot-feedback');
  const closed = () => Date.now() >= deadline || count === 0;

  function updateClaim() {
    const isClosed = closed();
    const desc = [selectedPackage, selectedSlot && 'preferred box ' + String(selectedSlot).padStart(2,'0')].filter(Boolean).join(' · ');
    document.getElementById('claim-detail').textContent = isClosed ? 'The Christmas drop has ended.' : desc ? 'Your selection: ' + desc : count + ' of 10 production slots available.';
    claim.href = wa + encodeURIComponent(isClosed ? 'Hi Beyond, I would like to discuss a January campaign for my brand.' : 'Hi Beyond, I would like to enquire about a Christmas production slot for my brand.' + (desc ? ' My selection: ' + desc + '.' : ''));
    if(isClosed) claim.innerHTML = 'Enquire about January ' + arrow;
    status.hidden = !selectedSlot;
    if(selectedSlot) status.textContent = 'Preferred box ' + String(selectedSlot).padStart(2,'0') + ' selected. Choose a package below. Availability is confirmed on booking.';
  }

  const slots = document.getElementById('slots');
  for(let i = 1; i <= total; i++) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'slot';
    button.textContent = String(i).padStart(2,'0');
    button.dataset.slot = i;
    button.setAttribute('aria-label', 'Production slot ' + i + (booked[i] ? ', reserved' : ', available'));
    button.setAttribute('aria-pressed', 'false');
    button.disabled = !!booked[i] || closed();
    button.addEventListener('click', () => {
      if(closed()) return;
      selectedSlot = i;
      slots.querySelectorAll('button').forEach(el => el.setAttribute('aria-pressed', String(el === button)));
      feedback.textContent = 'Box ' + button.textContent + ' selected. Choose a package.';
      updateClaim();
      document.getElementById('packages').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    });
    slots.appendChild(button);
  }
  document.querySelectorAll('[data-package]').forEach(el => el.addEventListener('click', () => {
    if(closed()) return;
    selectedPackage = el.dataset.package;
    updateClaim();
  }));
  let state = '';
  function updateClock() {
    const ms = Math.max(0, deadline - Date.now());
    const seconds = Math.floor(ms/1000);
    const values = {days: Math.floor(seconds/86400), hours: Math.floor(seconds/3600)%24, minutes: Math.floor(seconds/60)%60, seconds: seconds%60};
    Object.entries(values).forEach(([key,value]) => {
      const el = document.querySelector('[data-time="'+key+'"]');
      const content = String(value).padStart(2,'0');
      if(el.textContent !== content) el.textContent = content;
    });
    const isClosed = closed();
    if(state === String(isClosed)) return;
    state = String(isClosed);
    document.querySelectorAll('[data-left]').forEach(el => el.textContent = isClosed ? '0' : String(count));
    if(isClosed) {
      document.querySelector('.deadline-label').hidden = true;
      document.querySelector('.timer').hidden = true;
      const message = document.querySelector('.closed-message');
      message.hidden = false;
      message.textContent = count === 0 ? 'All Christmas slots are reserved.' : 'Christmas bookings have closed.';
      feedback.textContent = message.textContent;
      slots.querySelectorAll('button').forEach(el => {el.disabled = true; el.setAttribute('aria-label', 'Slot ' + el.dataset.slot + ', unavailable');});
      document.querySelectorAll('[data-book]:not(#claim-link)').forEach(el => {el.href = '#claim'; el.innerHTML = 'Enquire about January ' + arrow;});
      document.querySelectorAll('[data-teaser]').forEach(el => {el.href = wa + encodeURIComponent('Hi Beyond, I would like to discuss a January campaign for my brand.'); el.innerHTML = 'Discuss a January campaign ' + arrow;});
    }
    updateClaim();
  }
  updateClock();
  setInterval(updateClock, 1000);
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#navigation');
  function toggle(open) {menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open);}
  menu.addEventListener('click',()=>toggle(menu.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach(el=>el.addEventListener('click',()=>toggle(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){toggle(false);menu.focus();}});
})();
