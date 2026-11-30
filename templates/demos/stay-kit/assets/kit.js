/* Stay Kit · motion + interactions. Each block guards itself: missing sections are skipped safely. */
(function(){
  var root=document.documentElement;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  function q(s,c){return (c||document).querySelector(s)}
  function qa(s,c){return [].slice.call((c||document).querySelectorAll(s))}
  function clamp(a,b,c){return Math.max(a,Math.min(b,c))}
  root.classList.add('js');

  try{
  /* header height, used by the sticky panels */
  var header=document.getElementById('top'), hh=78;
  function setHH(){ hh=(header&&header.offsetHeight)||78; root.style.setProperty('--hh',hh+'px'); }
  setHH();

  }catch(e){if(window.KIT_DEBUG)console.warn('[kit]',e)}
  try{
  /* Lenis smooth scroll (skipped when the visitor prefers reduced motion) */
  var lenis=null;
  if(!reduce && window.Lenis){
    try{ lenis=new Lenis({duration:1.15,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t));},touchMultiplier:1.4}); }catch(e){ lenis=null; }
  }

  }catch(e){if(window.KIT_DEBUG)console.warn('[kit]',e)}
  try{
  /* mobile menu */
  var mbtn=document.getElementById('mbtn'), menu=document.getElementById('menu'), menuOpen=false;
  function setMenu(open){
    if(open===menuOpen||!menu) return; menuOpen=open;
    mbtn.classList.toggle('x',open); mbtn.setAttribute('aria-expanded',open); mbtn.setAttribute('aria-label',open?'Close menu':'Open menu');
    root.classList.toggle('menu-open',open);
    if(open){ menu.hidden=false; void menu.offsetWidth; menu.classList.add('open'); if(lenis) lenis.stop(); document.body.style.overflow='hidden'; }
    else { menu.classList.remove('open'); if(lenis) lenis.start(); document.body.style.overflow=''; setTimeout(function(){ if(!menuOpen) menu.hidden=true; },680); }
  }
  if(mbtn){
    mbtn.addEventListener('click',function(){ setMenu(!menuOpen); });
    qa('a',menu).forEach(function(a){ a.addEventListener('click',function(){ setMenu(false); }); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape') setMenu(false); });
  }
  qa('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href'); if(!id||id.length<2) return;
      var t=document.querySelector(id); if(!t) return;
      e.preventDefault();
      var off=id==='#home'?0:(t.getBoundingClientRect().top>0?-8:-hh);
      if(lenis){ lenis.scrollTo(id==='#home'?0:t,{offset:off,duration:1.6}); wake(); }
      else { window.scrollTo({top:Math.max(0,t.getBoundingClientRect().top+window.scrollY+off),behavior:reduce?'auto':'smooth'}); }
    });
  });

  }catch(e){if(window.KIT_DEBUG)console.warn('[kit]',e)}
  try{
  /* logo sting */
  var sting=document.getElementById('sting');
  qa('.l1,.l2',sting).forEach(function(p){ p.style.setProperty('--len',Math.ceil(p.getTotalLength())+1); });
  function replay(){ sting.classList.remove('play'); void sting.getBoundingClientRect(); sting.classList.add('play'); }
  try{ if(sessionStorage.getItem('ehSting')){ sting.classList.remove('play'); } else { sessionStorage.setItem('ehSting','1'); } }catch(e){}
  if(!reduce) sting.addEventListener('click',replay);

  }catch(e){if(window.KIT_DEBUG)console.warn('[kit]',e)}
  try{
  /* header hairline once scrolled */
  var sbar=document.getElementById('sbar'), vwr=document.getElementById('viewer');
  function hairline(){ if(header) header.classList.toggle('scrolled',window.scrollY>8); if(sbar) sbar.classList.toggle('show',window.scrollY>window.innerHeight*.9 && (!vwr||vwr.hidden)); }

  }catch(e){if(window.KIT_DEBUG)console.warn('[kit]',e)}
  try{
  /* icons animate while on screen */
  if(!reduce && 'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ e.target.classList.toggle('on',e.isIntersecting); }); },{rootMargin:'0px 0px -8% 0px'});
    qa('.ic').forEach(function(i){ io.observe(i); });
  }

  }catch(e){if(window.KIT_DEBUG)console.warn('[kit]',e)}
  try{
  /* walking ruler draws once, counters count up once */
  var ruler=document.getElementById('ruler');
  if('IntersectionObserver' in window){
    var io2=new IntersectionObserver(function(es){ es.forEach(function(e){
      if(!e.isIntersecting) return; io2.unobserve(e.target);
      if(e.target===ruler){ ruler.classList.add('on'); return; }
      if(e.target.classList.contains('ph')){ e.target.classList.add('in'); return; }
      countUp(e.target);
    }); },{threshold:.5});
    if(ruler) io2.observe(ruler);
    qa('.studio .ph').forEach(function(p){ io2.observe(p); });
    if(!reduce) qa('[data-to]').forEach(function(n){ io2.observe(n); });
  } else { if(ruler) ruler.classList.add('on'); qa('.studio .ph').forEach(function(p){ p.classList.add('in'); }); }
  function countUp(el){
    var to=parseFloat(el.getAttribute('data-to')), dec=parseInt(el.getAttribute('data-dec')||'0',10), t0=null;
    function step(t){ if(t0===null) t0=t; var p=clamp(0,(t-t0)/1300,1), e=1-Math.pow(1-p,3);
      el.textContent=(to*e).toFixed(dec); if(p<1) requestAnimationFrame(step); else el.textContent=to.toFixed(dec); }
    el.textContent=(0).toFixed(dec); requestAnimationFrame(step);
  }

  }catch(e){if(window.KIT_DEBUG)console.warn('[kit]',e)}
  try{
  /* intro statement: words fill in as it scrolls past */
  var big=document.getElementById('big'), words=[];
  if(big && !reduce){
    var parts=[]; [].forEach.call(big.childNodes,function(nd){ var k=nd.nodeType===1; (nd.textContent||'').trim().split(/\s+/).forEach(function(w){ if(w) parts.push([w,k]); }); });
    big.setAttribute('aria-label',big.textContent.replace(/\s+/g,' ').trim());
    big.textContent='';
    parts.forEach(function(p,i){ var s=document.createElement('span'); s.className='rw'+(p[1]?' k':''); s.setAttribute('aria-hidden','true'); s.textContent=p[0]+(i<parts.length-1?' ':''); big.appendChild(s); words.push(s); });
  }

  }catch(e){if(window.KIT_DEBUG)console.warn('[kit]',e)}
  try{
  /* filmstrip: vertical scroll drives a horizontal strip on wide screens */
  var film=q('.film'), pin=document.getElementById('fpin'), stick=document.getElementById('fstick'), track=document.getElementById('ftrack'),
      fline=document.getElementById('fline'), fcount=document.getElementById('fcount'), fps=qa('.fp');
  var pinned=false, tw=0, offs=[], widths=[], lastIdx=-1;
  function measure(){
    setHH();
    var want=false; if(!film) return;
    film.classList.toggle('pinned',want); pinned=want;
    if(!want){ pin.style.height=''; track.style.transform=''; fps.forEach(function(f){ f.style.setProperty('--d',0); }); return; }
    pin.style.height='';
    var sh=stick.offsetHeight, last=fps[fps.length-1];
    var pr=parseFloat(getComputedStyle(track).paddingRight)||0;
    tw=Math.max(0,last.offsetLeft+last.offsetWidth+pr-window.innerWidth);
    pin.style.height=(sh+tw)+'px';
    offs=fps.map(function(f){return f.offsetLeft}); widths=fps.map(function(f){return f.offsetWidth});
  }

  }catch(e){if(window.KIT_DEBUG)console.warn('[kit]',e)}
  try{
  /* rooms: the picture follows the text */
  var rms=qa('.rm'), rimgs=qa('#rph img'), rcap=document.getElementById('rcap');
  function activate(i){
    rms.forEach(function(r,k){ r.classList.toggle('act',k===i); });
    rimgs.forEach(function(m,k){ m.classList.toggle('act',k===i); });
    if(rcap) rcap.textContent=rms[i].getAttribute('data-name')+' · '+(i+1)+' / '+rms.length;
  }
  if('IntersectionObserver' in window && rms.length){
    var io3=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting) activate(parseInt(e.target.getAttribute('data-i'),10)); }); },{rootMargin:'-42% 0px -42% 0px'});
    rms.forEach(function(r){ io3.observe(r); });
  }

  }catch(e){if(window.KIT_DEBUG)console.warn('[kit]',e)}
  try{
  /* parallax, marquee, cursor, one shared frame loop */
  var himg=document.getElementById('himg'), pars=qa('[data-par]'), mq=document.getElementById('marq'), mx=0, mw=0;
  function measureM(){ if(mq) mw=mq.scrollWidth/2; }
  var cur=document.createElement('div'); cur.className='cur'; cur.setAttribute('aria-hidden','true'); cur.textContent='View'; document.body.appendChild(cur);
  var cx=-100, cy=-100, tx=-100, ty=-100, overPlate=false, cs=0;
  if(fine && !reduce){
    document.addEventListener('pointermove',function(e){ tx=e.clientX; ty=e.clientY; });
    fps.forEach(function(p){
      p.addEventListener('pointerenter',function(){ overPlate=true; cur.classList.add('show'); });
      p.addEventListener('pointerleave',function(){ overPlate=false; cur.classList.remove('show'); });
    });
  }
  var lastY=-1, vel=0, vh=window.innerHeight, vw=window.innerWidth;

  function frame(y){
    var changed=y!==lastY; vel=lastY<0?0:y-lastY; lastY=y;
    if(changed){
      hairline();
      /* hero image drifts slower than the page */
      if(himg && y<vh*1.2) himg.style.transform='translate3d(0,'+(y*.14).toFixed(1)+'px,0)';
      /* intro words */
      if(words.length){
        var r=big.getBoundingClientRect(), p=clamp(0,(vh*.86-r.top)/(r.height+vh*.28),1), n=words.length;
        for(var i=0;i<n;i++){ words[i].style.opacity=(.24+.76*clamp(0,p*(n+6)-i,1)).toFixed(2); }
      }
      /* filmstrip */
      if(pinned){
        var pr=pin.getBoundingClientRect(), p2=tw>0?clamp(0,(hh-pr.top)/tw,1):0, x=-p2*tw;
        track.style.transform='translate3d('+x.toFixed(1)+'px,0,0)';
        fline.style.transform='scaleX('+p2.toFixed(4)+')';
        var idx=0, best=1e9;
        for(var k=0;k<fps.length;k++){
          var c=offs[k]+widths[k]/2+x, dist=Math.abs(c-vw*.5), d=clamp(0,dist/(vw*.5),1);
          fps[k].style.setProperty('--d',(d*d).toFixed(3));
          if(dist<best){ best=dist; idx=k; }
        }
        if(idx!==lastIdx){ lastIdx=idx; fcount.textContent=('0'+(idx+1)).slice(-2)+' / '+('0'+fps.length).slice(-2); }
      }
      /* polaroid drift */
      for(var j=0;j<pars.length;j++){
        var b=pars[j].getBoundingClientRect();
        if(b.bottom<-200||b.top>vh+200) continue;
        pars[j].style.setProperty('--py',(((b.top+b.height/2)-vh/2)*parseFloat(pars[j].getAttribute('data-par'))).toFixed(1)+'px');
      }
    }
    /* marquee keeps moving, and speeds up with the scroll */
    if(mq && mw){ mx-=.55+Math.min(40,Math.abs(vel))*.14; if(-mx>=mw) mx+=mw; mq.style.transform='translate3d('+mx.toFixed(1)+'px,0,0)'; }
    /* cursor label */
    if(fine){ cx+=(tx-cx)*.2; cy+=(ty-cy)*.2; cs+=((overPlate?1:0)-cs)*.18; cur.style.transform='translate3d('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px,0) scale('+cs.toFixed(3)+')'; }
  }
  var idle=0, running=false;
  function loop(t){
    if(lenis) lenis.raf(t);
    var y=window.scrollY, moving=y!==lastY||(lenis&&lenis.isScrolling)||overPlate||Math.abs(cs)>.01;
    frame(y); idle=moving?0:idle+1;
    if(idle<90){ requestAnimationFrame(loop); } else { running=false; }
  }
  function wake(){ idle=0; if(!running && !reduce){ running=true; requestAnimationFrame(loop); } }
  ['scroll','wheel','touchstart','touchmove','pointermove','keydown','resize'].forEach(function(ev){ window.addEventListener(ev,wake,{passive:true}); });
  function relayout(){ vh=window.innerHeight; vw=window.innerWidth; measure(); measureM(); lastY=-1;
    var ws=q('.wmap-scroll'); if(ws && ws.scrollWidth>ws.clientWidth && !ws.getAttribute('data-c')){ ws.scrollLeft=.19*ws.scrollWidth; ws.setAttribute('data-c','1'); } }
  window.addEventListener('resize',relayout);
  window.addEventListener('load',relayout);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(relayout);
  relayout();
  if(reduce){
    window.addEventListener('scroll',hairline,{passive:true}); hairline();
  } else { wake(); }

  }catch(e){if(window.KIT_DEBUG)console.warn('[kit]',e)}
  try{
  /* enquiry form: builds a WhatsApp message */
  var f=document.getElementById('enqf');
  if(f){
    var nm=document.getElementById('f-name'), ci=document.getElementById('f-in'), co=document.getElementById('f-out'), gu=document.getElementById('f-gu'),
        msg=document.getElementById('f-msg'), pv=document.getElementById('pv'), go2=document.getElementById('wago'), err=document.getElementById('err'),
        lci=document.getElementById('l-in'), lgu=document.getElementById('l-gu'), wout=document.getElementById('w-out'), cpy=document.getElementById('cpy');
    var mons=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    function iso(d){ return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
    ci.min=co.min=iso(new Date());
    function fd(s){ if(!s) return ''; var p=s.split('-'); return parseInt(p[2],10)+' '+mons[parseInt(p[1],10)-1]+' '+p[0]; }
    function kind(){ return f.querySelector('input[name="kind"]:checked').value; }
    function build(){
      var k=kind(), stay=k==='Stay', L=['Hi '+(f.getAttribute('data-host')||'there')+', I would like to enquire about '+(f.getAttribute('data-property')||document.title)+'.',''];
      L.push('Name: '+(nm.value.trim()||'-')); L.push('Enquiry: '+k);
      if(stay){ L.push('Check-in: '+(fd(ci.value)||'-')); L.push('Check-out: '+(fd(co.value)||'-')); L.push('Guests: '+(gu.value||'-')); }
      else { L.push('Preferred date: '+(fd(ci.value)||'flexible')); L.push('People: '+(gu.value||'-')); }
      if(msg.value.trim()){ L.push(''); L.push(msg.value.trim()); }
      return L.join('\n');
    }
    function sync(){
      var stay=kind()==='Stay';
      lci.textContent=stay?'Check-in':'Preferred date'; lgu.textContent=stay?'Guests':'People'; wout.hidden=!stay;
      var t=build(); pv.textContent=t; go2.href='https://wa.me/'+(f.getAttribute('data-wa')||'')+'?text='+encodeURIComponent(t);
    }
    f.addEventListener('input',sync); f.addEventListener('change',sync); f.addEventListener('submit',function(e){ e.preventDefault(); });
    sync();
    go2.addEventListener('click',function(e){
      var bad=null;
      if(!nm.value.trim()) bad=[nm,'Please add your name.'];
      else if(kind()==='Stay'){
        if(!ci.value) bad=[ci,'Please choose a check-in date.'];
        else if(!co.value) bad=[co,'Please choose a check-out date.'];
        else if(co.value<=ci.value) bad=[co,'Check-out must be after check-in.'];
      }
      if(bad){ e.preventDefault(); err.textContent=bad[1]; bad[0].focus(); }
      else { err.textContent=''; }
    });
    cpy.addEventListener('click',function(){
      var t=pv.textContent;
      function sel(){ var r=document.createRange(); r.selectNodeContents(pv); var s2=window.getSelection(); s2.removeAllRanges(); s2.addRange(r); err.textContent='Press and hold, or use Copy, to copy the selected message.'; }
      if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(t).then(function(){ cpy.textContent='Copied'; setTimeout(function(){ cpy.textContent='Copy message'; },1800); },sel); } else { sel(); }
    });
  }

  }catch(e){if(window.KIT_DEBUG)console.warn('[kit]',e)}
  try{
  /* brew timer */
  var total=240, left=total, timerId=null, endAt=0;
  var clock=document.getElementById('clock'), prog=document.getElementById('prog'), go=document.getElementById('tgo'), state=document.getElementById('tstate');
  var C=2*Math.PI*54;
  function fmt(s){ var m=Math.floor(s/60), r=s%60; return m+':'+(r<10?'0':'')+r; }
  function draw(){ clock.textContent=fmt(Math.ceil(left)); prog.style.strokeDashoffset=String(C*(1-left/total)); }
  function tick(){
    left=Math.max(0,(endAt-Date.now())/1000); draw();
    if(left<=0){ clearInterval(timerId); timerId=null; go.textContent='Start timer'; state.textContent='Ready. Push the plunger down slowly and pour it all out.'; }
  }
  go.addEventListener('click',function(){
    if(timerId){ clearInterval(timerId); timerId=null; go.textContent='Resume'; state.textContent='Paused.'; return; }
    if(left<=0){ left=total; }
    endAt=Date.now()+left*1000; timerId=setInterval(tick,250); go.textContent='Pause'; state.textContent='Brewing. Leave the lid on and the plunger up.';
  });
  document.getElementById('treset').addEventListener('click',function(){ clearInterval(timerId); timerId=null; left=total; draw(); go.textContent='Start timer'; state.textContent='Start it when the lid goes on at step 5.'; });
  draw();

  }catch(e){if(window.KIT_DEBUG)console.warn('[kit]',e)}
  try{
  /* tabs */
  var tabs=qa('.tab');
  function sel(t){ tabs.forEach(function(x){ var on=x===t; x.setAttribute('aria-selected',on); x.tabIndex=on?0:-1; document.getElementById(x.getAttribute('aria-controls')).hidden=!on; }); }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){sel(t)});
    t.addEventListener('keydown',function(e){ var n=null; if(e.key==='ArrowRight') n=tabs[(i+1)%tabs.length]; if(e.key==='ArrowLeft') n=tabs[(i-1+tabs.length)%tabs.length]; if(n){ e.preventDefault(); sel(n); n.focus(); } });
  });

  }catch(e){if(window.KIT_DEBUG)console.warn('[kit]',e)}
  try{
  /* photo viewer */
  var plates=qa('.plate'), v=document.getElementById('viewer'), vimg=document.getElementById('vimg'),
      vno=document.getElementById('vno'), vcap=document.getElementById('vcap'), cur2=0, last=null;
  function show(i){ cur2=(i+plates.length)%plates.length; var p=plates[cur2], im=p.querySelector('img');
    vimg.src=im.src; vimg.alt=im.alt; vno.textContent=p.querySelector('.eyebrow').textContent+' · '+p.querySelector('b').textContent; vcap.textContent=p.querySelector('.d').textContent; }
  function open(i){ last=document.activeElement; show(i); v.hidden=false; document.body.style.overflow='hidden'; sbar.classList.remove('show'); if(lenis) lenis.stop(); cur.classList.remove('show'); document.getElementById('vclose').focus(); }
  function close(){ v.hidden=true; document.body.style.overflow=''; hairline(); if(lenis) lenis.start(); if(last) last.focus({preventScroll:true}); }
  plates.forEach(function(p,i){ p.addEventListener('click',function(){open(i)}); p.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(i); } }); });
  
  var tsx=null; var stg=q('.viewer .stage');
  stg.addEventListener('touchstart',function(e){ tsx=e.touches[0].clientX; },{passive:true});
  stg.addEventListener('touchend',function(e){ if(tsx===null) return; var dx=e.changedTouches[0].clientX-tsx; tsx=null; if(Math.abs(dx)>50){ show(cur2+(dx<0?1:-1)); } },{passive:true});
  document.getElementById('vclose').onclick=close;
  document.getElementById('vprev').onclick=function(){show(cur2-1)};
  document.getElementById('vnext').onclick=function(){show(cur2+1)};
  v.addEventListener('click',function(e){ if(e.target===v||e.target.classList.contains('stage')) close(); });
  document.addEventListener('keydown',function(e){ if(v.hidden) return; if(e.key==='Escape') close(); if(e.key==='ArrowLeft') show(cur2-1); if(e.key==='ArrowRight') show(cur2+1); });
  }catch(e){if(window.KIT_DEBUG)console.warn('[kit]',e)}
})();
/* brew: the French press is scrubbed by scroll, step by step */
(function(){
  var pr=document.getElementById('press'); if(!pr) return;
  var steps=[].slice.call(document.querySelectorAll('.bstep')), num=document.getElementById('bnum'), nm=document.getElementById('bname'), ticks=[].slice.call(document.querySelectorAll('.bticks i'));
  var names=['Scroll to brew','Boil, then wait','Warm the press','Add the coffee','Wet & wait','Fill, lid on, wait','Press & pour'];
  function $(id){return document.getElementById(id)}
  var K=$('prKettle'),KS=$('prKs'),SP=$('prSpoon'),FA=$('prFall'),PRS=$('prPress'),LIQ=$('prLiq'),SURF=$('prSurf'),WAVE=$('prWave'),FOAM=$('prFoam'),BUBS=$('prBubs'),GR=$('prGrounds'),GRN=$('prGrain'),
      LID=$('prLid'),PL=$('prPlunger'),PS=$('prPs'),DIAL=$('prDial'),DP=$('prDprog'),MIN=$('prMin'),CF=$('prCupFill'),CC=$('prCupCrema');
  var sec=document.getElementById('brew');
  function cl(a,b,c){return Math.max(a,Math.min(b,c))}
  function seg(p,a,b){return cl(0,(p-a)/(b-a),1)}
  function ez(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
  /* rises in the first quarter, holds, falls in the last quarter */
  function hold(p,a,b){var t=seg(p,a,b); if(t<=0||t>=1) return 0; return ez(cl(0,t/.25,1))*ez(cl(0,(1-t)/.25,1))}
  function mix(c1,c2,t){return 'rgba('+c1.map(function(v,i){return (v+(c2[i]-v)*t).toFixed(i<3?0:3)}).join(',')+')'}
  var WATER=[156,193,207,.32], BREW0=[122,70,36,.78], BREW1=[52,26,12,.97];
  var cur=-1, mob=window.matchMedia('(max-width:860px)');
  function progress(){
    var vh=window.innerHeight, line=vh*(mob.matches?.7:.55), P=0;
    for(var i=0;i<steps.length;i++){ var r=steps[i].getBoundingClientRect(); P+=cl(0,(line-r.top)/r.height,1); }
    return P;
  }
  function label(n){
    if(n===cur) return; cur=n;
    steps.forEach(function(el,i){el.classList.toggle('act',i===n-1)});
    ticks.forEach(function(t,i){t.classList.toggle('on',i<n)});
    num.textContent='Step 0'+n+' / 06'; nm.textContent=names[n];
  }
  function render(P){
    label(P<.08?0:Math.min(6,Math.ceil(P-.08)));
    /* kettle: in, three pours, out */
    var kin=ez(seg(P,0,.45)), kout=ez(seg(P,4.55,4.8));
    var tilt=Math.max(hold(P,1.05,1.65),hold(P,3.02,3.5),hold(P,4.0,4.55));
    var kaway=hold(P,1.8,3.05);
    K.setAttribute('transform','translate('+((1-kin)*70+(kout+kaway)*80).toFixed(1)+' '+((1-kin)*-20).toFixed(1)+') rotate('+(-25*tilt).toFixed(2)+' 362 70)');
    K.style.opacity=(kin*(1-kout)*(1-kaway)).toFixed(3);
    pr.classList.toggle('kst',P>.3&&P<4.5);
    /* lid lifts off, returns after the fill */
    var off=ez(seg(P,.5,.95))*(1-ez(seg(P,4.5,4.75))), lop=1-ez(seg(P,.5,.72))*(1-ez(seg(P,4.55,4.72)));
    LID.setAttribute('transform','translate(0 '+(-300*off).toFixed(1)+')'); LID.style.opacity=lop.toFixed(3);
    /* levels, measured up from the bottom of the glass */
    var warm=56*ez(seg(P,1.25,1.55))*(1-ez(seg(P,1.72,1.98)));
    var G=24*ez(seg(P,2.42,2.85)), B=G>0?30*ez(seg(P,3.12,3.55)):0, F=ez(seg(P,4.08,4.5));
    var full=250, out=ez(seg(P,5.55,5.95));
    var L=warm>.5?warm:(G+B+F*(full-G-B)); L*=1-.56*out;
    var steep=seg(P,4.15,5.0), col;
    if(warm>.5) col=mix(WATER,WATER,0); else col=mix(BREW0,BREW1,F>0?steep:.2);
    var top=468-L, foam=B>0?(B*(1-F)+6*F)*(1-out*.4):0;
    LIQ.setAttribute('y',top.toFixed(1)); LIQ.setAttribute('height',L.toFixed(1)); LIQ.setAttribute('fill',col);
    SURF.setAttribute('transform','translate(0 '+(top+.5).toFixed(1)+')'); SURF.style.opacity=L>3?1:0;
    WAVE.setAttribute('fill',foam>1?'#c08a52':col);
    FOAM.setAttribute('y',top.toFixed(1)); FOAM.setAttribute('height',foam.toFixed(1));
    BUBS.setAttribute('transform','translate(0 '+(top+Math.max(4,foam*.6)).toFixed(1)+')');
    pr.classList.toggle('bloom',P>3.35&&P<4.3);
    GR.setAttribute('y',(468-G).toFixed(1)); GR.setAttribute('height',G.toFixed(1)); GRN.setAttribute('opacity',G>8?.9:0);
    /* spoon tips the grounds in */
    var sin=ez(seg(P,2.02,2.22)), stip=ez(seg(P,2.22,2.42)), sout=ez(seg(P,2.82,3.0));
    SP.setAttribute('transform','translate('+((1-sin)*60+sout*60).toFixed(1)+' '+((1-sin)*-30).toFixed(1)+') rotate('+(-38*stip*(1-sout)).toFixed(2)+' 192 112)');
    SP.style.opacity=(sin*(1-sout)).toFixed(3);
    var f=seg(P,2.3,2.82);
    FA.setAttribute('transform','translate(0 '+(f*228).toFixed(1)+')'); FA.style.opacity=(f>0&&f<1?Math.min(1,f*6)*Math.min(1,(1-f)*5):0).toFixed(3);
    /* kettle stream lands on the surface */
    var kon=cl(0,(tilt-.8)/.2,1);
    KS.setAttribute('d','M192 72 Q187 '+((72+top)/2).toFixed(0)+' 185 '+(72+(top-72)*kon).toFixed(1));
    KS.style.opacity=kon>0?.9:0;
    /* steep dial counts down the four minutes */
    var don=ez(seg(P,4.55,4.7))*(1-ez(seg(P,5.02,5.18))), dpp=seg(P,4.7,5.0), left=Math.ceil(240*(1-dpp));
    DIAL.style.opacity=don.toFixed(3); DP.setAttribute('stroke-dashoffset',(213.6*(1-dpp)).toFixed(1));
    MIN.textContent=Math.floor(left/60)+':'+('0'+left%60).slice(-2);
    /* plunge, tilt, pour */
    PL.setAttribute('transform','translate(0 '+(256*ez(seg(P,5.02,5.45))).toFixed(1)+')');
    var pt=hold(P,5.45,6.02);
    PRS.setAttribute('transform','rotate('+(14*pt).toFixed(2)+' 260 486)');
    var c=40*ez(seg(P,5.55,5.95)), ctop=496-c;
    CF.setAttribute('y',ctop.toFixed(1)); CF.setAttribute('height',c.toFixed(1));
    CC.setAttribute('y',ctop.toFixed(1)); CC.setAttribute('height',(c>4?4:0));
    var pon=cl(0,(pt-.8)/.2,1);
    PS.setAttribute('d','M346 174 Q347 '+((174+ctop)/2).toFixed(0)+' 344 '+(174+(ctop-174)*pon).toFixed(1));
    PS.style.opacity=pon>0?1:0;
    pr.classList.toggle('cst',P>5.9);
  }
  var ticking=false, lastP=-1;
  function update(){ ticking=false; var r=sec.getBoundingClientRect(); if(r.bottom<-200||r.top>window.innerHeight+200) return;
    var P=progress(); if(Math.abs(P-lastP)<.0005) return; lastP=P; render(P); }
  function onS(){ if(!ticking){ ticking=true; requestAnimationFrame(update); } }
  window.addEventListener('scroll',onS,{passive:true}); window.addEventListener('resize',function(){lastP=-1;onS()});
  render(0); update();
})();
/* header: solid after the hero, hides on the way down and returns on the way up; section counter and progress */
(function(){
  var root=document.documentElement, top=document.getElementById('top'), hero=document.querySelector('.hcard'); if(!top) return;
  if(!top) return;
  var secs=[].slice.call(document.querySelectorAll('[data-sec]')), sn=document.getElementById('secn'), sl=document.getElementById('secl');
  var offs=[], heroEnd=0, hh=top.offsetHeight, lastY=window.scrollY, hidden=false, ticking=false, cur=-2;
  function measure(){ hh=top.offsetHeight+(parseFloat(getComputedStyle(top).top)||0); var y=window.scrollY; heroEnd=hero?hero.getBoundingClientRect().bottom+y:400; offs=secs.map(function(s){return s.getBoundingClientRect().top+y;}); if(!hidden) root.style.setProperty('--ht',hh+'px'); }
  function setHidden(h){ if(h===hidden) return; hidden=h; top.classList.toggle('hide',h); root.style.setProperty('--ht',(h?0:hh)+'px'); }
  function update(){
    ticking=false;
    var y=window.scrollY, dy=y-lastY, vh=window.innerHeight;
    var past=y>heroEnd-hh-12; top.classList.toggle('solid',past); root.classList.toggle('past-hero',past);
    if(root.classList.contains('menu-open')||y<heroEnd-hh) setHidden(false);
    else if(dy>6) setHidden(true);
    else if(dy<-6) setHidden(false);
    if(dy>6||dy<-6) lastY=y;
    var max=root.scrollHeight-vh; top.style.setProperty('--p',(max>0?Math.min(1,y/max):0).toFixed(4));
    var i=-1; for(var k=0;k<offs.length;k++){ if(offs[k]<=y+vh*.35) i=k; }
    if(i!==cur && i>=0){ cur=i; sn.textContent=(i<9?'0':'')+(i+1); sl.textContent=secs[i].getAttribute('data-sec'); }
  }
  function onScroll(){ if(!ticking){ ticking=true; requestAnimationFrame(update); } }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',function(){ measure(); onScroll(); });
  window.addEventListener('load',function(){ measure(); onScroll(); });
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ measure(); onScroll(); });
  top.addEventListener('focusin',function(){ setHidden(false); });
  measure(); update();
})();
/* map: a place in the list lights up its pin and walking route */
(function(){
  var map=document.querySelector('.emap'); if(!map) return;
  var rows=[].slice.call(document.querySelectorAll('.loc .row[data-pin]'));
  function set(k){
    [].forEach.call(map.querySelectorAll('[data-pin]'),function(el){ el.classList.toggle('on',el.getAttribute('data-pin')===k); });
    rows.forEach(function(r){ r.classList.toggle('on',r.getAttribute('data-pin')===k); });
    map.classList.toggle('has',!!k);
  }
  rows.forEach(function(r){
    var k=r.getAttribute('data-pin');
    r.addEventListener('mouseenter',function(){set(k)}); r.addEventListener('focus',function(){set(k)}); r.addEventListener('click',function(){set(k)});
  });
  [].forEach.call(map.querySelectorAll('.pin'),function(pn){ pn.addEventListener('click',function(){ var k=pn.getAttribute('data-pin'); set(k); var t=document.getElementById('t1'); if(t&&t.getAttribute('aria-selected')!=='true') t.click(); }); });
  set('nc');
})();
