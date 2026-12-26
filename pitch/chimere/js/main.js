(()=>{var Gl=Object.defineProperty;var Vl=(i,t,e)=>t in i?Gl(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var ct=(i,t,e)=>Vl(i,typeof t!="symbol"?t+"":t,e);var xa="1.3.32";function Ea(i,t,e){return Math.max(i,Math.min(t,e))}function Wl(i,t,e){return(1-e)*i+e*t}function Xl(i,t,e,n){return Wl(i,t,1-Math.exp(-e*n))}function va(i,t){return(i%t+t)%t}var Ql=.05,Yl=class{constructor(){ct(this,"isRunning",!1);ct(this,"value",0);ct(this,"from",0);ct(this,"to",0);ct(this,"currentTime",0);ct(this,"lerp");ct(this,"duration");ct(this,"easing");ct(this,"onUpdate")}advance(i){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=i;let e=Ea(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=Xl(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<Ql&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(i,t,{lerp:e,duration:n,easing:s,onStart:r,onUpdate:a}){this.from=this.value=i,this.to=t,this.lerp=e,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=a}};function Jl(i,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(this,n)},t)}}var Kl=class{constructor(i,t,{autoResize:e=!0,debounce:n=250}={}){ct(this,"wrapper");ct(this,"content");ct(this,"width",0);ct(this,"height",0);ct(this,"scrollHeight",0);ct(this,"scrollWidth",0);ct(this,"debouncedResize");ct(this,"wrapperResizeObserver");ct(this,"contentResizeObserver");ct(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});ct(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});ct(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=i,this.content=t,e&&(this.debouncedResize=Jl(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},wa=class{constructor(){ct(this,"events",{})}emit(i,...t){let e=this.events[i]||[];for(let n=0,s=e.length;n<s;n++)e[n]?.(...t)}on(i,t){return this.events[i]?this.events[i].push(t):this.events[i]=[t],()=>{this.events[i]=this.events[i]?.filter(e=>t!==e)}}off(i,t){this.events[i]=this.events[i]?.filter(e=>t!==e)}destroy(){this.events={}}},ya=40,jl=.875,Zl=new Set(["button","checkbox","image","reset","submit"]);function ql(i,t){return i instanceof HTMLElement?i.matches("button, summary")||i instanceof HTMLInputElement&&Zl.has(i.type)?t===" ":i.isContentEditable||i.matches("input, textarea, select, video, audio, embed, object")||i.localName.includes("-")&&!i.shadowRoot:!1}function $l({key:i,shiftKey:t},e,n,s){if(t&&i!==" ")return;let r=e*jl;if(i==="ArrowUp")return{deltaX:0,deltaY:-40};if(i==="ArrowDown")return{deltaX:0,deltaY:ya};if(i==="ArrowLeft")return{deltaX:-40,deltaY:0};if(i==="ArrowRight")return{deltaX:ya,deltaY:0};if(i==="PageUp")return{deltaX:0,deltaY:-r};if(i==="PageDown")return{deltaX:0,deltaY:r};if(i===" ")return{deltaX:0,deltaY:t?-r:r};if(i==="Home")return{deltaX:0,deltaY:-n};if(i==="End")return{deltaX:0,deltaY:s-n}}var th=100/6,yn={passive:!1};function Ma(i,t){return i===1?th:i===2?t:1}var eh=class{constructor(i,t={wheelMultiplier:1,touchMultiplier:1}){ct(this,"element");ct(this,"options");ct(this,"touchStart",{x:0,y:0});ct(this,"lastDelta",{x:0,y:0});ct(this,"window",{width:0,height:0});ct(this,"emitter",new wa);ct(this,"onTouchStart",i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})});ct(this,"onTouchMove",i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i,n=-(t-this.touchStart.x)*this.options.touchMultiplier,s=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})});ct(this,"onTouchEnd",i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})});ct(this,"onWheel",i=>{let{deltaMode:t}=i,{deltaX:e,deltaY:n}=i,s=Ma(t,this.window.width),r=Ma(t,this.window.height);e*=s,n*=r,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:i})});ct(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=i,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,yn),this.element.addEventListener("touchstart",this.onTouchStart,yn),this.element.addEventListener("touchmove",this.onTouchMove,yn),this.element.addEventListener("touchend",this.onTouchEnd,yn)}on(i,t){return this.emitter.on(i,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,yn),this.element.removeEventListener("touchstart",this.onTouchStart,yn),this.element.removeEventListener("touchmove",this.onTouchMove,yn),this.element.removeEventListener("touchend",this.onTouchEnd,yn)}},Sa=i=>Math.min(1,1.001-2**(-10*i)),Fi=new WeakMap,Aa=class ba{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:c,easing:l,lerp:h=.1,infinite:u=!1,orientation:f="vertical",gestureOrientation:p=f==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:x=1,autoResize:m=!0,prevent:d,virtualScroll:E,overscroll:v=!0,autoRaf:A=!1,anchors:b=!1,autoToggle:T=!1,allowNestedScroll:R=!1,__experimental__naiveDimensions:k=!1,naiveDimensions:S=k,stopInertiaOnNavigate:_=!1,respectReducedMotion:V=!0,smoothKeyboard:j=!1}={}){ct(this,"_isScrolling",!1);ct(this,"_isStopped",!1);ct(this,"_isLocked",!1);ct(this,"_isManuallyLocked",!1);ct(this,"_preventNextNativeScrollEvent",!1);ct(this,"_resetVelocityTimeout",null);ct(this,"_rafId",null);ct(this,"_isDraggingSelection",!1);ct(this,"_pressedNode",null);ct(this,"nestedInstances",new Set);ct(this,"_nestedSweepFrame",0);ct(this,"_adopter",null);ct(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));ct(this,"isTouching");ct(this,"isIos");ct(this,"time",0);ct(this,"userData",{});ct(this,"lastVelocity",0);ct(this,"velocity",0);ct(this,"direction",0);ct(this,"options");ct(this,"targetScroll");ct(this,"animatedScroll");ct(this,"animate",new Yl);ct(this,"emitter",new wa);ct(this,"dimensions");ct(this,"virtualScroll");ct(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});ct(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});ct(this,"onTransitionEnd",t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});ct(this,"onClick",t=>{let e=t.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let s=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:a}=s,o=document.getElementById(a.slice(1))?a:a.replace(/(?:%[\da-f]{2})+/gi,c=>{try{return decodeURIComponent(c)}catch{return c}});this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}});ct(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});ct(this,"onPress",t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))});ct(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});ct(this,"onKeyDown",t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(ql(e[0],t.key))return;let n=this._pressedNode?.deref();if(e[0]===document.body&&n?.isConnected){e=[];for(let r=n;r;r=r.parentNode??r.host??null)e.push(r)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let s=$l(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?va(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:t},e)});ct(this,"onVirtualScroll",(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:n,deltaY:s,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:s,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let a=r.type.includes("touch"),o=r.type.includes("wheel"),c=r.type==="keydown";if(a&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let l=n===0&&s===0;if(this.options.syncTouch&&a&&r.type==="touchstart"&&l&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&n===0,u=this.options.allowNestedScroll==="smooth";if(l||h&&!u)return;let f=Math.abs(n)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;let p=e.slice(0,e.indexOf(this.rootElement)),g=this.options.prevent,x=T=>typeof g=="function"&&g?.(T)||T.hasAttribute?.("data-lenis-prevent")||f==="vertical"&&T.hasAttribute?.("data-lenis-prevent-vertical")||f==="horizontal"&&T.hasAttribute?.("data-lenis-prevent-horizontal")||a&&T.hasAttribute?.("data-lenis-prevent-touch")||o&&T.hasAttribute?.("data-lenis-prevent-wheel")||c&&T.hasAttribute?.("data-lenis-prevent-keyboard"),m=p.find(T=>T instanceof HTMLElement&&(x(T)||(this.options.allowNestedScroll||c)&&this.hasNestedScroll(T,{deltaX:n,deltaY:s})));if(m){u&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!p.slice(p.indexOf(m)).some(T=>T instanceof HTMLElement&&x(T))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,t);return}if(h)return;let d=this.options.syncTouch&&a||this.options.smoothWheel&&o||c,E=!d&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!E){r.cancelable&&r.preventDefault();return}if(!d){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let v=s;this.options.gestureOrientation==="both"?v=Math.abs(s)>Math.abs(n)?s:n:this.options.gestureOrientation==="horizontal"&&(v=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?v:s)>0||this.animatedScroll===this.limit&&(this._adopter?v:s)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let A=a&&this.options.syncTouch,b=a&&r.type==="touchend";b&&(v=Math.sign(v)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+v,{programmatic:!1,...A?{lerp:b?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});ct(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});ct(this,"raf",t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=xa,window.lenis||(window.lenis={}),window.lenis.version=xa,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof c=="number"&&typeof l!="function"?l=Sa:typeof l=="function"&&typeof c!="number"&&(c=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:a,touchInertiaExponent:o,duration:c,easing:l,lerp:h,infinite:u,gestureOrientation:p,orientation:f,touchMultiplier:g,wheelMultiplier:x,autoResize:m,prevent:d,virtualScroll:E,overscroll:v,autoRaf:A,anchors:b,autoToggle:T,allowNestedScroll:R,naiveDimensions:S,stopInertiaOnNavigate:_,respectReducedMotion:V,smoothKeyboard:j},this.dimensions=new Kl(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new eh(n,{touchMultiplier:g,wheelMultiplier:x}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Fi.set(this.rootElement,this)}static get(t){return Fi.get(t)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Fi.get(this.rootElement)===this&&Fi.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let s=e.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],a=s[s.length-1],o=40,c=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=o,l=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=o;return c||l}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:a=r?this.options.lerp:void 0,duration:o=r?this.options.duration:void 0,easing:c=r?this.options.easing:void 0,onStart:l,onComplete:h,force:u=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?n=!0:(a=1,o=void 0,c=void 0)),(this.isStopped||this._isLocked)&&!u)return;let p=t,g=e;if(typeof p=="string"&&["top","left","start","#"].includes(p))p=0;else if(typeof p=="string"&&["bottom","right","end"].includes(p))p=this.limit;else{let x=null;if(typeof p=="string"?(x=p.startsWith("#")?document.getElementById(p.slice(1)):document.querySelector(p),x||(p==="#top"?p=0:console.warn("Lenis: Target not found",p))):p instanceof Element&&(x=p),x){if(this.options.wrapper!==window){let b=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?b.left:b.top}let m=x.getBoundingClientRect(),d=getComputedStyle(x),E=this.isHorizontal?Number.parseFloat(d.scrollMarginLeft):Number.parseFloat(d.scrollMarginTop),v=getComputedStyle(this.rootElement),A=this.isHorizontal?Number.parseFloat(v.scrollPaddingLeft):Number.parseFloat(v.scrollPaddingTop);p=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(E)?0:E)-(Number.isNaN(A)?0:A)}}if(typeof p=="number"){if(p+=g,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let x=p-this.animatedScroll;x>this.limit/2?p-=this.limit:x<-this.limit/2&&(p+=this.limit)}}else p=Ea(0,p,this.limit);if(p===this.targetScroll){l?.(this),h?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=p,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=p),typeof o=="number"&&typeof c!="function"?c=Sa:typeof c=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,p,{duration:o,easing:c,lerp:a,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",l?.(this)},onUpdate:(x,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=x-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=x,this.setScroll(this.scroll),r&&(this.targetScroll=x),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Fi.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),s=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,a=s&&!r?"horizontal":"vertical",o=window.lenis?.horizontal,c=new ba({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});c._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(c),e.event.type.includes("touch")&&(c.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,c.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,c.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,c.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),c.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let s=Date.now();t._lenis||(t._lenis={});let r=t._lenis,a,o,c,l,h,u,f,p,g,x;if(s-(r.time??0)>2e3){r.time=Date.now();let R=window.getComputedStyle(t);if(r.computedStyle=R,a=["auto","overlay","scroll"].includes(R.overflowX),o=["auto","overlay","scroll"].includes(R.overflowY),h=["auto"].includes(R.overscrollBehaviorX),u=["auto"].includes(R.overscrollBehaviorY),r.hasOverflowX=a,r.hasOverflowY=o,!(a||o))return!1;f=t.scrollWidth,p=t.scrollHeight,g=t.clientWidth,x=t.clientHeight,c=f>g,l=p>x,r.isScrollableX=c,r.isScrollableY=l,r.scrollWidth=f,r.scrollHeight=p,r.clientWidth=g,r.clientHeight=x,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=u}else c=r.isScrollableX,l=r.isScrollableY,a=r.hasOverflowX,o=r.hasOverflowY,f=r.scrollWidth,p=r.scrollHeight,g=r.clientWidth,x=r.clientHeight,h=r.hasOverscrollBehaviorX,u=r.hasOverscrollBehaviorY;if(!(a&&c||o&&l))return!1;let m=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",d,E,v,A,b,T;if(m==="horizontal")d=Math.round(t.scrollLeft),E=f-g,v=e,A=a,b=c,T=h;else if(m==="vertical")d=Math.round(t.scrollTop),E=p-x,v=n,A=o,b=l,T=u;else return!1;return!T&&(d>=E||d<=0)?!0:(v>0?d<E:d>0)&&A&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?va(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var nh=0,_a=1,ih=2;var jc=1,sh=2,un=3,ke=0,Me=1,dn=2;var Tn=0,mn=1,Us=2,Ta=3,Ra=4,Qo=5,Gn=100,rh=101,oh=102,Ca=103,Pa=104,ah=200,rr=201,ch=202,lh=203,qr=204,$r=205,hh=206,uh=207,fh=208,dh=209,ph=210,mh=211,gh=212,xh=213,vh=214,yh=0,Mh=1,Sh=2,Fs=3,Eh=4,wh=5,Ah=6,bh=7,Zc=0,_h=1,Th=2,Rn=0,Rh=1,Ch=2,Ph=3,Lh=4,Ih=5;var qc=300,wi=301,Ai=302,to=303,eo=304,or=306,no=1e3,Qe=1001,io=1002,be=1003,La=1004;var vr=1005;var Oe=1006,Dh=1007;var Qi=1008;var Cn=1009,Uh=1010,Fh=1011,Yo=1012,$c=1013,bn=1014,_n=1015,Yi=1016,tl=1017,el=1018,Wn=1020,Bh=1021,Ye=1023,Nh=1024,zh=1025,Xn=1026,bi=1027,Oh=1028,nl=1029,Hh=1030,il=1031,sl=1033,yr=33776,Mr=33777,Sr=33778,Er=33779,Ia=35840,Da=35841,Ua=35842,Fa=35843,kh=36196,Ba=37492,Na=37496,za=37808,Oa=37809,Ha=37810,ka=37811,Ga=37812,Va=37813,Wa=37814,Xa=37815,Qa=37816,Ya=37817,Ja=37818,Ka=37819,ja=37820,Za=37821,wr=36492,qa=36494,$a=36495,Gh=36283,tc=36284,ec=36285,nc=36286;var Bs=2300,Ns=2301,Ar=2302,ic=2400,sc=2401,rc=2402;var rl=3e3,Qn=3001,Vh=3200,Wh=3201,Xh=0,Qh=1,He="",de="srgb",Je="srgb-linear",Jo="display-p3",ar="display-p3-linear",zs="linear",$t="srgb",Os="rec709",Hs="p3";var ii=7680;var oc=519,Yh=512,Jh=513,Kh=514,jh=515,Zh=516,qh=517,$h=518,tu=519,ac=35044;var cc="300 es",so=1035,pn=2e3,ks=2001,Pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var br=Math.PI/180,ro=180/Math.PI;function ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xe[i&255]+xe[i>>8&255]+xe[i>>16&255]+xe[i>>24&255]+"-"+xe[t&255]+xe[t>>8&255]+"-"+xe[t>>16&15|64]+xe[t>>24&255]+"-"+xe[e&63|128]+xe[e>>8&255]+"-"+xe[e>>16&255]+xe[e>>24&255]+xe[n&255]+xe[n>>8&255]+xe[n>>16&255]+xe[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function eu(i,t){return(i%t+t)%t}function _r(i,t,e){return(1-e)*i+e*t}function lc(i){return(i&i-1)===0&&i!==0}function oo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var St=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],E=s[1],v=s[4],A=s[7],b=s[2],T=s[5],R=s[8];return r[0]=a*x+o*E+c*b,r[3]=a*m+o*v+c*T,r[6]=a*d+o*A+c*R,r[1]=l*x+h*E+u*b,r[4]=l*m+h*v+u*T,r[7]=l*d+h*A+u*R,r[2]=f*x+p*E+g*b,r[5]=f*m+p*v+g*T,r[8]=f*d+p*A+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,p=l*r-a*c,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Tr.makeScale(t,e)),this}rotate(t){return this.premultiply(Tr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Tr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tr=new Nt;function ol(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nu(){let i=Gs("canvas");return i.style.display="block",i}var hc={};function Gi(i){i in hc||(hc[i]=!0,console.warn(i))}var uc=new Nt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),fc=new Nt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),cs={[Je]:{transfer:zs,primaries:Os,toReference:i=>i,fromReference:i=>i},[de]:{transfer:$t,primaries:Os,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ar]:{transfer:zs,primaries:Hs,toReference:i=>i.applyMatrix3(fc),fromReference:i=>i.applyMatrix3(uc)},[Jo]:{transfer:$t,primaries:Hs,toReference:i=>i.convertSRGBToLinear().applyMatrix3(fc),fromReference:i=>i.applyMatrix3(uc).convertLinearToSRGB()}},iu=new Set([Je,ar]),Qt={enabled:!0,_workingColorSpace:Je,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(i){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!i},get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!iu.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=cs[t].toReference,s=cs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return cs[i].primaries},getTransfer:function(i){return i===He?zs:cs[i].transfer}};function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var si,Vs=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{si===void 0&&(si=Gs("canvas")),si.width=t.width,si.height=t.height;let n=si.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=si}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},su=0,Ws=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=ji(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cr(s[a].image)):r.push(Cr(s[a]))}else r=Cr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Cr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vs.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ru=0,Ke=class i extends Pn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qe,s=Qe,r=Oe,a=Qi,o=Ye,c=Cn,l=i.DEFAULT_ANISOTROPY,h=He){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=ji(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Gi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Qn?de:He),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case no:t.x=t.x-Math.floor(t.x);break;case Qe:t.x=t.x<0?0:1;break;case io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case no:t.y=t.y-Math.floor(t.y);break;case Qe:t.y=t.y<0?0:1;break;case io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Gi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===de?Qn:rl}set encoding(t){Gi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Qn?de:He}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=qc;Ke.DEFAULT_ANISOTROPY=1;var pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,A=(p+1)/2,b=(d+1)/2,T=(h+f)/4,R=(u+x)/4,k=(g+m)/4;return v>A&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=R/n):A>b?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=T/s,r=k/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=R/r,s=k/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-x)/E,this.z=(f-h)/E,this.w=Math.acos((l+p+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends Pn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Gi("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Qn?de:He),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ws(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends ao{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xs=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var co=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==p||h!==g){let m=1-o,d=c*f+l*p+h*g+u*x,E=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let b=Math.sqrt(v),T=Math.atan2(b,d*E);m=Math.sin(m*T)/b,o=Math.sin(o*T)/b}let A=o*E;if(c=c*m+f*A,l=l*m+p*A,h=h*m+g*A,u=u*m+x*A,m===1-o){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-o*p,t[e+2]=l*g+h*p+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e!==!1&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this._onChangeCallback(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pr.copy(this).projectOnVector(t),this.sub(Pr)}reflect(t){return this.sub(Pr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pr=new P,dc=new Ln,Yn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ve.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ve.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ve.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ve):Ve.fromBufferAttribute(r,a),Ve.applyMatrix4(t.matrixWorld),this.expandByPoint(Ve);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ls.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ls.copy(n.boundingBox)),ls.applyMatrix4(t.matrixWorld),this.union(ls)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ve),Ve.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ni),hs.subVectors(this.max,Ni),ri.subVectors(t.a,Ni),oi.subVectors(t.b,Ni),ai.subVectors(t.c,Ni),Mn.subVectors(oi,ri),Sn.subVectors(ai,oi),Nn.subVectors(ri,ai);let e=[0,-Mn.z,Mn.y,0,-Sn.z,Sn.y,0,-Nn.z,Nn.y,Mn.z,0,-Mn.x,Sn.z,0,-Sn.x,Nn.z,0,-Nn.x,-Mn.y,Mn.x,0,-Sn.y,Sn.x,0,-Nn.y,Nn.x,0];return!Lr(e,ri,oi,ai,hs)||(e=[1,0,0,0,1,0,0,0,1],!Lr(e,ri,oi,ai,hs))?!1:(us.crossVectors(Mn,Sn),e=[us.x,us.y,us.z],Lr(e,ri,oi,ai,hs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ve).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ve).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},on=[new P,new P,new P,new P,new P,new P,new P,new P],Ve=new P,ls=new Yn,ri=new P,oi=new P,ai=new P,Mn=new P,Sn=new P,Nn=new P,Ni=new P,hs=new P,us=new P,zn=new P;function Lr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zn.fromArray(i,r);let o=s.x*Math.abs(zn.x)+s.y*Math.abs(zn.y)+s.z*Math.abs(zn.z),c=t.dot(zn),l=e.dot(zn),h=n.dot(zn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ou=new Yn,zi=new P,Ir=new P,_i=class{constructor(t=new P,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ou.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zi.subVectors(t,this.center);let e=zi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ir.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zi.copy(t.center).add(Ir)),this.expandByPoint(zi.copy(t.center).sub(Ir))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},an=new P,Dr=new P,fs=new P,En=new P,Ur=new P,ds=new P,Fr=new P,Qs=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,an)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=an.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(an.copy(this.origin).addScaledVector(this.direction,e),an.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Dr.copy(t).add(e).multiplyScalar(.5),fs.copy(e).sub(t).normalize(),En.copy(this.origin).sub(Dr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fs),o=En.dot(this.direction),c=-En.dot(fs),l=En.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Dr).addScaledVector(fs,f),p}intersectSphere(t,e){an.subVectors(t.center,this.origin);let n=an.dot(this.direction),s=an.dot(an)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,an)!==null}intersectTriangle(t,e,n,s,r){Ur.subVectors(e,t),ds.subVectors(n,t),Fr.crossVectors(Ur,ds);let a=this.direction.dot(Fr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;En.subVectors(this.origin,t);let c=o*this.direction.dot(ds.crossVectors(En,ds));if(c<0)return null;let l=o*this.direction.dot(Ur.cross(En));if(l<0||c+l>a)return null;let h=-o*En.dot(Fr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,p,g,x,m)}set(t,e,n,s,r,a,o,c,l,h,u,f,p,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ci.setFromMatrixColumn(t,0).length(),r=1/ci.setFromMatrixColumn(t,1).length(),a=1/ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,g=l*h,x=l*u;e[0]=f+x*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,g=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,p=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(au,t,cu)}lookAt(t,e,n){let s=this.elements;return De.subVectors(t,e),De.lengthSq()===0&&(De.z=1),De.normalize(),wn.crossVectors(n,De),wn.lengthSq()===0&&(Math.abs(n.z)===1?De.x+=1e-4:De.z+=1e-4,De.normalize(),wn.crossVectors(n,De)),wn.normalize(),ps.crossVectors(De,wn),s[0]=wn.x,s[4]=ps.x,s[8]=De.x,s[1]=wn.y,s[5]=ps.y,s[9]=De.y,s[2]=wn.z,s[6]=ps.z,s[10]=De.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],E=n[3],v=n[7],A=n[11],b=n[15],T=s[0],R=s[4],k=s[8],S=s[12],_=s[1],V=s[5],j=s[9],Z=s[13],L=s[2],H=s[6],Q=s[10],W=s[14],q=s[3],X=s[7],Y=s[11],I=s[15];return r[0]=a*T+o*_+c*L+l*q,r[4]=a*R+o*V+c*H+l*X,r[8]=a*k+o*j+c*Q+l*Y,r[12]=a*S+o*Z+c*W+l*I,r[1]=h*T+u*_+f*L+p*q,r[5]=h*R+u*V+f*H+p*X,r[9]=h*k+u*j+f*Q+p*Y,r[13]=h*S+u*Z+f*W+p*I,r[2]=g*T+x*_+m*L+d*q,r[6]=g*R+x*V+m*H+d*X,r[10]=g*k+x*j+m*Q+d*Y,r[14]=g*S+x*Z+m*W+d*I,r[3]=E*T+v*_+A*L+b*q,r[7]=E*R+v*V+A*H+b*X,r[11]=E*k+v*j+A*Q+b*Y,r[15]=E*S+v*Z+A*W+b*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*p-n*c*p)+x*(+e*c*p-e*l*f+r*a*f-s*a*p+s*l*h-r*c*h)+m*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+d*(-s*o*h-e*c*u+e*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],E=u*m*l-x*f*l+x*c*p-o*m*p-u*c*d+o*f*d,v=g*f*l-h*m*l-g*c*p+a*m*p+h*c*d-a*f*d,A=h*x*l-g*u*l+g*o*p-a*x*p-h*o*d+a*u*d,b=g*u*c-h*x*c-g*o*f+a*x*f+h*o*m-a*u*m,T=e*E+n*v+s*A+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=E*R,t[1]=(x*f*r-u*m*r-x*s*p+n*m*p+u*s*d-n*f*d)*R,t[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*d+n*c*d)*R,t[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*p-n*c*p)*R,t[4]=v*R,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*R,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*d-e*c*d)*R,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*p+e*c*p)*R,t[8]=A*R,t[9]=(g*u*r-h*x*r-g*n*p+e*x*p+h*n*d-e*u*d)*R,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*d+e*o*d)*R,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*p-e*o*p)*R,t[12]=b*R,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*R,t[14]=(g*o*s-a*x*s-g*n*c+e*x*c+a*n*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*f+e*o*f)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,p=r*h,g=r*u,x=a*h,m=a*u,d=o*u,E=c*l,v=c*h,A=c*u,b=n.x,T=n.y,R=n.z;return s[0]=(1-(x+d))*b,s[1]=(p+A)*b,s[2]=(g-v)*b,s[3]=0,s[4]=(p-A)*T,s[5]=(1-(f+d))*T,s[6]=(m+E)*T,s[7]=0,s[8]=(g+v)*R,s[9]=(m-E)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ci.set(s[0],s[1],s[2]).length(),a=ci.set(s[4],s[5],s[6]).length(),o=ci.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],We.copy(this);let l=1/r,h=1/a,u=1/o;return We.elements[0]*=l,We.elements[1]*=l,We.elements[2]*=l,We.elements[4]*=h,We.elements[5]*=h,We.elements[6]*=h,We.elements[8]*=u,We.elements[9]*=u,We.elements[10]*=u,e.setFromRotationMatrix(We),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=pn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(o===pn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ks)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=pn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*l,p=(n+s)*h,g,x;if(o===pn)g=(a+r)*u,x=-2*u;else if(o===ks)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ci=new P,We=new se,au=new P(0,0,0),cu=new P(1,1,1),wn=new P,ps=new P,De=new P,pc=new se,mc=new Ln,Ys=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mc.setFromEuler(this),this.setFromQuaternion(mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ys.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lu=0,gc=new P,li=new Ln,cn=new se,ms=new P,Oi=new P,hu=new P,uu=new Ln,xc=new P(1,0,0),vc=new P(0,1,0),yc=new P(0,0,1),fu={type:"added"},du={type:"removed"},Ge=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Ys,n=new Ln,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Nt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return li.setFromAxisAngle(t,e),this.quaternion.multiply(li),this}rotateOnWorldAxis(t,e){return li.setFromAxisAngle(t,e),this.quaternion.premultiply(li),this}rotateX(t){return this.rotateOnAxis(xc,t)}rotateY(t){return this.rotateOnAxis(vc,t)}rotateZ(t){return this.rotateOnAxis(yc,t)}translateOnAxis(t,e){return gc.copy(t).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xc,t)}translateY(t){return this.translateOnAxis(vc,t)}translateZ(t){return this.translateOnAxis(yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ms.copy(t):ms.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(Oi,ms,this.up):cn.lookAt(ms,Oi,this.up),this.quaternion.setFromRotationMatrix(cn),s&&(cn.extractRotation(s.matrixWorld),li.setFromRotationMatrix(cn),this.quaternion.premultiply(li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(fu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(du)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(cn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e){let n=[];this[t]===e&&n.push(this);for(let s=0,r=this.children.length;s<r;s++){let a=this.children[s].getObjectsByProperty(t,e);a.length>0&&(n=n.concat(a))}return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,t,hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,uu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ge.DEFAULT_UP=new P(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xe=new P,ln=new P,Br=new P,hn=new P,hi=new P,ui=new P,Mc=new P,Nr=new P,zr=new P,Or=new P,gs=!1,yi=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xe.subVectors(t,e),s.cross(Xe);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xe.subVectors(s,e),ln.subVectors(n,e),Br.subVectors(t,e);let a=Xe.dot(Xe),o=Xe.dot(ln),c=Xe.dot(Br),l=ln.dot(ln),h=ln.dot(Br),u=a*l-o*o;if(u===0)return r.set(-2,-1,-1);let f=1/u,p=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hn),hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getUV(t,e,n,s,r,a,o,c){return gs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),gs=!0),this.getInterpolation(t,e,n,s,r,a,o,c)}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,hn),c.setScalar(0),c.addScaledVector(r,hn.x),c.addScaledVector(a,hn.y),c.addScaledVector(o,hn.z),c}static isFrontFacing(t,e,n,s){return Xe.subVectors(n,e),ln.subVectors(t,e),Xe.cross(ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xe.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Xe.cross(ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return gs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),gs=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;hi.subVectors(s,n),ui.subVectors(r,n),Nr.subVectors(t,n);let c=hi.dot(Nr),l=ui.dot(Nr);if(c<=0&&l<=0)return e.copy(n);zr.subVectors(t,s);let h=hi.dot(zr),u=ui.dot(zr);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(hi,a);Or.subVectors(t,r);let p=hi.dot(Or),g=ui.dot(Or);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(ui,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Mc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Mc,o);let d=1/(m+x+f);return a=x*d,o=f*d,e.copy(n).addScaledVector(hi,a).addScaledVector(ui,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},al={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},xs={h:0,s:0,l:0};function Hr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=eu(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Hr(a,r,t+1/3),this.g=Hr(a,r,t),this.b=Hr(a,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=de){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let n=al[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return Qt.fromWorkingColorSpace(ve.copy(this),t),Math.round(ye(ve.r*255,0,255))*65536+Math.round(ye(ve.g*255,0,255))*256+Math.round(ye(ve.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(ve.copy(this),e);let n=ve.r,s=ve.g,r=ve.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(ve.copy(this),e),t.r=ve.r,t.g=ve.g,t.b=ve.b,t}getStyle(t=de){Qt.fromWorkingColorSpace(ve.copy(this),t);let e=ve.r,n=ve.g,s=ve.b;return t!==de?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(xs);let n=_r(An.h,xs.h,e),s=_r(An.s,xs.s,e),r=_r(An.l,xs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ve=new kt;kt.NAMES=al;var pu=0,Jn=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=mn,this.side=ke,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qr,this.blendDst=$r,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ii,this.stencilZFail=ii,this.stencilZPass=ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mn&&(n.blending=this.blending),this.side!==ke&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qr&&(n.blendSrc=this.blendSrc),this.blendDst!==$r&&(n.blendDst=this.blendDst),this.blendEquation!==Gn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Kn=class extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ce=new P,vs=new St,Se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ac,this.updateRange={offset:0,count:-1},this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vs.fromBufferAttribute(this,e),vs.applyMatrix3(t),this.setXY(e,vs.x,vs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix3(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix4(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyNormalMatrix(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.transformDirection(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ac&&(t.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(t.updateRange=this.updateRange),t}};var Ks=class extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var js=class extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}};var mu=0,ze=new se,kr=new Ge,fi=new P,Ue=new Yn,Hi=new Yn,fe=new P,Fe=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ol(t)?js:Ks)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ze.makeRotationFromQuaternion(t),this.applyMatrix4(ze),this}rotateX(t){return ze.makeRotationX(t),this.applyMatrix4(ze),this}rotateY(t){return ze.makeRotationY(t),this.applyMatrix4(ze),this}rotateZ(t){return ze.makeRotationZ(t),this.applyMatrix4(ze),this}translate(t,e,n){return ze.makeTranslation(t,e,n),this.applyMatrix4(ze),this}scale(t,e,n){return ze.makeScale(t,e,n),this.applyMatrix4(ze),this}lookAt(t){return kr.lookAt(t),kr.updateMatrix(),this.applyMatrix4(kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fi).negate(),this.translate(fi.x,fi.y,fi.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new me(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ue.setFromBufferAttribute(r),this.morphTargetsRelative?(fe.addVectors(this.boundingBox.min,Ue.min),this.boundingBox.expandByPoint(fe),fe.addVectors(this.boundingBox.max,Ue.max),this.boundingBox.expandByPoint(fe)):(this.boundingBox.expandByPoint(Ue.min),this.boundingBox.expandByPoint(Ue.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Ue.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Hi.setFromBufferAttribute(o),this.morphTargetsRelative?(fe.addVectors(Ue.min,Hi.min),Ue.expandByPoint(fe),fe.addVectors(Ue.max,Hi.max),Ue.expandByPoint(fe)):(Ue.expandByPoint(Hi.min),Ue.expandByPoint(Hi.max))}Ue.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)fe.fromBufferAttribute(o,l),c&&(fi.fromBufferAttribute(t,l),fe.add(fi)),s=Math.max(s,n.distanceToSquared(fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let _=0;_<o;_++)l[_]=new P,h[_]=new P;let u=new P,f=new P,p=new P,g=new St,x=new St,m=new St,d=new P,E=new P;function v(_,V,j){u.fromArray(s,_*3),f.fromArray(s,V*3),p.fromArray(s,j*3),g.fromArray(a,_*2),x.fromArray(a,V*2),m.fromArray(a,j*2),f.sub(u),p.sub(u),x.sub(g),m.sub(g);let Z=1/(x.x*m.y-m.x*x.y);isFinite(Z)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(Z),E.copy(p).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar(Z),l[_].add(d),l[V].add(d),l[j].add(d),h[_].add(E),h[V].add(E),h[j].add(E))}let A=this.groups;A.length===0&&(A=[{start:0,count:n.length}]);for(let _=0,V=A.length;_<V;++_){let j=A[_],Z=j.start,L=j.count;for(let H=Z,Q=Z+L;H<Q;H+=3)v(n[H+0],n[H+1],n[H+2])}let b=new P,T=new P,R=new P,k=new P;function S(_){R.fromArray(r,_*3),k.copy(R);let V=l[_];b.copy(V),b.sub(R.multiplyScalar(R.dot(V))).normalize(),T.crossVectors(k,V);let Z=T.dot(h[_])<0?-1:1;c[_*4]=b.x,c[_*4+1]=b.y,c[_*4+2]=b.z,c[_*4+3]=Z}for(let _=0,V=A.length;_<V;++_){let j=A[_],Z=j.start,L=j.count;for(let H=Z,Q=Z+L;H<Q;H+=3)S(n[H+0]),S(n[H+1]),S(n[H+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fe.fromBufferAttribute(t,e),fe.normalize(),t.setXYZ(e,fe.x,fe.y,fe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new Se(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sc=new se,On=new Qs,ys=new _i,Ec=new P,di=new P,pi=new P,mi=new P,Gr=new P,Ms=new P,Ss=new St,Es=new St,ws=new St,wc=new P,Ac=new P,bc=new P,As=new P,bs=new P,Te=class extends Ge{constructor(t=new Fe,e=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ms.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Gr.fromBufferAttribute(u,t),a?Ms.addScaledVector(Gr,h):Ms.addScaledVector(Gr.sub(e),h))}e.add(Ms)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(r),On.copy(t.ray).recast(t.near),!(ys.containsPoint(On.origin)===!1&&(On.intersectSphere(ys,Ec)===null||On.origin.distanceToSquared(Ec)>(t.far-t.near)**2))&&(Sc.copy(r).invert(),On.copy(t.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&On.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,On)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],E=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let A=E,b=v;A<b;A+=3){let T=o.getX(A),R=o.getX(A+1),k=o.getX(A+2);s=_s(this,d,t,n,l,h,u,T,R,k),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let E=o.getX(m),v=o.getX(m+1),A=o.getX(m+2);s=_s(this,a,t,n,l,h,u,E,v,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],E=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let A=E,b=v;A<b;A+=3){let T=A,R=A+1,k=A+2;s=_s(this,d,t,n,l,h,u,T,R,k),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let E=m,v=m+1,A=m+2;s=_s(this,a,t,n,l,h,u,E,v,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function gu(i,t,e,n,s,r,a,o){let c;if(t.side===Me?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ke,o),c===null)return null;bs.copy(o),bs.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(bs);return l<e.near||l>e.far?null:{distance:l,point:bs.clone(),object:i}}function _s(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,di),i.getVertexPosition(c,pi),i.getVertexPosition(l,mi);let h=gu(i,t,e,n,di,pi,mi,As);if(h){s&&(Ss.fromBufferAttribute(s,o),Es.fromBufferAttribute(s,c),ws.fromBufferAttribute(s,l),h.uv=yi.getInterpolation(As,di,pi,mi,Ss,Es,ws,new St)),r&&(Ss.fromBufferAttribute(r,o),Es.fromBufferAttribute(r,c),ws.fromBufferAttribute(r,l),h.uv1=yi.getInterpolation(As,di,pi,mi,Ss,Es,ws,new St),h.uv2=h.uv1),a&&(wc.fromBufferAttribute(a,o),Ac.fromBufferAttribute(a,c),bc.fromBufferAttribute(a,l),h.normal=yi.getInterpolation(As,di,pi,mi,wc,Ac,bc,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new P,materialIndex:0};yi.getNormal(di,pi,mi,u.normal),h.face=u}return h}var jn=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function g(x,m,d,E,v,A,b,T,R,k,S){let _=A/R,V=b/k,j=A/2,Z=b/2,L=T/2,H=R+1,Q=k+1,W=0,q=0,X=new P;for(let Y=0;Y<Q;Y++){let I=Y*V-Z;for(let F=0;F<H;F++){let J=F*_-j;X[x]=J*E,X[m]=I*v,X[d]=L,l.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[d]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(F/R),u.push(1-Y/k),W+=1}}for(let Y=0;Y<k;Y++)for(let I=0;I<R;I++){let F=f+I+H*Y,J=f+I+H*(Y+1),tt=f+(I+1)+H*(Y+1),ot=f+(I+1)+H*Y;c.push(F,J,ot),c.push(J,tt,ot),q+=6}o.addGroup(p,q,S),p+=q,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ti(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ae(i){let t={};for(let e=0;e<i.length;e++){let n=Ti(i[e]);for(let s in n)t[s]=n[s]}return t}function xu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cl(i){return i.getRenderTarget()===null?i.outputColorSpace:Qt.workingColorSpace}var vu={clone:Ti,merge:Ae},yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yu,this.fragmentShader=Mu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ti(t.uniforms),this.uniformsGroups=xu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Zs=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_e=class extends Zs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(br*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gi=-90,xi=1,lo=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _e(gi,xi,t,e);s.layers=this.layers,this.add(s);let r=new _e(gi,xi,t,e);r.layers=this.layers,this.add(r);let a=new _e(gi,xi,t,e);a.layers=this.layers,this.add(a);let o=new _e(gi,xi,t,e);o.layers=this.layers,this.add(o);let c=new _e(gi,xi,t,e);c.layers=this.layers,this.add(c);let l=new _e(gi,xi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qs=class extends Ke{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:wi,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ho=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Gi("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Qn?de:He),this.texture=new qs(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Oe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new jn(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Me,blending:Tn});r.uniforms.tEquirect.value=e;let a=new Te(s,r),o=e.minFilter;return e.minFilter===Qi&&(e.minFilter=Oe),new lo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Vr=new P,Su=new P,Eu=new Nt,fn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vr.subVectors(n,e).cross(Su.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Vr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Eu.getNormalMatrix(t),s=this.coplanarPoint(Vr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hn=new _i,Ts=new P,$s=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,a=new fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],E=s[13],v=s[14],A=s[15];if(n[0].setComponents(c-r,f-l,m-p,A-d).normalize(),n[1].setComponents(c+r,f+l,m+p,A+d).normalize(),n[2].setComponents(c+a,f+h,m+g,A+E).normalize(),n[3].setComponents(c-a,f-h,m-g,A-E).normalize(),n[4].setComponents(c-o,f-u,m-x,A-v).normalize(),e===pn)n[5].setComponents(c+o,f+u,m+x,A+v).normalize();else if(e===ks)n[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(t){return Hn.center.set(0,0,0),Hn.radius=.7071067811865476,Hn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ts.x=s.normal.x>0?t.max.x:t.min.x,Ts.y=s.normal.y>0?t.max.y:t.min.y,Ts.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ll(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wu(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,f=l.usage,p=i.createBuffer();i.bindBuffer(h,p),i.bufferData(h,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)g=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version}}function r(l,h,u){let f=h.array,p=h.updateRange;i.bindBuffer(u,l),p.count===-1?i.bufferSubData(u,0,f):(e?i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);u===void 0?n.set(l,s(l,h)):u.version<l.version&&(r(u.buffer,l,h),u.version=l.version)}return{get:a,remove:o,update:c}}var uo=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let E=d*f-a;for(let v=0;v<l;v++){let A=v*u-r;g.push(A,-E,0),x.push(0,0,1),m.push(v/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<o;E++){let v=E+l*d,A=E+l*(d+1),b=E+1+l*(d+1),T=E+1+l*d;p.push(v,A,T),p.push(A,b,T)}this.setIndex(p),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ru=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Lu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Du=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Fu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ku=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Xu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Qu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Yu=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ku=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ju=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qu="gl_FragColor = linearToOutputTexel( gl_FragColor );",$u=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,tf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,af=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,uf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,gf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	anisotropyV /= material.anisotropy;
	material.anisotropy = saturate( material.anisotropy );
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x - tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x + tbn[ 0 ] * anisotropyV.y;
#endif`,Ef=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Af=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_f=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Cf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,If=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Df=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ff=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,zf=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Of=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Hf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,td=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ed=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,id=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,rd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,od=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ad=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,cd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ld=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,hd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ud=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,fd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,md=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gd=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xd=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Md=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ed=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Td=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rd=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Cd=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Pd=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ld=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ud=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fd=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bd=`#include <common>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Nd=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zd=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Od=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hd=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kd=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gd=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wd=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xd=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qd=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Yd=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jd=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jd=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qd=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$d=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ep=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ft={alphahash_fragment:Au,alphahash_pars_fragment:bu,alphamap_fragment:_u,alphamap_pars_fragment:Tu,alphatest_fragment:Ru,alphatest_pars_fragment:Cu,aomap_fragment:Pu,aomap_pars_fragment:Lu,begin_vertex:Iu,beginnormal_vertex:Du,bsdfs:Uu,iridescence_fragment:Fu,bumpmap_pars_fragment:Bu,clipping_planes_fragment:Nu,clipping_planes_pars_fragment:zu,clipping_planes_pars_vertex:Ou,clipping_planes_vertex:Hu,color_fragment:ku,color_pars_fragment:Gu,color_pars_vertex:Vu,color_vertex:Wu,common:Xu,cube_uv_reflection_fragment:Qu,defaultnormal_vertex:Yu,displacementmap_pars_vertex:Ju,displacementmap_vertex:Ku,emissivemap_fragment:ju,emissivemap_pars_fragment:Zu,colorspace_fragment:qu,colorspace_pars_fragment:$u,envmap_fragment:tf,envmap_common_pars_fragment:ef,envmap_pars_fragment:nf,envmap_pars_vertex:sf,envmap_physical_pars_fragment:gf,envmap_vertex:rf,fog_vertex:of,fog_pars_vertex:af,fog_fragment:cf,fog_pars_fragment:lf,gradientmap_pars_fragment:hf,lightmap_fragment:uf,lightmap_pars_fragment:ff,lights_lambert_fragment:df,lights_lambert_pars_fragment:pf,lights_pars_begin:mf,lights_toon_fragment:xf,lights_toon_pars_fragment:vf,lights_phong_fragment:yf,lights_phong_pars_fragment:Mf,lights_physical_fragment:Sf,lights_physical_pars_fragment:Ef,lights_fragment_begin:wf,lights_fragment_maps:Af,lights_fragment_end:bf,logdepthbuf_fragment:_f,logdepthbuf_pars_fragment:Tf,logdepthbuf_pars_vertex:Rf,logdepthbuf_vertex:Cf,map_fragment:Pf,map_pars_fragment:Lf,map_particle_fragment:If,map_particle_pars_fragment:Df,metalnessmap_fragment:Uf,metalnessmap_pars_fragment:Ff,morphcolor_vertex:Bf,morphnormal_vertex:Nf,morphtarget_pars_vertex:zf,morphtarget_vertex:Of,normal_fragment_begin:Hf,normal_fragment_maps:kf,normal_pars_fragment:Gf,normal_pars_vertex:Vf,normal_vertex:Wf,normalmap_pars_fragment:Xf,clearcoat_normal_fragment_begin:Qf,clearcoat_normal_fragment_maps:Yf,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:Kf,opaque_fragment:jf,packing:Zf,premultiplied_alpha_fragment:qf,project_vertex:$f,dithering_fragment:td,dithering_pars_fragment:ed,roughnessmap_fragment:nd,roughnessmap_pars_fragment:id,shadowmap_pars_fragment:sd,shadowmap_pars_vertex:rd,shadowmap_vertex:od,shadowmask_pars_fragment:ad,skinbase_vertex:cd,skinning_pars_vertex:ld,skinning_vertex:hd,skinnormal_vertex:ud,specularmap_fragment:fd,specularmap_pars_fragment:dd,tonemapping_fragment:pd,tonemapping_pars_fragment:md,transmission_fragment:gd,transmission_pars_fragment:xd,uv_pars_fragment:vd,uv_pars_vertex:yd,uv_vertex:Md,worldpos_vertex:Sd,background_vert:Ed,background_frag:wd,backgroundCube_vert:Ad,backgroundCube_frag:bd,cube_vert:_d,cube_frag:Td,depth_vert:Rd,depth_frag:Cd,distanceRGBA_vert:Pd,distanceRGBA_frag:Ld,equirect_vert:Id,equirect_frag:Dd,linedashed_vert:Ud,linedashed_frag:Fd,meshbasic_vert:Bd,meshbasic_frag:Nd,meshlambert_vert:zd,meshlambert_frag:Od,meshmatcap_vert:Hd,meshmatcap_frag:kd,meshnormal_vert:Gd,meshnormal_frag:Vd,meshphong_vert:Wd,meshphong_frag:Xd,meshphysical_vert:Qd,meshphysical_frag:Yd,meshtoon_vert:Jd,meshtoon_frag:Kd,points_vert:jd,points_frag:Zd,shadow_vert:qd,shadow_frag:$d,sprite_vert:tp,sprite_frag:ep},at={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},$e={basic:{uniforms:Ae([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Ae([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Ae([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Ae([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Ae([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Ae([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Ae([at.points,at.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Ae([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Ae([at.common,at.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Ae([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Ae([at.sprite,at.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:Ae([at.common,at.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:Ae([at.lights,at.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};$e.physical={uniforms:Ae([$e.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var Rs={r:0,b:0,g:0};function np(i,t,e,n,s,r,a){let o=new kt(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(m,d){let E=!1,v=d.isScene===!0?d.background:null;v&&v.isTexture&&(v=(d.backgroundBlurriness>0?e:t).get(v)),v===null?x(o,c):v&&v.isColor&&(x(v,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===or)?(h===void 0&&(h=new Te(new jn(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Ti($e.backgroundCube.uniforms),vertexShader:$e.backgroundCube.vertexShader,fragmentShader:$e.backgroundCube.fragmentShader,side:Me,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=Qt.getTransfer(v.colorSpace)!==$t,(u!==v||f!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Te(new uo(2,2),new Re({name:"BackgroundMaterial",uniforms:Ti($e.background.uniforms),vertexShader:$e.background.vertexShader,fragmentShader:$e.background.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(v.colorSpace)!==$t,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,d){m.getRGB(Rs,cl(i)),n.buffers.color.setClear(Rs.r,Rs.g,Rs.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(m,d=1){o.set(m),c=d,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(o,c)},render:g}}function ip(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=m(null),l=c,h=!1;function u(L,H,Q,W,q){let X=!1;if(a){let Y=x(W,Q,H);l!==Y&&(l=Y,p(l.object)),X=d(L,W,Q,q),X&&E(L,W,Q,q)}else{let Y=H.wireframe===!0;(l.geometry!==W.id||l.program!==Q.id||l.wireframe!==Y)&&(l.geometry=W.id,l.program=Q.id,l.wireframe=Y,X=!0)}q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,k(L,H,Q,W),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(L){return n.isWebGL2?i.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?i.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function x(L,H,Q){let W=Q.wireframe===!0,q=o[L.id];q===void 0&&(q={},o[L.id]=q);let X=q[H.id];X===void 0&&(X={},q[H.id]=X);let Y=X[W];return Y===void 0&&(Y=m(f()),X[W]=Y),Y}function m(L){let H=[],Q=[],W=[];for(let q=0;q<s;q++)H[q]=0,Q[q]=0,W[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Q,attributeDivisors:W,object:L,attributes:{},index:null}}function d(L,H,Q,W){let q=l.attributes,X=H.attributes,Y=0,I=Q.getAttributes();for(let F in I)if(I[F].location>=0){let tt=q[F],ot=X[F];if(ot===void 0&&(F==="instanceMatrix"&&L.instanceMatrix&&(ot=L.instanceMatrix),F==="instanceColor"&&L.instanceColor&&(ot=L.instanceColor)),tt===void 0||tt.attribute!==ot||ot&&tt.data!==ot.data)return!0;Y++}return l.attributesNum!==Y||l.index!==W}function E(L,H,Q,W){let q={},X=H.attributes,Y=0,I=Q.getAttributes();for(let F in I)if(I[F].location>=0){let tt=X[F];tt===void 0&&(F==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),F==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor));let ot={};ot.attribute=tt,tt&&tt.data&&(ot.data=tt.data),q[F]=ot,Y++}l.attributes=q,l.attributesNum=Y,l.index=W}function v(){let L=l.newAttributes;for(let H=0,Q=L.length;H<Q;H++)L[H]=0}function A(L){b(L,0)}function b(L,H){let Q=l.newAttributes,W=l.enabledAttributes,q=l.attributeDivisors;Q[L]=1,W[L]===0&&(i.enableVertexAttribArray(L),W[L]=1),q[L]!==H&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,H),q[L]=H)}function T(){let L=l.newAttributes,H=l.enabledAttributes;for(let Q=0,W=H.length;Q<W;Q++)H[Q]!==L[Q]&&(i.disableVertexAttribArray(Q),H[Q]=0)}function R(L,H,Q,W,q,X,Y){Y===!0?i.vertexAttribIPointer(L,H,Q,q,X):i.vertexAttribPointer(L,H,Q,W,q,X)}function k(L,H,Q,W){if(n.isWebGL2===!1&&(L.isInstancedMesh||W.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let q=W.attributes,X=Q.getAttributes(),Y=H.defaultAttributeValues;for(let I in X){let F=X[I];if(F.location>=0){let J=q[I];if(J===void 0&&(I==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),I==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let tt=J.normalized,ot=J.itemSize,pt=e.get(J);if(pt===void 0)continue;let mt=pt.buffer,ft=pt.type,yt=pt.bytesPerElement,Gt=n.isWebGL2===!0&&(ft===i.INT||ft===i.UNSIGNED_INT||J.gpuType===$c);if(J.isInterleavedBufferAttribute){let Mt=J.data,U=Mt.stride,Yt=J.offset;if(Mt.isInstancedInterleavedBuffer){for(let gt=0;gt<F.locationSize;gt++)b(F.location+gt,Mt.meshPerAttribute);L.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let gt=0;gt<F.locationSize;gt++)A(F.location+gt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let gt=0;gt<F.locationSize;gt++)R(F.location+gt,ot/F.locationSize,ft,tt,U*yt,(Yt+ot/F.locationSize*gt)*yt,Gt)}else{if(J.isInstancedBufferAttribute){for(let Mt=0;Mt<F.locationSize;Mt++)b(F.location+Mt,J.meshPerAttribute);L.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Mt=0;Mt<F.locationSize;Mt++)A(F.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let Mt=0;Mt<F.locationSize;Mt++)R(F.location+Mt,ot/F.locationSize,ft,tt,ot*yt,ot/F.locationSize*Mt*yt,Gt)}}else if(Y!==void 0){let tt=Y[I];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(F.location,tt);break;case 3:i.vertexAttrib3fv(F.location,tt);break;case 4:i.vertexAttrib4fv(F.location,tt);break;default:i.vertexAttrib1fv(F.location,tt)}}}}T()}function S(){j();for(let L in o){let H=o[L];for(let Q in H){let W=H[Q];for(let q in W)g(W[q].object),delete W[q];delete H[Q]}delete o[L]}}function _(L){if(o[L.id]===void 0)return;let H=o[L.id];for(let Q in H){let W=H[Q];for(let q in W)g(W[q].object),delete W[q];delete H[Q]}delete o[L.id]}function V(L){for(let H in o){let Q=o[H];if(Q[L.id]===void 0)continue;let W=Q[L.id];for(let q in W)g(W[q].object),delete W[q];delete Q[L.id]}}function j(){Z(),h=!0,l!==c&&(l=c,p(l.object))}function Z(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:j,resetDefaultState:Z,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfProgram:V,initAttributes:v,enableAttribute:A,disableUnusedAttributes:T}}function sp(i,t,e,n){let s=n.isWebGL2,r;function a(l){r=l}function o(l,h){i.drawArrays(r,l,h),e.update(h,r,1)}function c(l,h,u){if(u===0)return;let f,p;if(s)f=i,p="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[p](r,l,h,u),e.update(h,r,u)}this.setMode=a,this.render=o,this.renderInstances=c}function rp(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,A=a||t.has("OES_texture_float"),b=v&&A,T=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:E,vertexTextures:v,floatFragmentTextures:A,floatVertexTextures:b,maxSamples:T}}function op(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fn,o=new Nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let E=r?0:n,v=E*4,A=d.clippingState||null;c.value=A,A=h(g,f,v,p);for(let b=0;b!==v;++b)A[b]=e[b];d.clippingState=A,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=p+x*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,A=p;v!==x;++v,A+=4)a.copy(u[v]).applyMatrix4(E,o),a.normal.toArray(m,A),m[A+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function ap(i){let t=new WeakMap;function e(a,o){return o===to?a.mapping=wi:o===eo&&(a.mapping=Ai),a}function n(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){let o=a.mapping;if(o===to||o===eo)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ho(c.height/2);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var fo=class extends Zs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mi=4,_c=[.125,.215,.35,.446,.526,.582],Vn=20,Wr=new fo,Tc=new kt,Xr=null,Qr=0,Yr=0,kn=(1+Math.sqrt(5))/2,vi=1/kn,Rc=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,kn,vi),new P(0,kn,-vi),new P(vi,0,kn),new P(-vi,0,kn),new P(kn,vi,0),new P(-kn,vi,0)],tr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Xr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xr,Qr,Yr),t.scissorTest=!1,Cs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wi||t.mapping===Ai?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Oe,minFilter:Oe,generateMipmaps:!1,type:Yi,format:Ye,colorSpace:Je,depthBuffer:!1},s=Cc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cp(r)),this._blurMaterial=lp(r,t,e)}return s}_compileMaterial(t){let e=new Te(this._lodPlanes[0],t);this._renderer.compile(e,Wr)}_sceneToCubeUV(t,e,n,s){let o=new _e(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Tc),h.toneMapping=Rn,h.autoClear=!1;let p=new Kn({name:"PMREM.Background",side:Me,depthWrite:!1,depthTest:!1}),g=new Te(new jn,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Tc),x=!0);for(let d=0;d<6;d++){let E=d%3;E===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):E===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));let v=this._cubeSize;Cs(s,E*v,d>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===wi||t.mapping===Ai;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Te(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Cs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Wr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Rc[(s-1)%Rc.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Te(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Vn-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Vn;m>Vn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vn}`);let d=[],E=0;for(let R=0;R<Vn;++R){let k=R/x,S=Math.exp(-k*k/2);d.push(S),R===0?E+=S:R<m&&(E+=2*S)}for(let R=0;R<d.length;R++)d[R]=d[R]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let A=this._sizeLods[s],b=3*A*(s>v-Mi?s-v+Mi:0),T=4*(this._cubeSize-A);Cs(e,b,T,3*A,2*A),c.setRenderTarget(e),c.render(u,Wr)}};function cp(i){let t=[],e=[],n=[],s=i,r=i-Mi+1+_c.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Mi?c=_c[a-i+Mi-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,E=new Float32Array(x*g*p),v=new Float32Array(m*g*p),A=new Float32Array(d*g*p);for(let T=0;T<p;T++){let R=T%3*2/3-1,k=T>2?0:-1,S=[R,k,0,R+2/3,k,0,R+2/3,k+1,0,R,k,0,R+2/3,k+1,0,R,k+1,0];E.set(S,x*g*T),v.set(f,m*g*T);let _=[T,T,T,T,T,T];A.set(_,d*g*T)}let b=new Fe;b.setAttribute("position",new Se(E,x)),b.setAttribute("uv",new Se(v,m)),b.setAttribute("faceIndex",new Se(A,d)),t.push(b),s>Mi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cc(i,t,e){let n=new gn(i,t,e);return n.texture.mapping=or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lp(i,t,e){let n=new Float32Array(Vn),s=new P(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:Vn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Pc(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Lc(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Ko(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function hp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===to||c===eo,h=c===wi||c===Ai;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new tr(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new tr(i));let f=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function up(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?e("EXT_color_buffer_float"):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fp(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let E=p.array;x=p.version;for(let v=0,A=E.length;v<A;v+=3){let b=E[v+0],T=E[v+1],R=E[v+2];f.push(b,T,T,R,R,b)}}else if(g!==void 0){let E=g.array;x=g.version;for(let v=0,A=E.length/3-1;v<A;v+=3){let b=v+0,T=v+1,R=v+2;f.push(b,T,T,R,R,b)}}else return;let m=new(ol(f)?js:Ks)(f,1);m.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function dp(i,t,e,n){let s=n.isWebGL2,r;function a(f){r=f}let o,c;function l(f){o=f.type,c=f.bytesPerElement}function h(f,p){i.drawElements(r,p,o,f*c),e.update(p,r,1)}function u(f,p,g){if(g===0)return;let x,m;if(s)x=i,m="drawElementsInstanced";else if(x=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",x===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}x[m](r,p,o,f*c,g),e.update(p,r,g)}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u}function pp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mp(i,t){return i[0]-t[0]}function gp(i,t){return Math.abs(t[1])-Math.abs(i[1])}function xp(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new pe,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==g){let L=function(){j.dispose(),r.delete(h),h.removeEventListener("dispose",L)};x!==void 0&&x.texture.dispose();let E=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,A=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],k=0;E===!0&&(k=1),v===!0&&(k=2),A===!0&&(k=3);let S=h.attributes.position.count*k,_=1;S>t.maxTextureSize&&(_=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let V=new Float32Array(S*_*4*g),j=new Xs(V,S,_,g);j.type=_n,j.needsUpdate=!0;let Z=k*4;for(let H=0;H<g;H++){let Q=b[H],W=T[H],q=R[H],X=S*_*4*H;for(let Y=0;Y<Q.count;Y++){let I=Y*Z;E===!0&&(a.fromBufferAttribute(Q,Y),V[X+I+0]=a.x,V[X+I+1]=a.y,V[X+I+2]=a.z,V[X+I+3]=0),v===!0&&(a.fromBufferAttribute(W,Y),V[X+I+4]=a.x,V[X+I+5]=a.y,V[X+I+6]=a.z,V[X+I+7]=0),A===!0&&(a.fromBufferAttribute(q,Y),V[X+I+8]=a.x,V[X+I+9]=a.y,V[X+I+10]=a.z,V[X+I+11]=q.itemSize===4?a.w:1)}}x={count:g,texture:j,size:new St(S,_)},r.set(h,x),h.addEventListener("dispose",L)}let m=0;for(let E=0;E<f.length;E++)m+=f[E];let d=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let p=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==p){g=[];for(let v=0;v<p;v++)g[v]=[v,0];n[h.id]=g}for(let v=0;v<p;v++){let A=g[v];A[0]=v,A[1]=f[v]}g.sort(gp);for(let v=0;v<8;v++)v<p&&g[v][1]?(o[v][0]=g[v][0],o[v][1]=g[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(mp);let x=h.morphAttributes.position,m=h.morphAttributes.normal,d=0;for(let v=0;v<8;v++){let A=o[v],b=A[0],T=A[1];b!==Number.MAX_SAFE_INTEGER&&T?(x&&h.getAttribute("morphTarget"+v)!==x[b]&&h.setAttribute("morphTarget"+v,x[b]),m&&h.getAttribute("morphNormal"+v)!==m[b]&&h.setAttribute("morphNormal"+v,m[b]),s[v]=T,d+=T):(x&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let E=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",E),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function vp(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var hl=new Ke,ul=new Xs,fl=new co,dl=new qs,Ic=[],Dc=[],Uc=new Float32Array(16),Fc=new Float32Array(9),Bc=new Float32Array(4);function Ii(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ic[s];if(r===void 0&&(r=new Float32Array(s),Ic[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function he(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function cr(i,t){let e=Dc[t];e===void 0&&(e=new Int32Array(t),Dc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function yp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(le(e,t))return;i.uniform2fv(this.addr,t),he(e,t)}}function Sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(le(e,t))return;i.uniform3fv(this.addr,t),he(e,t)}}function Ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(le(e,t))return;i.uniform4fv(this.addr,t),he(e,t)}}function wp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),he(e,t)}else{if(le(e,n))return;Bc.set(n),i.uniformMatrix2fv(this.addr,!1,Bc),he(e,n)}}function Ap(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),he(e,t)}else{if(le(e,n))return;Fc.set(n),i.uniformMatrix3fv(this.addr,!1,Fc),he(e,n)}}function bp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),he(e,t)}else{if(le(e,n))return;Uc.set(n),i.uniformMatrix4fv(this.addr,!1,Uc),he(e,n)}}function _p(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(le(e,t))return;i.uniform2iv(this.addr,t),he(e,t)}}function Rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(le(e,t))return;i.uniform3iv(this.addr,t),he(e,t)}}function Cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(le(e,t))return;i.uniform4iv(this.addr,t),he(e,t)}}function Pp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(le(e,t))return;i.uniform2uiv(this.addr,t),he(e,t)}}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(le(e,t))return;i.uniform3uiv(this.addr,t),he(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(le(e,t))return;i.uniform4uiv(this.addr,t),he(e,t)}}function Up(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2D(t||hl,s)}function Fp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fl,s)}function Bp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||dl,s)}function Np(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ul,s)}function zp(i){switch(i){case 5126:return yp;case 35664:return Mp;case 35665:return Sp;case 35666:return Ep;case 35674:return wp;case 35675:return Ap;case 35676:return bp;case 5124:case 35670:return _p;case 35667:case 35671:return Tp;case 35668:case 35672:return Rp;case 35669:case 35673:return Cp;case 5125:return Pp;case 36294:return Lp;case 36295:return Ip;case 36296:return Dp;case 35678:case 36198:case 36298:case 36306:case 35682:return Up;case 35679:case 36299:case 36307:return Fp;case 35680:case 36300:case 36308:case 36293:return Bp;case 36289:case 36303:case 36311:case 36292:return Np}}function Op(i,t){i.uniform1fv(this.addr,t)}function Hp(i,t){let e=Ii(t,this.size,2);i.uniform2fv(this.addr,e)}function kp(i,t){let e=Ii(t,this.size,3);i.uniform3fv(this.addr,e)}function Gp(i,t){let e=Ii(t,this.size,4);i.uniform4fv(this.addr,e)}function Vp(i,t){let e=Ii(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wp(i,t){let e=Ii(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xp(i,t){let e=Ii(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qp(i,t){i.uniform1iv(this.addr,t)}function Yp(i,t){i.uniform2iv(this.addr,t)}function Jp(i,t){i.uniform3iv(this.addr,t)}function Kp(i,t){i.uniform4iv(this.addr,t)}function jp(i,t){i.uniform1uiv(this.addr,t)}function Zp(i,t){i.uniform2uiv(this.addr,t)}function qp(i,t){i.uniform3uiv(this.addr,t)}function $p(i,t){i.uniform4uiv(this.addr,t)}function tm(i,t,e){let n=this.cache,s=t.length,r=cr(e,s);le(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||hl,r[a])}function em(i,t,e){let n=this.cache,s=t.length,r=cr(e,s);le(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fl,r[a])}function nm(i,t,e){let n=this.cache,s=t.length,r=cr(e,s);le(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||dl,r[a])}function im(i,t,e){let n=this.cache,s=t.length,r=cr(e,s);le(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ul,r[a])}function sm(i){switch(i){case 5126:return Op;case 35664:return Hp;case 35665:return kp;case 35666:return Gp;case 35674:return Vp;case 35675:return Wp;case 35676:return Xp;case 5124:case 35670:return Qp;case 35667:case 35671:return Yp;case 35668:case 35672:return Jp;case 35669:case 35673:return Kp;case 5125:return jp;case 36294:return Zp;case 36295:return qp;case 36296:return $p;case 35678:case 36198:case 36298:case 36306:case 35682:return tm;case 35679:case 36299:case 36307:return em;case 35680:case 36300:case 36308:case 36293:return nm;case 36289:case 36303:case 36311:case 36292:return im}}var po=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.setValue=zp(e.type)}},mo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.size=e.size,this.setValue=sm(e.type)}},go=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Jr=/(\w+)(\])?(\[|\.)?/g;function Nc(i,t){i.seq.push(t),i.map[t.id]=t}function rm(i,t,e){let n=i.name,s=n.length;for(Jr.lastIndex=0;;){let r=Jr.exec(n),a=Jr.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Nc(e,l===void 0?new po(o,i,t):new mo(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new go(o),Nc(e,u)),e=u}}}var Ei=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);rm(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var om=37297,am=0;function cm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function lm(i){let t=Qt.getPrimaries(Qt.workingColorSpace),e=Qt.getPrimaries(i),n;switch(t===e?n="":t===Hs&&e===Os?n="LinearDisplayP3ToLinearSRGB":t===Os&&e===Hs&&(n="LinearSRGBToLinearDisplayP3"),i){case Je:case ar:return[n,"LinearTransferOETF"];case de:case Jo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Oc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+cm(i.getShaderSource(t),a)}else return s}function hm(i,t){let e=lm(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function um(i,t){let e;switch(t){case Rh:e="Linear";break;case Ch:e="Reinhard";break;case Ph:e="OptimizedCineon";break;case Lh:e="ACESFilmic";break;case Ih:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function fm(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ki).join(`
`)}function dm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ki(i){return i!==""}function Hc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mm=/^[ \t]*#include +<([\w\d./]+)>/gm;function xo(i){return i.replace(mm,xm)}var gm=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function xm(i,t){let e=Ft[t];if(e===void 0){let n=gm.get(t);if(n!==void 0)e=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xo(e)}var vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(i){return i.replace(vm,ym)}function ym(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vc(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Mm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===un&&(t="SHADOWMAP_TYPE_VSM"),t}function Sm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wi:case Ai:t="ENVMAP_TYPE_CUBE";break;case or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Em(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ai&&(t="ENVMAP_MODE_REFRACTION"),t}function wm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zc:t="ENVMAP_BLENDING_MULTIPLY";break;case _h:t="ENVMAP_BLENDING_MIX";break;case Th:t="ENVMAP_BLENDING_ADD";break}return t}function Am(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function bm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Mm(e),l=Sm(e),h=Em(e),u=wm(e),f=Am(e),p=e.isWebGL2?"":fm(e),g=dm(r),x=s.createProgram(),m,d,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ki).join(`
`),m.length>0&&(m+=`
`),d=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ki).join(`
`),d.length>0&&(d+=`
`)):(m=[Vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ki).join(`
`),d=[p,Vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?Ft.tonemapping_pars_fragment:"",e.toneMapping!==Rn?um("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,hm("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ki).join(`
`)),a=xo(a),a=Hc(a,e),a=kc(a,e),o=xo(o),o=Hc(o,e),o=kc(o,e),a=Gc(a),o=Gc(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=E+m+a,A=E+d+o,b=zc(s,s.VERTEX_SHADER,v),T=zc(s,s.FRAGMENT_SHADER,A);s.attachShader(x,b),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(V){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(x).trim(),Z=s.getShaderInfoLog(b).trim(),L=s.getShaderInfoLog(T).trim(),H=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,T);else{let W=Oc(s,b,"vertex"),q=Oc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Program Info Log: `+j+`
`+W+`
`+q)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(Z===""||L==="")&&(Q=!1);Q&&(V.diagnostics={runnable:H,programLog:j,vertexShader:{log:Z,prefix:m},fragmentShader:{log:L,prefix:d}})}s.deleteShader(b),s.deleteShader(T),k=new Ei(s,x),S=pm(s,x)}let k;this.getUniforms=function(){return k===void 0&&R(this),k};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,om)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=am++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}var _m=0,vo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yo(t),e.set(t,n)),n}},yo=class{constructor(t){this.id=_m++,this.code=t,this.usedTimes=0}};function Tm(i,t,e,n,s,r,a){let o=new Js,c=new vo,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return S===0?"uv":`uv${S}`}function m(S,_,V,j,Z){let L=j.fog,H=Z.geometry,Q=S.isMeshStandardMaterial?j.environment:null,W=(S.isMeshStandardMaterial?e:t).get(S.envMap||Q),q=W&&W.mapping===or?W.image.height:null,X=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let Y=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,I=Y!==void 0?Y.length:0,F=0;H.morphAttributes.position!==void 0&&(F=1),H.morphAttributes.normal!==void 0&&(F=2),H.morphAttributes.color!==void 0&&(F=3);let J,tt,ot,pt;if(X){let oe=$e[X];J=oe.vertexShader,tt=oe.fragmentShader}else J=S.vertexShader,tt=S.fragmentShader,c.update(S),ot=c.getVertexShaderID(S),pt=c.getFragmentShaderID(S);let mt=i.getRenderTarget(),ft=Z.isInstancedMesh===!0,yt=!!S.map,Gt=!!S.matcap,Mt=!!W,U=!!S.aoMap,Yt=!!S.lightMap,gt=!!S.bumpMap,Et=!!S.normalMap,wt=!!S.displacementMap,jt=!!S.emissiveMap,It=!!S.metalnessMap,Dt=!!S.roughnessMap,Vt=S.anisotropy>0,ne=S.clearcoat>0,Zt=S.iridescence>0,w=S.sheen>0,y=S.transmission>0,B=Vt&&!!S.anisotropyMap,et=ne&&!!S.clearcoatMap,K=ne&&!!S.clearcoatNormalMap,nt=ne&&!!S.clearcoatRoughnessMap,xt=Zt&&!!S.iridescenceMap,rt=Zt&&!!S.iridescenceThicknessMap,ht=w&&!!S.sheenColorMap,Tt=w&&!!S.sheenRoughnessMap,Wt=!!S.specularMap,$=!!S.specularColorMap,Jt=!!S.specularIntensityMap,Pt=y&&!!S.transmissionMap,Rt=y&&!!S.thicknessMap,At=!!S.gradientMap,dt=!!S.alphaMap,Ht=S.alphaTest>0,C=!!S.alphaHash,lt=!!S.extensions,it=!!H.attributes.uv1,G=!!H.attributes.uv2,st=!!H.attributes.uv3,bt=Rn;return S.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(bt=i.toneMapping),{isWebGL2:h,shaderID:X,shaderType:S.type,shaderName:S.name,vertexShader:J,fragmentShader:tt,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:pt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,instancing:ft,instancingColor:ft&&Z.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Je,map:yt,matcap:Gt,envMap:Mt,envMapMode:Mt&&W.mapping,envMapCubeUVHeight:q,aoMap:U,lightMap:Yt,bumpMap:gt,normalMap:Et,displacementMap:f&&wt,emissiveMap:jt,normalMapObjectSpace:Et&&S.normalMapType===Qh,normalMapTangentSpace:Et&&S.normalMapType===Xh,metalnessMap:It,roughnessMap:Dt,anisotropy:Vt,anisotropyMap:B,clearcoat:ne,clearcoatMap:et,clearcoatNormalMap:K,clearcoatRoughnessMap:nt,iridescence:Zt,iridescenceMap:xt,iridescenceThicknessMap:rt,sheen:w,sheenColorMap:ht,sheenRoughnessMap:Tt,specularMap:Wt,specularColorMap:$,specularIntensityMap:Jt,transmission:y,transmissionMap:Pt,thicknessMap:Rt,gradientMap:At,opaque:S.transparent===!1&&S.blending===mn,alphaMap:dt,alphaTest:Ht,alphaHash:C,combine:S.combine,mapUv:yt&&x(S.map.channel),aoMapUv:U&&x(S.aoMap.channel),lightMapUv:Yt&&x(S.lightMap.channel),bumpMapUv:gt&&x(S.bumpMap.channel),normalMapUv:Et&&x(S.normalMap.channel),displacementMapUv:wt&&x(S.displacementMap.channel),emissiveMapUv:jt&&x(S.emissiveMap.channel),metalnessMapUv:It&&x(S.metalnessMap.channel),roughnessMapUv:Dt&&x(S.roughnessMap.channel),anisotropyMapUv:B&&x(S.anisotropyMap.channel),clearcoatMapUv:et&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:K&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&x(S.sheenRoughnessMap.channel),specularMapUv:Wt&&x(S.specularMap.channel),specularColorMapUv:$&&x(S.specularColorMap.channel),specularIntensityMapUv:Jt&&x(S.specularIntensityMap.channel),transmissionMapUv:Pt&&x(S.transmissionMap.channel),thicknessMapUv:Rt&&x(S.thicknessMap.channel),alphaMapUv:dt&&x(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Et||Vt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,vertexUv1s:it,vertexUv2s:G,vertexUv3s:st,pointsUvs:Z.isPoints===!0&&!!H.attributes.uv&&(yt||dt),fog:!!L,useFog:S.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Z.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:F,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:yt&&S.map.isVideoTexture===!0&&Qt.getTransfer(S.map.colorSpace)===$t,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dn,flipSided:S.side===Me,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:lt&&S.extensions.derivatives===!0,extensionFragDepth:lt&&S.extensions.fragDepth===!0,extensionDrawBuffers:lt&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:lt&&S.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function d(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let V in S.defines)_.push(V),_.push(S.defines[V]);return S.isRawShaderMaterial===!1&&(E(_,S),v(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function E(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function v(S,_){o.disableAll(),_.isWebGL2&&o.enable(0),_.supportsVertexTextures&&o.enable(1),_.instancing&&o.enable(2),_.instancingColor&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),S.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.skinning&&o.enable(4),_.morphTargets&&o.enable(5),_.morphNormals&&o.enable(6),_.morphColors&&o.enable(7),_.premultipliedAlpha&&o.enable(8),_.shadowMapEnabled&&o.enable(9),_.useLegacyLights&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),S.push(o.mask)}function A(S){let _=g[S.type],V;if(_){let j=$e[_];V=vu.clone(j.uniforms)}else V=S.uniforms;return V}function b(S,_){let V;for(let j=0,Z=l.length;j<Z;j++){let L=l[j];if(L.cacheKey===_){V=L,++V.usedTimes;break}}return V===void 0&&(V=new bm(i,_,S,r),l.push(V)),V}function T(S){if(--S.usedTimes===0){let _=l.indexOf(S);l[_]=l[l.length-1],l.pop(),S.destroy()}}function R(S){c.remove(S)}function k(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:A,acquireProgram:b,releaseProgram:T,releaseShaderCache:R,programs:l,dispose:k}}function Rm(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Cm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Wc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,p,g,x,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function o(u,f,p,g,x,m){let d=a(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,g,x,m){let d=a(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||Cm),n.length>1&&n.sort(f||Wc),s.length>1&&s.sort(f||Wc)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Pm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Xc,i.set(n,[a])):s>=r.length?(a=new Xc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new kt};break;case"SpotLight":e={position:new P,direction:new P,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Im(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Dm=0;function Um(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fm(i,t){let e=new Lm,n=Im(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new P);let r=new P,a=new se,o=new se;function c(h,u){let f=0,p=0,g=0;for(let j=0;j<9;j++)s.probe[j].set(0,0,0);let x=0,m=0,d=0,E=0,v=0,A=0,b=0,T=0,R=0,k=0,S=0;h.sort(Um);let _=u===!0?Math.PI:1;for(let j=0,Z=h.length;j<Z;j++){let L=h[j],H=L.color,Q=L.intensity,W=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=H.r*Q*_,p+=H.g*Q*_,g+=H.b*Q*_;else if(L.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(L.sh.coefficients[X],Q);S++}else if(L.isDirectionalLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity*_),L.castShadow){let Y=L.shadow,I=n.get(L);I.shadowBias=Y.bias,I.shadowNormalBias=Y.normalBias,I.shadowRadius=Y.radius,I.shadowMapSize=Y.mapSize,s.directionalShadow[x]=I,s.directionalShadowMap[x]=q,s.directionalShadowMatrix[x]=L.shadow.matrix,A++}s.directional[x]=X,x++}else if(L.isSpotLight){let X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(H).multiplyScalar(Q*_),X.distance=W,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,s.spot[d]=X;let Y=L.shadow;if(L.map&&(s.spotLightMap[R]=L.map,R++,Y.updateMatrices(L),L.castShadow&&k++),s.spotLightMatrix[d]=Y.matrix,L.castShadow){let I=n.get(L);I.shadowBias=Y.bias,I.shadowNormalBias=Y.normalBias,I.shadowRadius=Y.radius,I.shadowMapSize=Y.mapSize,s.spotShadow[d]=I,s.spotShadowMap[d]=q,T++}d++}else if(L.isRectAreaLight){let X=e.get(L);X.color.copy(H).multiplyScalar(Q),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),s.rectArea[E]=X,E++}else if(L.isPointLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity*_),X.distance=L.distance,X.decay=L.decay,L.castShadow){let Y=L.shadow,I=n.get(L);I.shadowBias=Y.bias,I.shadowNormalBias=Y.normalBias,I.shadowRadius=Y.radius,I.shadowMapSize=Y.mapSize,I.shadowCameraNear=Y.camera.near,I.shadowCameraFar=Y.camera.far,s.pointShadow[m]=I,s.pointShadowMap[m]=q,s.pointShadowMatrix[m]=L.shadow.matrix,b++}s.point[m]=X,m++}else if(L.isHemisphereLight){let X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(Q*_),X.groundColor.copy(L.groundColor).multiplyScalar(Q*_),s.hemi[v]=X,v++}}E>0&&(t.isWebGL2||i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=at.LTC_FLOAT_1,s.rectAreaLTC2=at.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=at.LTC_HALF_1,s.rectAreaLTC2=at.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=g;let V=s.hash;(V.directionalLength!==x||V.pointLength!==m||V.spotLength!==d||V.rectAreaLength!==E||V.hemiLength!==v||V.numDirectionalShadows!==A||V.numPointShadows!==b||V.numSpotShadows!==T||V.numSpotMaps!==R||V.numLightProbes!==S)&&(s.directional.length=x,s.spot.length=d,s.rectArea.length=E,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=A,s.directionalShadowMap.length=A,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=A,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=T+R-k,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=S,V.directionalLength=x,V.pointLength=m,V.spotLength=d,V.rectAreaLength=E,V.hemiLength=v,V.numDirectionalShadows=A,V.numPointShadows=b,V.numSpotShadows=T,V.numSpotMaps=R,V.numLightProbes=S,s.version=Dm++)}function l(h,u){let f=0,p=0,g=0,x=0,m=0,d=u.matrixWorldInverse;for(let E=0,v=h.length;E<v;E++){let A=h[E];if(A.isDirectionalLight){let b=s.directional[f];b.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),f++}else if(A.isSpotLight){let b=s.spot[g];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),g++}else if(A.isRectAreaLight){let b=s.rectArea[x];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(d),o.identity(),a.copy(A.matrixWorld),a.premultiply(d),o.extractRotation(a),b.halfWidth.set(A.width*.5,0,0),b.halfHeight.set(0,A.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(A.isPointLight){let b=s.point[p];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(d),p++}else if(A.isHemisphereLight){let b=s.hemi[m];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(d),m++}}}return{setup:c,setupView:l,state:s}}function Qc(i,t){let e=new Fm(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Bm(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new Qc(i,t),e.set(r,[c])):a>=o.length?(c=new Qc(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Mo=class extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},So=class extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Nm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Om(i,t,e){let n=new $s,s=new St,r=new St,a=new pe,o=new Mo({depthPacking:Wh}),c=new So,l={},h=e.maxTextureSize,u={[ke]:Me,[Me]:ke,[dn]:dn},f=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Nm,fragmentShader:zm}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jc;let d=this.type;this.render=function(b,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let k=i.getRenderTarget(),S=i.getActiveCubeFace(),_=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Tn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let j=d!==un&&this.type===un,Z=d===un&&this.type!==un;for(let L=0,H=b.length;L<H;L++){let Q=b[L],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let q=W.getFrameExtents();if(s.multiply(q),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,W.mapSize.y=r.y)),W.map===null||j===!0||Z===!0){let Y=this.type!==un?{minFilter:be,magFilter:be}:{};W.map!==null&&W.map.dispose(),W.map=new gn(s.x,s.y,Y),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let X=W.getViewportCount();for(let Y=0;Y<X;Y++){let I=W.getViewport(Y);a.set(r.x*I.x,r.y*I.y,r.x*I.z,r.y*I.w),V.viewport(a),W.updateMatrices(Q,Y),n=W.getFrustum(),A(T,R,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===un&&E(W,R),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(k,S,_)};function E(b,T){let R=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new gn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,R,f,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,R,p,x,null)}function v(b,T,R,k){let S=null,_=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(_!==void 0)S=_;else if(S=R.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let V=S.uuid,j=T.uuid,Z=l[V];Z===void 0&&(Z={},l[V]=Z);let L=Z[j];L===void 0&&(L=S.clone(),Z[j]=L),S=L}if(S.visible=T.visible,S.wireframe=T.wireframe,k===un?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let V=i.properties.get(S);V.light=R}return S}function A(b,T,R,k,S){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===un)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);let j=t.update(b),Z=b.material;if(Array.isArray(Z)){let L=j.groups;for(let H=0,Q=L.length;H<Q;H++){let W=L[H],q=Z[W.materialIndex];if(q&&q.visible){let X=v(b,q,k,S);i.renderBufferDirect(R,null,j,X,b,W)}}}else if(Z.visible){let L=v(b,Z,k,S);i.renderBufferDirect(R,null,j,L,b,null)}}let V=b.children;for(let j=0,Z=V.length;j<Z;j++)A(V[j],T,R,k,S)}}function Hm(i,t,e){let n=e.isWebGL2;function s(){let C=!1,lt=new pe,it=null,G=new pe(0,0,0,0);return{setMask:function(st){it!==st&&!C&&(i.colorMask(st,st,st,st),it=st)},setLocked:function(st){C=st},setClear:function(st,bt,Xt,oe,Ne){Ne===!0&&(st*=oe,bt*=oe,Xt*=oe),lt.set(st,bt,Xt,oe),G.equals(lt)===!1&&(i.clearColor(st,bt,Xt,oe),G.copy(lt))},reset:function(){C=!1,it=null,G.set(-1,0,0,0)}}}function r(){let C=!1,lt=null,it=null,G=null;return{setTest:function(st){st?yt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(st){lt!==st&&!C&&(i.depthMask(st),lt=st)},setFunc:function(st){if(it!==st){switch(st){case yh:i.depthFunc(i.NEVER);break;case Mh:i.depthFunc(i.ALWAYS);break;case Sh:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case Eh:i.depthFunc(i.EQUAL);break;case wh:i.depthFunc(i.GEQUAL);break;case Ah:i.depthFunc(i.GREATER);break;case bh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=st}},setLocked:function(st){C=st},setClear:function(st){G!==st&&(i.clearDepth(st),G=st)},reset:function(){C=!1,lt=null,it=null,G=null}}}function a(){let C=!1,lt=null,it=null,G=null,st=null,bt=null,Xt=null,oe=null,Ne=null;return{setTest:function(qt){C||(qt?yt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(qt){lt!==qt&&!C&&(i.stencilMask(qt),lt=qt)},setFunc:function(qt,Ee,qe){(it!==qt||G!==Ee||st!==qe)&&(i.stencilFunc(qt,Ee,qe),it=qt,G=Ee,st=qe)},setOp:function(qt,Ee,qe){(bt!==qt||Xt!==Ee||oe!==qe)&&(i.stencilOp(qt,Ee,qe),bt=qt,Xt=Ee,oe=qe)},setLocked:function(qt){C=qt},setClear:function(qt){Ne!==qt&&(i.clearStencil(qt),Ne=qt)},reset:function(){C=!1,lt=null,it=null,G=null,st=null,bt=null,Xt=null,oe=null,Ne=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap,f={},p={},g=new WeakMap,x=[],m=null,d=!1,E=null,v=null,A=null,b=null,T=null,R=null,k=null,S=new kt(0,0,0),_=0,V=!1,j=null,Z=null,L=null,H=null,Q=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,X=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=X>=1):Y.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=X>=2);let I=null,F={},J=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),ot=new pe().fromArray(J),pt=new pe().fromArray(tt);function mt(C,lt,it,G){let st=new Uint8Array(4),bt=i.createTexture();i.bindTexture(C,bt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<it;Xt++)n&&(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)?i.texImage3D(lt,0,i.RGBA,1,1,G,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(lt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return bt}let ft={};ft[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ft[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),yt(i.DEPTH_TEST),c.setFunc(Fs),It(!1),Dt(_a),yt(i.CULL_FACE),wt(Tn);function yt(C){f[C]!==!0&&(i.enable(C),f[C]=!0)}function Gt(C){f[C]!==!1&&(i.disable(C),f[C]=!1)}function Mt(C,lt){return p[C]!==lt?(i.bindFramebuffer(C,lt),p[C]=lt,n&&(C===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=lt),C===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=lt)),!0):!1}function U(C,lt){let it=x,G=!1;if(C)if(it=g.get(lt),it===void 0&&(it=[],g.set(lt,it)),C.isWebGLMultipleRenderTargets){let st=C.texture;if(it.length!==st.length||it[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Xt=st.length;bt<Xt;bt++)it[bt]=i.COLOR_ATTACHMENT0+bt;it.length=st.length,G=!0}}else it[0]!==i.COLOR_ATTACHMENT0&&(it[0]=i.COLOR_ATTACHMENT0,G=!0);else it[0]!==i.BACK&&(it[0]=i.BACK,G=!0);G&&(e.isWebGL2?i.drawBuffers(it):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(it))}function Yt(C){return m!==C?(i.useProgram(C),m=C,!0):!1}let gt={[Gn]:i.FUNC_ADD,[rh]:i.FUNC_SUBTRACT,[oh]:i.FUNC_REVERSE_SUBTRACT};if(n)gt[Ca]=i.MIN,gt[Pa]=i.MAX;else{let C=t.get("EXT_blend_minmax");C!==null&&(gt[Ca]=C.MIN_EXT,gt[Pa]=C.MAX_EXT)}let Et={[ah]:i.ZERO,[rr]:i.ONE,[ch]:i.SRC_COLOR,[qr]:i.SRC_ALPHA,[ph]:i.SRC_ALPHA_SATURATE,[fh]:i.DST_COLOR,[hh]:i.DST_ALPHA,[lh]:i.ONE_MINUS_SRC_COLOR,[$r]:i.ONE_MINUS_SRC_ALPHA,[dh]:i.ONE_MINUS_DST_COLOR,[uh]:i.ONE_MINUS_DST_ALPHA,[mh]:i.CONSTANT_COLOR,[gh]:i.ONE_MINUS_CONSTANT_COLOR,[xh]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(C,lt,it,G,st,bt,Xt,oe,Ne,qt){if(C===Tn){d===!0&&(Gt(i.BLEND),d=!1);return}if(d===!1&&(yt(i.BLEND),d=!0),C!==Qo){if(C!==E||qt!==V){if((v!==Gn||T!==Gn)&&(i.blendEquation(i.FUNC_ADD),v=Gn,T=Gn),qt)switch(C){case mn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.ONE,i.ONE);break;case Ta:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ra:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case mn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ta:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ra:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}A=null,b=null,R=null,k=null,S.set(0,0,0),_=0,E=C,V=qt}return}st=st||lt,bt=bt||it,Xt=Xt||G,(lt!==v||st!==T)&&(i.blendEquationSeparate(gt[lt],gt[st]),v=lt,T=st),(it!==A||G!==b||bt!==R||Xt!==k)&&(i.blendFuncSeparate(Et[it],Et[G],Et[bt],Et[Xt]),A=it,b=G,R=bt,k=Xt),(oe.equals(S)===!1||Ne!==_)&&(i.blendColor(oe.r,oe.g,oe.b,Ne),S.copy(oe),_=Ne),E=C,V=!1}function jt(C,lt){C.side===dn?Gt(i.CULL_FACE):yt(i.CULL_FACE);let it=C.side===Me;lt&&(it=!it),It(it),C.blending===mn&&C.transparent===!1?wt(Tn):wt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),c.setFunc(C.depthFunc),c.setTest(C.depthTest),c.setMask(C.depthWrite),o.setMask(C.colorWrite);let G=C.stencilWrite;l.setTest(G),G&&(l.setMask(C.stencilWriteMask),l.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),l.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ne(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(C){j!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),j=C)}function Dt(C){C!==nh?(yt(i.CULL_FACE),C!==Z&&(C===_a?i.cullFace(i.BACK):C===ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),Z=C}function Vt(C){C!==L&&(q&&i.lineWidth(C),L=C)}function ne(C,lt,it){C?(yt(i.POLYGON_OFFSET_FILL),(H!==lt||Q!==it)&&(i.polygonOffset(lt,it),H=lt,Q=it)):Gt(i.POLYGON_OFFSET_FILL)}function Zt(C){C?yt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function w(C){C===void 0&&(C=i.TEXTURE0+W-1),I!==C&&(i.activeTexture(C),I=C)}function y(C,lt,it){it===void 0&&(I===null?it=i.TEXTURE0+W-1:it=I);let G=F[it];G===void 0&&(G={type:void 0,texture:void 0},F[it]=G),(G.type!==C||G.texture!==lt)&&(I!==it&&(i.activeTexture(it),I=it),i.bindTexture(C,lt||ft[C]),G.type=C,G.texture=lt)}function B(){let C=F[I];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function xt(){try{i.texSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Tt(){try{i.texStorage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Wt(){try{i.texStorage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function $(){try{i.texImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Jt(){try{i.texImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Pt(C){ot.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),ot.copy(C))}function Rt(C){pt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),pt.copy(C))}function At(C,lt){let it=u.get(lt);it===void 0&&(it=new WeakMap,u.set(lt,it));let G=it.get(C);G===void 0&&(G=i.getUniformBlockIndex(lt,C.name),it.set(C,G))}function dt(C,lt){let G=u.get(lt).get(C);h.get(lt)!==G&&(i.uniformBlockBinding(lt,G,C.__bindingPointIndex),h.set(lt,G))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},I=null,F={},p={},g=new WeakMap,x=[],m=null,d=!1,E=null,v=null,A=null,b=null,T=null,R=null,k=null,S=new kt(0,0,0),_=0,V=!1,j=null,Z=null,L=null,H=null,Q=null,ot.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:yt,disable:Gt,bindFramebuffer:Mt,drawBuffers:U,useProgram:Yt,setBlending:wt,setMaterial:jt,setFlipSided:It,setCullFace:Dt,setLineWidth:Vt,setPolygonOffset:ne,setScissorTest:Zt,activeTexture:w,bindTexture:y,unbindTexture:B,compressedTexImage2D:et,compressedTexImage3D:K,texImage2D:$,texImage3D:Jt,updateUBOMapping:At,uniformBlockBinding:dt,texStorage2D:Tt,texStorage3D:Wt,texSubImage2D:nt,texSubImage3D:xt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:Pt,viewport:Rt,reset:Ht}}function km(i,t,e,n,s,r,a){let o=s.isWebGL2,c=s.maxTextures,l=s.maxCubemapSize,h=s.maxTextureSize,u=s.maxSamples,f=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap,x,m=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(w,y){return d?new OffscreenCanvas(w,y):Gs("canvas")}function v(w,y,B,et){let K=1;if((w.width>et||w.height>et)&&(K=et/Math.max(w.width,w.height)),K<1||y===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let nt=y?oo:Math.floor,xt=nt(K*w.width),rt=nt(K*w.height);x===void 0&&(x=E(xt,rt));let ht=B?E(xt,rt):x;return ht.width=xt,ht.height=rt,ht.getContext("2d").drawImage(w,0,0,xt,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+xt+"x"+rt+")."),ht}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function A(w){return lc(w.width)&&lc(w.height)}function b(w){return o?!1:w.wrapS!==Qe||w.wrapT!==Qe||w.minFilter!==be&&w.minFilter!==Oe}function T(w,y){return w.generateMipmaps&&y&&w.minFilter!==be&&w.minFilter!==Oe}function R(w){i.generateMipmap(w)}function k(w,y,B,et,K=!1){if(o===!1)return y;if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let nt=y;if(y===i.RED&&(B===i.FLOAT&&(nt=i.R32F),B===i.HALF_FLOAT&&(nt=i.R16F),B===i.UNSIGNED_BYTE&&(nt=i.R8)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(nt=i.R8UI),B===i.UNSIGNED_SHORT&&(nt=i.R16UI),B===i.UNSIGNED_INT&&(nt=i.R32UI),B===i.BYTE&&(nt=i.R8I),B===i.SHORT&&(nt=i.R16I),B===i.INT&&(nt=i.R32I)),y===i.RG&&(B===i.FLOAT&&(nt=i.RG32F),B===i.HALF_FLOAT&&(nt=i.RG16F),B===i.UNSIGNED_BYTE&&(nt=i.RG8)),y===i.RGBA){let xt=K?zs:Qt.getTransfer(et);B===i.FLOAT&&(nt=i.RGBA32F),B===i.HALF_FLOAT&&(nt=i.RGBA16F),B===i.UNSIGNED_BYTE&&(nt=xt===$t?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function S(w,y,B){return T(w,B)===!0||w.isFramebufferTexture&&w.minFilter!==be&&w.minFilter!==Oe?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function _(w){return w===be||w===La||w===vr?i.NEAREST:i.LINEAR}function V(w){let y=w.target;y.removeEventListener("dispose",V),Z(y),y.isVideoTexture&&g.delete(y)}function j(w){let y=w.target;y.removeEventListener("dispose",j),H(y)}function Z(w){let y=n.get(w);if(y.__webglInit===void 0)return;let B=w.source,et=m.get(B);if(et){let K=et[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&L(w),Object.keys(et).length===0&&m.delete(B)}n.remove(w)}function L(w){let y=n.get(w);i.deleteTexture(y.__webglTexture);let B=w.source,et=m.get(B);delete et[y.__cacheKey],a.memory.textures--}function H(w){let y=w.texture,B=n.get(w),et=n.get(y);if(et.__webglTexture!==void 0&&(i.deleteTexture(et.__webglTexture),a.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(B.__webglFramebuffer[K]))for(let nt=0;nt<B.__webglFramebuffer[K].length;nt++)i.deleteFramebuffer(B.__webglFramebuffer[K][nt]);else i.deleteFramebuffer(B.__webglFramebuffer[K]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[K])}else{if(Array.isArray(B.__webglFramebuffer))for(let K=0;K<B.__webglFramebuffer.length;K++)i.deleteFramebuffer(B.__webglFramebuffer[K]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let K=0;K<B.__webglColorRenderbuffer.length;K++)B.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[K]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let K=0,nt=y.length;K<nt;K++){let xt=n.get(y[K]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),a.memory.textures--),n.remove(y[K])}n.remove(y),n.remove(w)}let Q=0;function W(){Q=0}function q(){let w=Q;return w>=c&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+c),Q+=1,w}function X(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function Y(w,y){let B=n.get(w);if(w.isVideoTexture&&ne(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){let et=w.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{yt(B,w,y);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function I(w,y){let B=n.get(w);if(w.version>0&&B.__version!==w.version){yt(B,w,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function F(w,y){let B=n.get(w);if(w.version>0&&B.__version!==w.version){yt(B,w,y);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function J(w,y){let B=n.get(w);if(w.version>0&&B.__version!==w.version){Gt(B,w,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}let tt={[no]:i.REPEAT,[Qe]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},ot={[be]:i.NEAREST,[La]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[Oe]:i.LINEAR,[Dh]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},pt={[Yh]:i.NEVER,[tu]:i.ALWAYS,[Jh]:i.LESS,[jh]:i.LEQUAL,[Kh]:i.EQUAL,[$h]:i.GEQUAL,[Zh]:i.GREATER,[qh]:i.NOTEQUAL};function mt(w,y,B){if(B?(i.texParameteri(w,i.TEXTURE_WRAP_S,tt[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,tt[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,tt[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ot[y.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ot[y.minFilter])):(i.texParameteri(w,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(w,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(y.wrapS!==Qe||y.wrapT!==Qe)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(w,i.TEXTURE_MAG_FILTER,_(y.magFilter)),i.texParameteri(w,i.TEXTURE_MIN_FILTER,_(y.minFilter)),y.minFilter!==be&&y.minFilter!==Oe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,pt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let et=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===be||y.minFilter!==vr&&y.minFilter!==Qi||y.type===_n&&t.has("OES_texture_float_linear")===!1||o===!1&&y.type===Yi&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(i.texParameterf(w,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function ft(w,y){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",V));let et=y.source,K=m.get(et);K===void 0&&(K={},m.set(et,K));let nt=X(y);if(nt!==w.__cacheKey){K[nt]===void 0&&(K[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[nt].usedTimes++;let xt=K[w.__cacheKey];xt!==void 0&&(K[w.__cacheKey].usedTimes--,xt.usedTimes===0&&L(y)),w.__cacheKey=nt,w.__webglTexture=K[nt].texture}return B}function yt(w,y,B){let et=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(et=i.TEXTURE_3D);let K=ft(w,y),nt=y.source;e.bindTexture(et,w.__webglTexture,i.TEXTURE0+B);let xt=n.get(nt);if(nt.version!==xt.__version||K===!0){e.activeTexture(i.TEXTURE0+B);let rt=Qt.getPrimaries(Qt.workingColorSpace),ht=y.colorSpace===He?null:Qt.getPrimaries(y.colorSpace),Tt=y.colorSpace===He||rt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Wt=b(y)&&A(y.image)===!1,$=v(y.image,Wt,!1,h);$=Zt(y,$);let Jt=A($)||o,Pt=r.convert(y.format,y.colorSpace),Rt=r.convert(y.type),At=k(y.internalFormat,Pt,Rt,y.colorSpace,y.isVideoTexture);mt(et,y,Jt);let dt,Ht=y.mipmaps,C=o&&y.isVideoTexture!==!0,lt=xt.__version===void 0||K===!0,it=S(y,$,Jt);if(y.isDepthTexture)At=i.DEPTH_COMPONENT,o?y.type===_n?At=i.DEPTH_COMPONENT32F:y.type===bn?At=i.DEPTH_COMPONENT24:y.type===Wn?At=i.DEPTH24_STENCIL8:At=i.DEPTH_COMPONENT16:y.type===_n&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Xn&&At===i.DEPTH_COMPONENT&&y.type!==Yo&&y.type!==bn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=bn,Rt=r.convert(y.type)),y.format===bi&&At===i.DEPTH_COMPONENT&&(At=i.DEPTH_STENCIL,y.type!==Wn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=Wn,Rt=r.convert(y.type))),lt&&(C?e.texStorage2D(i.TEXTURE_2D,1,At,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,At,$.width,$.height,0,Pt,Rt,null));else if(y.isDataTexture)if(Ht.length>0&&Jt){C&&lt&&e.texStorage2D(i.TEXTURE_2D,it,At,Ht[0].width,Ht[0].height);for(let G=0,st=Ht.length;G<st;G++)dt=Ht[G],C?e.texSubImage2D(i.TEXTURE_2D,G,0,0,dt.width,dt.height,Pt,Rt,dt.data):e.texImage2D(i.TEXTURE_2D,G,At,dt.width,dt.height,0,Pt,Rt,dt.data);y.generateMipmaps=!1}else C?(lt&&e.texStorage2D(i.TEXTURE_2D,it,At,$.width,$.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,$.width,$.height,Pt,Rt,$.data)):e.texImage2D(i.TEXTURE_2D,0,At,$.width,$.height,0,Pt,Rt,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){C&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,it,At,Ht[0].width,Ht[0].height,$.depth);for(let G=0,st=Ht.length;G<st;G++)dt=Ht[G],y.format!==Ye?Pt!==null?C?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,dt.width,dt.height,$.depth,Pt,dt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,At,dt.width,dt.height,$.depth,0,dt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?e.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,dt.width,dt.height,$.depth,Pt,Rt,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,G,At,dt.width,dt.height,$.depth,0,Pt,Rt,dt.data)}else{C&&lt&&e.texStorage2D(i.TEXTURE_2D,it,At,Ht[0].width,Ht[0].height);for(let G=0,st=Ht.length;G<st;G++)dt=Ht[G],y.format!==Ye?Pt!==null?C?e.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,dt.width,dt.height,Pt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,G,At,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?e.texSubImage2D(i.TEXTURE_2D,G,0,0,dt.width,dt.height,Pt,Rt,dt.data):e.texImage2D(i.TEXTURE_2D,G,At,dt.width,dt.height,0,Pt,Rt,dt.data)}else if(y.isDataArrayTexture)C?(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,it,At,$.width,$.height,$.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,Pt,Rt,$.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,$.width,$.height,$.depth,0,Pt,Rt,$.data);else if(y.isData3DTexture)C?(lt&&e.texStorage3D(i.TEXTURE_3D,it,At,$.width,$.height,$.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,Pt,Rt,$.data)):e.texImage3D(i.TEXTURE_3D,0,At,$.width,$.height,$.depth,0,Pt,Rt,$.data);else if(y.isFramebufferTexture){if(lt)if(C)e.texStorage2D(i.TEXTURE_2D,it,At,$.width,$.height);else{let G=$.width,st=$.height;for(let bt=0;bt<it;bt++)e.texImage2D(i.TEXTURE_2D,bt,At,G,st,0,Pt,Rt,null),G>>=1,st>>=1}}else if(Ht.length>0&&Jt){C&&lt&&e.texStorage2D(i.TEXTURE_2D,it,At,Ht[0].width,Ht[0].height);for(let G=0,st=Ht.length;G<st;G++)dt=Ht[G],C?e.texSubImage2D(i.TEXTURE_2D,G,0,0,Pt,Rt,dt):e.texImage2D(i.TEXTURE_2D,G,At,Pt,Rt,dt);y.generateMipmaps=!1}else C?(lt&&e.texStorage2D(i.TEXTURE_2D,it,At,$.width,$.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Rt,$)):e.texImage2D(i.TEXTURE_2D,0,At,Pt,Rt,$);T(y,Jt)&&R(et),xt.__version=nt.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Gt(w,y,B){if(y.image.length!==6)return;let et=ft(w,y),K=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);let nt=n.get(K);if(K.version!==nt.__version||et===!0){e.activeTexture(i.TEXTURE0+B);let xt=Qt.getPrimaries(Qt.workingColorSpace),rt=y.colorSpace===He?null:Qt.getPrimaries(y.colorSpace),ht=y.colorSpace===He||xt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Tt=y.isCompressedTexture||y.image[0].isCompressedTexture,Wt=y.image[0]&&y.image[0].isDataTexture,$=[];for(let G=0;G<6;G++)!Tt&&!Wt?$[G]=v(y.image[G],!1,!0,l):$[G]=Wt?y.image[G].image:y.image[G],$[G]=Zt(y,$[G]);let Jt=$[0],Pt=A(Jt)||o,Rt=r.convert(y.format,y.colorSpace),At=r.convert(y.type),dt=k(y.internalFormat,Rt,At,y.colorSpace),Ht=o&&y.isVideoTexture!==!0,C=nt.__version===void 0||et===!0,lt=S(y,Jt,Pt);mt(i.TEXTURE_CUBE_MAP,y,Pt);let it;if(Tt){Ht&&C&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,dt,Jt.width,Jt.height);for(let G=0;G<6;G++){it=$[G].mipmaps;for(let st=0;st<it.length;st++){let bt=it[st];y.format!==Ye?Rt!==null?Ht?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,st,0,0,bt.width,bt.height,Rt,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,st,dt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,st,0,0,bt.width,bt.height,Rt,At,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,st,dt,bt.width,bt.height,0,Rt,At,bt.data)}}}else{it=y.mipmaps,Ht&&C&&(it.length>0&&lt++,e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,dt,$[0].width,$[0].height));for(let G=0;G<6;G++)if(Wt){Ht?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,$[G].width,$[G].height,Rt,At,$[G].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,dt,$[G].width,$[G].height,0,Rt,At,$[G].data);for(let st=0;st<it.length;st++){let Xt=it[st].image[G].image;Ht?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,st+1,0,0,Xt.width,Xt.height,Rt,At,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,st+1,dt,Xt.width,Xt.height,0,Rt,At,Xt.data)}}else{Ht?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,Rt,At,$[G]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,dt,Rt,At,$[G]);for(let st=0;st<it.length;st++){let bt=it[st];Ht?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,st+1,0,0,Rt,At,bt.image[G]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,st+1,dt,Rt,At,bt.image[G])}}}T(y,Pt)&&R(i.TEXTURE_CUBE_MAP),nt.__version=K.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Mt(w,y,B,et,K,nt){let xt=r.convert(B.format,B.colorSpace),rt=r.convert(B.type),ht=k(B.internalFormat,xt,rt,B.colorSpace);if(!n.get(y).__hasExternalTextures){let Wt=Math.max(1,y.width>>nt),$=Math.max(1,y.height>>nt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,nt,ht,Wt,$,y.depth,0,xt,rt,null):e.texImage2D(K,nt,ht,Wt,$,0,xt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),Vt(y)?f.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,K,n.get(B).__webglTexture,0,Dt(y)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,K,n.get(B).__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function U(w,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer&&!y.stencilBuffer){let et=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(B||Vt(y)){let K=y.depthTexture;K&&K.isDepthTexture&&(K.type===_n?et=i.DEPTH_COMPONENT32F:K.type===bn&&(et=i.DEPTH_COMPONENT24));let nt=Dt(y);Vt(y)?f.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,et,y.width,y.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,et,y.width,y.height)}else i.renderbufferStorage(i.RENDERBUFFER,et,y.width,y.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,w)}else if(y.depthBuffer&&y.stencilBuffer){let et=Dt(y);B&&Vt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,i.DEPTH24_STENCIL8,y.width,y.height):Vt(y)?f.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,i.DEPTH24_STENCIL8,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,w)}else{let et=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let K=0;K<et.length;K++){let nt=et[K],xt=r.convert(nt.format,nt.colorSpace),rt=r.convert(nt.type),ht=k(nt.internalFormat,xt,rt,nt.colorSpace),Tt=Dt(y);B&&Vt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,ht,y.width,y.height):Vt(y)?f.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,ht,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ht,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Y(y.depthTexture,0);let et=n.get(y.depthTexture).__webglTexture,K=Dt(y);if(y.depthTexture.format===Xn)Vt(y)?f.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(y.depthTexture.format===bi)Vt(y)?f.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function gt(w){let y=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Yt(y.__webglFramebuffer,w)}else if(B){y.__webglDepthbuffer=[];for(let et=0;et<6;et++)e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[et]),y.__webglDepthbuffer[et]=i.createRenderbuffer(),U(y.__webglDepthbuffer[et],w,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=i.createRenderbuffer(),U(y.__webglDepthbuffer,w,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(w,y,B){let et=n.get(w);y!==void 0&&Mt(et.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&gt(w)}function wt(w){let y=w.texture,B=n.get(w),et=n.get(y);w.addEventListener("dispose",j),w.isWebGLMultipleRenderTargets!==!0&&(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=y.version,a.memory.textures++);let K=w.isWebGLCubeRenderTarget===!0,nt=w.isWebGLMultipleRenderTargets===!0,xt=A(w)||o;if(K){B.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(o&&y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[rt]=[];for(let ht=0;ht<y.mipmaps.length;ht++)B.__webglFramebuffer[rt][ht]=i.createFramebuffer()}else B.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(o&&y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let rt=0;rt<y.mipmaps.length;rt++)B.__webglFramebuffer[rt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(nt)if(s.drawBuffers){let rt=w.texture;for(let ht=0,Tt=rt.length;ht<Tt;ht++){let Wt=n.get(rt[ht]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&Vt(w)===!1){let rt=nt?y:[y];B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ht=0;ht<rt.length;ht++){let Tt=rt[ht];B.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ht]);let Wt=r.convert(Tt.format,Tt.colorSpace),$=r.convert(Tt.type),Jt=k(Tt.internalFormat,Wt,$,Tt.colorSpace,w.isXRRenderTarget===!0),Pt=Dt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Jt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,B.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),U(B.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),mt(i.TEXTURE_CUBE_MAP,y,xt);for(let rt=0;rt<6;rt++)if(o&&y.mipmaps&&y.mipmaps.length>0)for(let ht=0;ht<y.mipmaps.length;ht++)Mt(B.__webglFramebuffer[rt][ht],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht);else Mt(B.__webglFramebuffer[rt],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);T(y,xt)&&R(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){let rt=w.texture;for(let ht=0,Tt=rt.length;ht<Tt;ht++){let Wt=rt[ht],$=n.get(Wt);e.bindTexture(i.TEXTURE_2D,$.__webglTexture),mt(i.TEXTURE_2D,Wt,xt),Mt(B.__webglFramebuffer,w,Wt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),T(Wt,xt)&&R(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?rt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(rt,et.__webglTexture),mt(rt,y,xt),o&&y.mipmaps&&y.mipmaps.length>0)for(let ht=0;ht<y.mipmaps.length;ht++)Mt(B.__webglFramebuffer[ht],w,y,i.COLOR_ATTACHMENT0,rt,ht);else Mt(B.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,rt,0);T(y,xt)&&R(rt),e.unbindTexture()}w.depthBuffer&&gt(w)}function jt(w){let y=A(w)||o,B=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let et=0,K=B.length;et<K;et++){let nt=B[et];if(T(nt,y)){let xt=w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,rt=n.get(nt).__webglTexture;e.bindTexture(xt,rt),R(xt),e.unbindTexture()}}}function It(w){if(o&&w.samples>0&&Vt(w)===!1){let y=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],B=w.width,et=w.height,K=i.COLOR_BUFFER_BIT,nt=[],xt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(w),ht=w.isWebGLMultipleRenderTargets===!0;if(ht)for(let Tt=0;Tt<y.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let Tt=0;Tt<y.length;Tt++){nt.push(i.COLOR_ATTACHMENT0+Tt),w.depthBuffer&&nt.push(xt);let Wt=rt.__ignoreDepthValues!==void 0?rt.__ignoreDepthValues:!1;if(Wt===!1&&(w.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ht&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[Tt]),Wt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[xt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[xt])),ht){let $=n.get(y[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,B,et,0,0,B,et,K,i.NEAREST),p&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Tt=0;Tt<y.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,rt.__webglColorRenderbuffer[Tt]);let Wt=n.get(y[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}}function Dt(w){return Math.min(u,w.samples)}function Vt(w){let y=n.get(w);return o&&w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ne(w){let y=a.render.frame;g.get(w)!==y&&(g.set(w,y),w.update())}function Zt(w,y){let B=w.colorSpace,et=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===so||B!==Je&&B!==He&&(Qt.getTransfer(B)===$t?o===!1?t.has("EXT_sRGB")===!0&&et===Ye?(w.format=so,w.minFilter=Oe,w.generateMipmaps=!1):y=Vs.sRGBToLinear(y):(et!==Ye||K!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}this.allocateTextureUnit=q,this.resetTextureUnits=W,this.setTexture2D=Y,this.setTexture2DArray=I,this.setTexture3D=F,this.setTextureCube=J,this.rebindTextures=Et,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Vt}function Gm(i,t,e){let n=e.isWebGL2;function s(r,a=He){let o,c=Qt.getTransfer(a);if(r===Cn)return i.UNSIGNED_BYTE;if(r===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(r===el)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Uh)return i.BYTE;if(r===Fh)return i.SHORT;if(r===Yo)return i.UNSIGNED_SHORT;if(r===$c)return i.INT;if(r===bn)return i.UNSIGNED_INT;if(r===_n)return i.FLOAT;if(r===Yi)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Bh)return i.ALPHA;if(r===Ye)return i.RGBA;if(r===Nh)return i.LUMINANCE;if(r===zh)return i.LUMINANCE_ALPHA;if(r===Xn)return i.DEPTH_COMPONENT;if(r===bi)return i.DEPTH_STENCIL;if(r===so)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Oh)return i.RED;if(r===nl)return i.RED_INTEGER;if(r===Hh)return i.RG;if(r===il)return i.RG_INTEGER;if(r===sl)return i.RGBA_INTEGER;if(r===yr||r===Mr||r===Sr||r===Er)if(c===$t)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===yr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Mr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Sr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Er)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===yr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Mr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Sr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Er)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ia||r===Da||r===Ua||r===Fa)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ia)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Da)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ua)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Fa)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===kh)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ba||r===Na)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Ba)return c===$t?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Na)return c===$t?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===za||r===Oa||r===Ha||r===ka||r===Ga||r===Va||r===Wa||r===Xa||r===Qa||r===Ya||r===Ja||r===Ka||r===ja||r===Za)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===za)return c===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Oa)return c===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ha)return c===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ka)return c===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ga)return c===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Va)return c===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Wa)return c===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Xa)return c===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Qa)return c===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ya)return c===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ja)return c===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ka)return c===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ja)return c===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Za)return c===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===wr||r===qa||r===$a)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===wr)return c===$t?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===qa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===$a)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Gh||r===tc||r===ec||r===nc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===wr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===tc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ec)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===nc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Wn?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Eo=class extends _e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},tn=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vm={type:"move"},Vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wo=class extends Ke{constructor(t,e,n,s,r,a,o,c,l,h){if(h=h!==void 0?h:Xn,h!==Xn&&h!==bi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xn&&(n=bn),n===void 0&&h===bi&&(n=Wn),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:be,this.minFilter=c!==void 0?c:be,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ao=class extends Pn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,x=e.getContextAttributes(),m=null,d=null,E=[],v=[],A=new _e;A.layers.enable(1),A.viewport=new pe;let b=new _e;b.layers.enable(2),b.viewport=new pe;let T=[A,b],R=new Eo;R.layers.enable(1),R.layers.enable(2);let k=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let F=E[I];return F===void 0&&(F=new Vi,E[I]=F),F.getTargetRaySpace()},this.getControllerGrip=function(I){let F=E[I];return F===void 0&&(F=new Vi,E[I]=F),F.getGripSpace()},this.getHand=function(I){let F=E[I];return F===void 0&&(F=new Vi,E[I]=F),F.getHandSpace()};function _(I){let F=v.indexOf(I.inputSource);if(F===-1)return;let J=E[F];J!==void 0&&(J.update(I.inputSource,I.frame,l||a),J.dispatchEvent({type:I.type,data:I.inputSource}))}function V(){s.removeEventListener("select",_),s.removeEventListener("selectstart",_),s.removeEventListener("selectend",_),s.removeEventListener("squeeze",_),s.removeEventListener("squeezestart",_),s.removeEventListener("squeezeend",_),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let I=0;I<E.length;I++){let F=v[I];F!==null&&(v[I]=null,E[I].disconnect(F))}k=null,S=null,t.setRenderTarget(m),p=null,f=null,u=null,s=null,d=null,Y.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(I){l=I},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",_),s.addEventListener("selectstart",_),s.addEventListener("selectend",_),s.addEventListener("squeeze",_),s.addEventListener("squeezestart",_),s.addEventListener("squeezeend",_),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await e.makeXRCompatible(),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let F={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:p}),d=new gn(p.framebufferWidth,p.framebufferHeight,{format:Ye,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let F=null,J=null,tt=null;x.depth&&(tt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=x.stencil?bi:Xn,J=x.stencil?Wn:bn);let ot={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(ot),s.updateRenderState({layers:[f]}),d=new gn(f.textureWidth,f.textureHeight,{format:Ye,type:Cn,depthTexture:new wo(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let pt=t.properties.get(d);pt.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function j(I){for(let F=0;F<I.removed.length;F++){let J=I.removed[F],tt=v.indexOf(J);tt>=0&&(v[tt]=null,E[tt].disconnect(J))}for(let F=0;F<I.added.length;F++){let J=I.added[F],tt=v.indexOf(J);if(tt===-1){for(let pt=0;pt<E.length;pt++)if(pt>=v.length){v.push(J),tt=pt;break}else if(v[pt]===null){v[pt]=J,tt=pt;break}if(tt===-1)break}let ot=E[tt];ot&&ot.connect(J)}}let Z=new P,L=new P;function H(I,F,J){Z.setFromMatrixPosition(F.matrixWorld),L.setFromMatrixPosition(J.matrixWorld);let tt=Z.distanceTo(L),ot=F.projectionMatrix.elements,pt=J.projectionMatrix.elements,mt=ot[14]/(ot[10]-1),ft=ot[14]/(ot[10]+1),yt=(ot[9]+1)/ot[5],Gt=(ot[9]-1)/ot[5],Mt=(ot[8]-1)/ot[0],U=(pt[8]+1)/pt[0],Yt=mt*Mt,gt=mt*U,Et=tt/(-Mt+U),wt=Et*-Mt;F.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(wt),I.translateZ(Et),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert();let jt=mt+Et,It=ft+Et,Dt=Yt-wt,Vt=gt+(tt-wt),ne=yt*ft/It*jt,Zt=Gt*ft/It*jt;I.projectionMatrix.makePerspective(Dt,Vt,ne,Zt,jt,It),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}function Q(I,F){F===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(F.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;R.near=b.near=A.near=I.near,R.far=b.far=A.far=I.far,(k!==R.near||S!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),k=R.near,S=R.far);let F=I.parent,J=R.cameras;Q(R,F);for(let tt=0;tt<J.length;tt++)Q(J[tt],F);J.length===2?H(R,A,b):R.projectionMatrix.copy(A.projectionMatrix),W(I,R,F)};function W(I,F,J){J===null?I.matrix.copy(F.matrixWorld):(I.matrix.copy(J.matrixWorld),I.matrix.invert(),I.matrix.multiply(F.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(F.projectionMatrix),I.projectionMatrixInverse.copy(F.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=ro*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(I){c=I,f!==null&&(f.fixedFoveation=I),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=I)};let q=null;function X(I,F){if(h=F.getViewerPose(l||a),g=F,h!==null){let J=h.views;p!==null&&(t.setRenderTargetFramebuffer(d,p.framebuffer),t.setRenderTarget(d));let tt=!1;J.length!==R.cameras.length&&(R.cameras.length=0,tt=!0);for(let ot=0;ot<J.length;ot++){let pt=J[ot],mt=null;if(p!==null)mt=p.getViewport(pt);else{let yt=u.getViewSubImage(f,pt);mt=yt.viewport,ot===0&&(t.setRenderTargetTextures(d,yt.colorTexture,f.ignoreDepthValues?void 0:yt.depthStencilTexture),t.setRenderTarget(d))}let ft=T[ot];ft===void 0&&(ft=new _e,ft.layers.enable(ot),ft.viewport=new pe,T[ot]=ft),ft.matrix.fromArray(pt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(pt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(mt.x,mt.y,mt.width,mt.height),ot===0&&(R.matrix.copy(ft.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),tt===!0&&R.cameras.push(ft)}}for(let J=0;J<E.length;J++){let tt=v[J],ot=E[J];tt!==null&&ot!==void 0&&ot.update(tt,F,l||a)}q&&q(I,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}let Y=new ll;Y.setAnimationLoop(X),this.setAnimationLoop=function(I){q=I},this.dispose=function(){}}};function Wm(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,cl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,E,v,A){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,A)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,E,v):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Me&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Me&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=t.get(d).envMap;if(E&&(m.envMap.value=E,m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*v,e(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,E,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=v*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),t.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Me&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let E=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xm(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(E,v){let A=v.program;n.uniformBlockBinding(E,A)}function l(E,v){let A=s[E.id];A===void 0&&(g(E),A=h(E),s[E.id]=A,E.addEventListener("dispose",m));let b=v.program;n.updateUBOMapping(E,b);let T=t.render.frame;r[E.id]!==T&&(f(E),r[E.id]=T)}function h(E){let v=u();E.__bindingPointIndex=v;let A=i.createBuffer(),b=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,A),A}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let v=s[E.id],A=E.uniforms,b=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,R=A.length;T<R;T++){let k=A[T];if(p(k,T,b)===!0){let S=k.__offset,_=Array.isArray(k.value)?k.value:[k.value],V=0;for(let j=0;j<_.length;j++){let Z=_[j],L=x(Z);typeof Z=="number"?(k.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,S+V,k.__data)):Z.isMatrix3?(k.__data[0]=Z.elements[0],k.__data[1]=Z.elements[1],k.__data[2]=Z.elements[2],k.__data[3]=Z.elements[0],k.__data[4]=Z.elements[3],k.__data[5]=Z.elements[4],k.__data[6]=Z.elements[5],k.__data[7]=Z.elements[0],k.__data[8]=Z.elements[6],k.__data[9]=Z.elements[7],k.__data[10]=Z.elements[8],k.__data[11]=Z.elements[0]):(Z.toArray(k.__data,V),V+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,S,k.__data)}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,v,A){let b=E.value;if(A[v]===void 0){if(typeof b=="number")A[v]=b;else{let T=Array.isArray(b)?b:[b],R=[];for(let k=0;k<T.length;k++)R.push(T[k].clone());A[v]=R}return!0}else if(typeof b=="number"){if(A[v]!==b)return A[v]=b,!0}else{let T=Array.isArray(A[v])?A[v]:[A[v]],R=Array.isArray(b)?b:[b];for(let k=0;k<T.length;k++){let S=T[k];if(S.equals(R[k])===!1)return S.copy(R[k]),!0}}return!1}function g(E){let v=E.uniforms,A=0,b=16,T=0;for(let R=0,k=v.length;R<k;R++){let S=v[R],_={boundary:0,storage:0},V=Array.isArray(S.value)?S.value:[S.value];for(let j=0,Z=V.length;j<Z;j++){let L=V[j],H=x(L);_.boundary+=H.boundary,_.storage+=H.storage}if(S.__data=new Float32Array(_.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=A,R>0){T=A%b;let j=b-T;T!==0&&j-_.boundary<0&&(A+=b-T,S.__offset=A)}A+=_.storage}return T=A%b,T>0&&(A+=b-T),E.__size=A,E.__cache={},this}function x(E){let v={boundary:0,storage:0};return typeof E=="number"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function m(E){let v=E.target;v.removeEventListener("dispose",m);let A=a.indexOf(v.__bindingPointIndex);a.splice(A,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Ji=class{constructor(t={}){let{canvas:e=nu(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,d=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=de,this._useLegacyLights=!1,this.toneMapping=Rn,this.toneMappingExposure=1;let v=this,A=!1,b=0,T=0,R=null,k=-1,S=null,_=new pe,V=new pe,j=null,Z=new kt(0),L=0,H=e.width,Q=e.height,W=1,q=null,X=null,Y=new pe(0,0,H,Q),I=new pe(0,0,H,Q),F=!1,J=new $s,tt=!1,ot=!1,pt=null,mt=new se,ft=new St,yt=new P,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Mt(){return R===null?W:1}let U=n;function Yt(M,D){for(let N=0;N<M.length;N++){let z=M[N],O=e.getContext(z,D);if(O!==null)return O}return null}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r158"),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",C,!1),e.addEventListener("webglcontextcreationerror",lt,!1),U===null){let D=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&D.shift(),U=Yt(D,M),U===null)throw Yt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let gt,Et,wt,jt,It,Dt,Vt,ne,Zt,w,y,B,et,K,nt,xt,rt,ht,Tt,Wt,$,Jt,Pt,Rt;function At(){gt=new up(U),Et=new rp(U,gt,t),gt.init(Et),Jt=new Gm(U,gt,Et),wt=new Hm(U,gt,Et),jt=new pp(U),It=new Rm,Dt=new km(U,gt,wt,It,Et,Jt,jt),Vt=new ap(v),ne=new hp(v),Zt=new wu(U,Et),Pt=new ip(U,gt,Zt,Et),w=new fp(U,Zt,jt,Pt),y=new vp(U,w,Zt,jt),Tt=new xp(U,Et,Dt),xt=new op(It),B=new Tm(v,Vt,ne,gt,Et,Pt,xt),et=new Wm(v,It),K=new Pm,nt=new Bm(gt,Et),ht=new np(v,Vt,ne,wt,y,f,c),rt=new Om(v,y,Et),Rt=new Xm(U,jt,Et,wt),Wt=new sp(U,gt,jt,Et),$=new dp(U,gt,jt,Et),jt.programs=B.programs,v.capabilities=Et,v.extensions=gt,v.properties=It,v.renderLists=K,v.shadowMap=rt,v.state=wt,v.info=jt}At();let dt=new Ao(v,U);this.xr=dt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=gt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=gt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(M){M!==void 0&&(W=M,this.setSize(H,Q,!1))},this.getSize=function(M){return M.set(H,Q)},this.setSize=function(M,D,N=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=M,Q=D,e.width=Math.floor(M*W),e.height=Math.floor(D*W),N===!0&&(e.style.width=M+"px",e.style.height=D+"px"),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(H*W,Q*W).floor()},this.setDrawingBufferSize=function(M,D,N){H=M,Q=D,W=N,e.width=Math.floor(M*N),e.height=Math.floor(D*N),this.setViewport(0,0,M,D)},this.getCurrentViewport=function(M){return M.copy(_)},this.getViewport=function(M){return M.copy(Y)},this.setViewport=function(M,D,N,z){M.isVector4?Y.set(M.x,M.y,M.z,M.w):Y.set(M,D,N,z),wt.viewport(_.copy(Y).multiplyScalar(W).floor())},this.getScissor=function(M){return M.copy(I)},this.setScissor=function(M,D,N,z){M.isVector4?I.set(M.x,M.y,M.z,M.w):I.set(M,D,N,z),wt.scissor(V.copy(I).multiplyScalar(W).floor())},this.getScissorTest=function(){return F},this.setScissorTest=function(M){wt.setScissorTest(F=M)},this.setOpaqueSort=function(M){q=M},this.setTransparentSort=function(M){X=M},this.getClearColor=function(M){return M.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor.apply(ht,arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha.apply(ht,arguments)},this.clear=function(M=!0,D=!0,N=!0){let z=0;if(M){let O=!1;if(R!==null){let ut=R.texture.format;O=ut===sl||ut===il||ut===nl}if(O){let ut=R.texture.type,vt=ut===Cn||ut===bn||ut===Yo||ut===Wn||ut===tl||ut===el,_t=ht.getClearColor(),Ct=ht.getClearAlpha(),Bt=_t.r,Lt=_t.g,Ut=_t.b;vt?(p[0]=Bt,p[1]=Lt,p[2]=Ut,p[3]=Ct,U.clearBufferuiv(U.COLOR,0,p)):(g[0]=Bt,g[1]=Lt,g[2]=Ut,g[3]=Ct,U.clearBufferiv(U.COLOR,0,g))}else z|=U.COLOR_BUFFER_BIT}D&&(z|=U.DEPTH_BUFFER_BIT),N&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",C,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),K.dispose(),nt.dispose(),It.dispose(),Vt.dispose(),ne.dispose(),y.dispose(),Pt.dispose(),Rt.dispose(),B.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Ne),dt.removeEventListener("sessionend",qt),pt&&(pt.dispose(),pt=null),Ee.stop()};function Ht(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function C(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let M=jt.autoReset,D=rt.enabled,N=rt.autoUpdate,z=rt.needsUpdate,O=rt.type;At(),jt.autoReset=M,rt.enabled=D,rt.autoUpdate=N,rt.needsUpdate=z,rt.type=O}function lt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function it(M){let D=M.target;D.removeEventListener("dispose",it),G(D)}function G(M){st(M),It.remove(M)}function st(M){let D=It.get(M).programs;D!==void 0&&(D.forEach(function(N){B.releaseProgram(N)}),M.isShaderMaterial&&B.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,N,z,O,ut){D===null&&(D=Gt);let vt=O.isMesh&&O.matrixWorld.determinant()<0,_t=zl(M,D,N,z,O);wt.setMaterial(z,vt);let Ct=N.index,Bt=1;if(z.wireframe===!0){if(Ct=w.getWireframeAttribute(N),Ct===void 0)return;Bt=2}let Lt=N.drawRange,Ut=N.attributes.position,re=Lt.start*Bt,Le=(Lt.start+Lt.count)*Bt;ut!==null&&(re=Math.max(re,ut.start*Bt),Le=Math.min(Le,(ut.start+ut.count)*Bt)),Ct!==null?(re=Math.max(re,0),Le=Math.min(Le,Ct.count)):Ut!=null&&(re=Math.max(re,0),Le=Math.min(Le,Ut.count));let ue=Le-re;if(ue<0||ue===1/0)return;Pt.setup(O,z,_t,N,Ct);let rn,ie=Wt;if(Ct!==null&&(rn=Zt.get(Ct),ie=$,ie.setIndex(rn)),O.isMesh)z.wireframe===!0?(wt.setLineWidth(z.wireframeLinewidth*Mt()),ie.setMode(U.LINES)):ie.setMode(U.TRIANGLES);else if(O.isLine){let Ot=z.linewidth;Ot===void 0&&(Ot=1),wt.setLineWidth(Ot*Mt()),O.isLineSegments?ie.setMode(U.LINES):O.isLineLoop?ie.setMode(U.LINE_LOOP):ie.setMode(U.LINE_STRIP)}else O.isPoints?ie.setMode(U.POINTS):O.isSprite&&ie.setMode(U.TRIANGLES);if(O.isInstancedMesh)ie.renderInstances(re,ue,O.count);else if(N.isInstancedBufferGeometry){let Ot=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,pr=Math.min(N.instanceCount,Ot);ie.renderInstances(re,ue,pr)}else ie.render(re,ue)};function bt(M,D,N){M.transparent===!0&&M.side===dn&&M.forceSinglePass===!1?(M.side=Me,M.needsUpdate=!0,as(M,D,N),M.side=ke,M.needsUpdate=!0,as(M,D,N),M.side=dn):as(M,D,N)}this.compile=function(M,D,N=null){N===null&&(N=M),m=nt.get(N),m.init(),E.push(m),N.traverseVisible(function(O){O.isLight&&O.layers.test(D.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),M!==N&&M.traverseVisible(function(O){O.isLight&&O.layers.test(D.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights(v._useLegacyLights);let z=new Set;return M.traverse(function(O){let ut=O.material;if(ut)if(Array.isArray(ut))for(let vt=0;vt<ut.length;vt++){let _t=ut[vt];bt(_t,N,O),z.add(_t)}else bt(ut,N,O),z.add(ut)}),E.pop(),m=null,z},this.compileAsync=function(M,D,N=null){let z=this.compile(M,D,N);return new Promise(O=>{function ut(){if(z.forEach(function(vt){It.get(vt).currentProgram.isReady()&&z.delete(vt)}),z.size===0){O(M);return}setTimeout(ut,10)}gt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Xt=null;function oe(M){Xt&&Xt(M)}function Ne(){Ee.stop()}function qt(){Ee.start()}let Ee=new ll;Ee.setAnimationLoop(oe),typeof self<"u"&&Ee.setContext(self),this.setAnimationLoop=function(M){Xt=M,dt.setAnimationLoop(M),M===null?Ee.stop():Ee.start()},dt.addEventListener("sessionstart",Ne),dt.addEventListener("sessionend",qt),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(D),D=dt.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,D,R),m=nt.get(M,E.length),m.init(),E.push(m),mt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),J.setFromProjectionMatrix(mt),ot=this.localClippingEnabled,tt=xt.init(this.clippingPlanes,ot),x=K.get(M,d.length),x.init(),d.push(x),qe(M,D,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(q,X),this.info.render.frame++,tt===!0&&xt.beginShadows();let N=m.state.shadowsArray;if(rt.render(N,M,D),tt===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ht.render(x,M),m.setupLights(v._useLegacyLights),D.isArrayCamera){let z=D.cameras;for(let O=0,ut=z.length;O<ut;O++){let vt=z[O];ua(x,M,vt,vt.viewport)}}else ua(x,M,D);R!==null&&(Dt.updateMultisampleRenderTarget(R),Dt.updateRenderTargetMipmap(R)),M.isScene===!0&&M.onAfterRender(v,M,D),Pt.resetDefaultState(),k=-1,S=null,E.pop(),E.length>0?m=E[E.length-1]:m=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function qe(M,D,N,z){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)N=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||J.intersectsSprite(M)){z&&yt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(mt);let vt=y.update(M),_t=M.material;_t.visible&&x.push(M,vt,_t,N,yt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||J.intersectsObject(M))){let vt=y.update(M),_t=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),yt.copy(M.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),yt.copy(vt.boundingSphere.center)),yt.applyMatrix4(M.matrixWorld).applyMatrix4(mt)),Array.isArray(_t)){let Ct=vt.groups;for(let Bt=0,Lt=Ct.length;Bt<Lt;Bt++){let Ut=Ct[Bt],re=_t[Ut.materialIndex];re&&re.visible&&x.push(M,vt,re,N,yt.z,Ut)}}else _t.visible&&x.push(M,vt,_t,N,yt.z,null)}}let ut=M.children;for(let vt=0,_t=ut.length;vt<_t;vt++)qe(ut[vt],D,N,z)}function ua(M,D,N,z){let O=M.opaque,ut=M.transmissive,vt=M.transparent;m.setupLightsView(N),tt===!0&&xt.setGlobalState(v.clippingPlanes,N),ut.length>0&&Nl(O,ut,D,N),z&&wt.viewport(_.copy(z)),O.length>0&&os(O,D,N),ut.length>0&&os(ut,D,N),vt.length>0&&os(vt,D,N),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Nl(M,D,N,z){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;let ut=Et.isWebGL2;pt===null&&(pt=new gn(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")?Yi:Cn,minFilter:Qi,samples:ut?4:0})),v.getDrawingBufferSize(ft),ut?pt.setSize(ft.x,ft.y):pt.setSize(oo(ft.x),oo(ft.y));let vt=v.getRenderTarget();v.setRenderTarget(pt),v.getClearColor(Z),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear();let _t=v.toneMapping;v.toneMapping=Rn,os(M,N,z),Dt.updateMultisampleRenderTarget(pt),Dt.updateRenderTargetMipmap(pt);let Ct=!1;for(let Bt=0,Lt=D.length;Bt<Lt;Bt++){let Ut=D[Bt],re=Ut.object,Le=Ut.geometry,ue=Ut.material,rn=Ut.group;if(ue.side===dn&&re.layers.test(z.layers)){let ie=ue.side;ue.side=Me,ue.needsUpdate=!0,fa(re,N,z,Le,ue,rn),ue.side=ie,ue.needsUpdate=!0,Ct=!0}}Ct===!0&&(Dt.updateMultisampleRenderTarget(pt),Dt.updateRenderTargetMipmap(pt)),v.setRenderTarget(vt),v.setClearColor(Z,L),v.toneMapping=_t}function os(M,D,N){let z=D.isScene===!0?D.overrideMaterial:null;for(let O=0,ut=M.length;O<ut;O++){let vt=M[O],_t=vt.object,Ct=vt.geometry,Bt=z===null?vt.material:z,Lt=vt.group;_t.layers.test(N.layers)&&fa(_t,D,N,Ct,Bt,Lt)}}function fa(M,D,N,z,O,ut){M.onBeforeRender(v,D,N,z,O,ut),M.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(v,D,N,z,M,ut),O.transparent===!0&&O.side===dn&&O.forceSinglePass===!1?(O.side=Me,O.needsUpdate=!0,v.renderBufferDirect(N,D,z,O,M,ut),O.side=ke,O.needsUpdate=!0,v.renderBufferDirect(N,D,z,O,M,ut),O.side=dn):v.renderBufferDirect(N,D,z,O,M,ut),M.onAfterRender(v,D,N,z,O,ut)}function as(M,D,N){D.isScene!==!0&&(D=Gt);let z=It.get(M),O=m.state.lights,ut=m.state.shadowsArray,vt=O.state.version,_t=B.getParameters(M,O.state,ut,D,N),Ct=B.getProgramCacheKey(_t),Bt=z.programs;z.environment=M.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(M.isMeshStandardMaterial?ne:Vt).get(M.envMap||z.environment),Bt===void 0&&(M.addEventListener("dispose",it),Bt=new Map,z.programs=Bt);let Lt=Bt.get(Ct);if(Lt!==void 0){if(z.currentProgram===Lt&&z.lightsStateVersion===vt)return pa(M,_t),Lt}else _t.uniforms=B.getUniforms(M),M.onBuild(N,_t,v),M.onBeforeCompile(_t,v),Lt=B.acquireProgram(_t,Ct),Bt.set(Ct,Lt),z.uniforms=_t.uniforms;let Ut=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ut.clippingPlanes=xt.uniform),pa(M,_t),z.needsLights=Hl(M),z.lightsStateVersion=vt,z.needsLights&&(Ut.ambientLightColor.value=O.state.ambient,Ut.lightProbe.value=O.state.probe,Ut.directionalLights.value=O.state.directional,Ut.directionalLightShadows.value=O.state.directionalShadow,Ut.spotLights.value=O.state.spot,Ut.spotLightShadows.value=O.state.spotShadow,Ut.rectAreaLights.value=O.state.rectArea,Ut.ltc_1.value=O.state.rectAreaLTC1,Ut.ltc_2.value=O.state.rectAreaLTC2,Ut.pointLights.value=O.state.point,Ut.pointLightShadows.value=O.state.pointShadow,Ut.hemisphereLights.value=O.state.hemi,Ut.directionalShadowMap.value=O.state.directionalShadowMap,Ut.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ut.spotShadowMap.value=O.state.spotShadowMap,Ut.spotLightMatrix.value=O.state.spotLightMatrix,Ut.spotLightMap.value=O.state.spotLightMap,Ut.pointShadowMap.value=O.state.pointShadowMap,Ut.pointShadowMatrix.value=O.state.pointShadowMatrix),z.currentProgram=Lt,z.uniformsList=null,Lt}function da(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Ei.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function pa(M,D){let N=It.get(M);N.outputColorSpace=D.outputColorSpace,N.instancing=D.instancing,N.instancingColor=D.instancingColor,N.skinning=D.skinning,N.morphTargets=D.morphTargets,N.morphNormals=D.morphNormals,N.morphColors=D.morphColors,N.morphTargetsCount=D.morphTargetsCount,N.numClippingPlanes=D.numClippingPlanes,N.numIntersection=D.numClipIntersection,N.vertexAlphas=D.vertexAlphas,N.vertexTangents=D.vertexTangents,N.toneMapping=D.toneMapping}function zl(M,D,N,z,O){D.isScene!==!0&&(D=Gt),Dt.resetTextureUnits();let ut=D.fog,vt=z.isMeshStandardMaterial?D.environment:null,_t=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Je,Ct=(z.isMeshStandardMaterial?ne:Vt).get(z.envMap||vt),Bt=z.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Lt=!!N.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ut=!!N.morphAttributes.position,re=!!N.morphAttributes.normal,Le=!!N.morphAttributes.color,ue=Rn;z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ue=v.toneMapping);let rn=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ie=rn!==void 0?rn.length:0,Ot=It.get(z),pr=m.state.lights;if(tt===!0&&(ot===!0||M!==S)){let Ie=M===S&&z.id===k;xt.setState(z,M,Ie)}let ae=!1;z.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==pr.state.version||Ot.outputColorSpace!==_t||O.isInstancedMesh&&Ot.instancing===!1||!O.isInstancedMesh&&Ot.instancing===!0||O.isSkinnedMesh&&Ot.skinning===!1||!O.isSkinnedMesh&&Ot.skinning===!0||O.isInstancedMesh&&Ot.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ot.instancingColor===!1&&O.instanceColor!==null||Ot.envMap!==Ct||z.fog===!0&&Ot.fog!==ut||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==xt.numPlanes||Ot.numIntersection!==xt.numIntersection)||Ot.vertexAlphas!==Bt||Ot.vertexTangents!==Lt||Ot.morphTargets!==Ut||Ot.morphNormals!==re||Ot.morphColors!==Le||Ot.toneMapping!==ue||Et.isWebGL2===!0&&Ot.morphTargetsCount!==ie)&&(ae=!0):(ae=!0,Ot.__version=z.version);let Fn=Ot.currentProgram;ae===!0&&(Fn=as(z,D,O));let ma=!1,Ui=!1,mr=!1,we=Fn.getUniforms(),Bn=Ot.uniforms;if(wt.useProgram(Fn.program)&&(ma=!0,Ui=!0,mr=!0),z.id!==k&&(k=z.id,Ui=!0),ma||S!==M){we.setValue(U,"projectionMatrix",M.projectionMatrix),we.setValue(U,"viewMatrix",M.matrixWorldInverse);let Ie=we.map.cameraPosition;Ie!==void 0&&Ie.setValue(U,yt.setFromMatrixPosition(M.matrixWorld)),Et.logarithmicDepthBuffer&&we.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&we.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),S!==M&&(S=M,Ui=!0,mr=!0)}if(O.isSkinnedMesh){we.setOptional(U,O,"bindMatrix"),we.setOptional(U,O,"bindMatrixInverse");let Ie=O.skeleton;Ie&&(Et.floatVertexTextures?(Ie.boneTexture===null&&Ie.computeBoneTexture(),we.setValue(U,"boneTexture",Ie.boneTexture,Dt),we.setValue(U,"boneTextureSize",Ie.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}let gr=N.morphAttributes;if((gr.position!==void 0||gr.normal!==void 0||gr.color!==void 0&&Et.isWebGL2===!0)&&Tt.update(O,N,Fn),(Ui||Ot.receiveShadow!==O.receiveShadow)&&(Ot.receiveShadow=O.receiveShadow,we.setValue(U,"receiveShadow",O.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Bn.envMap.value=Ct,Bn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),Ui&&(we.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&Ol(Bn,mr),ut&&z.fog===!0&&et.refreshFogUniforms(Bn,ut),et.refreshMaterialUniforms(Bn,z,W,Q,pt),Ei.upload(U,da(Ot),Bn,Dt)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ei.upload(U,da(Ot),Bn,Dt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&we.setValue(U,"center",O.center),we.setValue(U,"modelViewMatrix",O.modelViewMatrix),we.setValue(U,"normalMatrix",O.normalMatrix),we.setValue(U,"modelMatrix",O.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Ie=z.uniformsGroups;for(let xr=0,kl=Ie.length;xr<kl;xr++)if(Et.isWebGL2){let ga=Ie[xr];Rt.update(ga,Fn),Rt.bind(ga,Fn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Fn}function Ol(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function Hl(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(M,D,N){It.get(M.texture).__webglTexture=D,It.get(M.depthTexture).__webglTexture=N;let z=It.get(M);z.__hasExternalTextures=!0,z.__hasExternalTextures&&(z.__autoAllocateDepthBuffer=N===void 0,z.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(M,D){let N=It.get(M);N.__webglFramebuffer=D,N.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,N=0){R=M,b=D,T=N;let z=!0,O=null,ut=!1,vt=!1;if(M){let Ct=It.get(M);Ct.__useDefaultFramebuffer!==void 0?(wt.bindFramebuffer(U.FRAMEBUFFER,null),z=!1):Ct.__webglFramebuffer===void 0?Dt.setupRenderTarget(M):Ct.__hasExternalTextures&&Dt.rebindTextures(M,It.get(M.texture).__webglTexture,It.get(M.depthTexture).__webglTexture);let Bt=M.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(vt=!0);let Lt=It.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Lt[D])?O=Lt[D][N]:O=Lt[D],ut=!0):Et.isWebGL2&&M.samples>0&&Dt.useMultisampledRTT(M)===!1?O=It.get(M).__webglMultisampledFramebuffer:Array.isArray(Lt)?O=Lt[N]:O=Lt,_.copy(M.viewport),V.copy(M.scissor),j=M.scissorTest}else _.copy(Y).multiplyScalar(W).floor(),V.copy(I).multiplyScalar(W).floor(),j=F;if(wt.bindFramebuffer(U.FRAMEBUFFER,O)&&Et.drawBuffers&&z&&wt.drawBuffers(M,O),wt.viewport(_),wt.scissor(V),wt.setScissorTest(j),ut){let Ct=It.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ct.__webglTexture,N)}else if(vt){let Ct=It.get(M.texture),Bt=D||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.__webglTexture,N||0,Bt)}k=-1},this.readRenderTargetPixels=function(M,D,N,z,O,ut,vt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=It.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&vt!==void 0&&(_t=_t[vt]),_t){wt.bindFramebuffer(U.FRAMEBUFFER,_t);try{let Ct=M.texture,Bt=Ct.format,Lt=Ct.type;if(Bt!==Ye&&Jt.convert(Bt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ut=Lt===Yi&&(gt.has("EXT_color_buffer_half_float")||Et.isWebGL2&&gt.has("EXT_color_buffer_float"));if(Lt!==Cn&&Jt.convert(Lt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Lt===_n&&(Et.isWebGL2||gt.has("OES_texture_float")||gt.has("WEBGL_color_buffer_float")))&&!Ut){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-z&&N>=0&&N<=M.height-O&&U.readPixels(D,N,z,O,Jt.convert(Bt),Jt.convert(Lt),ut)}finally{let Ct=R!==null?It.get(R).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,Ct)}}},this.copyFramebufferToTexture=function(M,D,N=0){let z=Math.pow(2,-N),O=Math.floor(D.image.width*z),ut=Math.floor(D.image.height*z);Dt.setTexture2D(D,0),U.copyTexSubImage2D(U.TEXTURE_2D,N,0,0,M.x,M.y,O,ut),wt.unbindTexture()},this.copyTextureToTexture=function(M,D,N,z=0){let O=D.image.width,ut=D.image.height,vt=Jt.convert(N.format),_t=Jt.convert(N.type);Dt.setTexture2D(N,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment),D.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,z,M.x,M.y,O,ut,vt,_t,D.image.data):D.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,z,M.x,M.y,D.mipmaps[0].width,D.mipmaps[0].height,vt,D.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,z,M.x,M.y,vt,_t,D.image),z===0&&N.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),wt.unbindTexture()},this.copyTextureToTexture3D=function(M,D,N,z,O=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ut=M.max.x-M.min.x+1,vt=M.max.y-M.min.y+1,_t=M.max.z-M.min.z+1,Ct=Jt.convert(z.format),Bt=Jt.convert(z.type),Lt;if(z.isData3DTexture)Dt.setTexture3D(z,0),Lt=U.TEXTURE_3D;else if(z.isDataArrayTexture)Dt.setTexture2DArray(z,0),Lt=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let Ut=U.getParameter(U.UNPACK_ROW_LENGTH),re=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Le=U.getParameter(U.UNPACK_SKIP_PIXELS),ue=U.getParameter(U.UNPACK_SKIP_ROWS),rn=U.getParameter(U.UNPACK_SKIP_IMAGES),ie=N.isCompressedTexture?N.mipmaps[0]:N.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,ie.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ie.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,M.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,M.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,M.min.z),N.isDataTexture||N.isData3DTexture?U.texSubImage3D(Lt,O,D.x,D.y,D.z,ut,vt,_t,Ct,Bt,ie.data):N.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(Lt,O,D.x,D.y,D.z,ut,vt,_t,Ct,ie.data)):U.texSubImage3D(Lt,O,D.x,D.y,D.z,ut,vt,_t,Ct,Bt,ie),U.pixelStorei(U.UNPACK_ROW_LENGTH,Ut),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,re),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Le),U.pixelStorei(U.UNPACK_SKIP_ROWS,ue),U.pixelStorei(U.UNPACK_SKIP_IMAGES,rn),O===0&&z.generateMipmaps&&U.generateMipmap(Lt),wt.unbindTexture()},this.initTexture=function(M){M.isCubeTexture?Dt.setTextureCube(M,0):M.isData3DTexture?Dt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Dt.setTexture2DArray(M,0):Dt.setTexture2D(M,0),wt.unbindTexture()},this.resetState=function(){b=0,T=0,R=null,wt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Jo?"display-p3":"srgb",e.unpackColorSpace=Qt.workingColorSpace===ar?"display-p3":"srgb"}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(t){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!t}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===de?Qn:rl}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Qn?de:Je}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},bo=class extends Ji{};bo.prototype.isWebGL1Renderer=!0;var er=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var In=class extends Se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var _o=class extends Jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yc=new se,To=new Qs,Ps=new _i,Ls=new P,nr=class extends Ge{constructor(t=new Fe,e=new _o){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ps.copy(n.boundingSphere),Ps.applyMatrix4(s),Ps.radius+=r,t.ray.intersectsSphere(Ps)===!1)return;Yc.copy(s).invert(),To.copy(t.ray).applyMatrix4(Yc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=f,x=p;g<x;g++){let m=l.getX(g);Ls.fromBufferAttribute(u,m),Jc(Ls,m,c,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,x=p;g<x;g++)Ls.fromBufferAttribute(u,g),Jc(Ls,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jc(i,t,e,n,s,r,a){let o=To.distanceSqToPoint(i);if(o<e){let c=new P;To.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,object:a})}}var je=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new St:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],a=[],o=new P,c=new se;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ye(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ye(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ir=class extends je{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){let n=e||new St,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ro=class extends ir{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jo(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Is=new P,Kr=new jo,jr=new jo,Zr=new jo,Co=class extends je{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Is.subVectors(s[0],s[1]).add(s[0]),l=Is);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Is.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Is),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Kr.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),jr.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Zr.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Kr.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),jr.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Zr.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Kr.calc(c),jr.calc(c),Zr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Qm(i,t){let e=1-i;return e*e*t}function Ym(i,t){return 2*(1-i)*i*t}function Jm(i,t){return i*i*t}function Wi(i,t,e,n){return Qm(i,t)+Ym(i,e)+Jm(i,n)}function Km(i,t){let e=1-i;return e*e*e*t}function jm(i,t){let e=1-i;return 3*e*e*i*t}function Zm(i,t){return 3*(1-i)*i*i*t}function qm(i,t){return i*i*i*t}function Xi(i,t,e,n,s){return Km(i,t)+jm(i,e)+Zm(i,n)+qm(i,s)}var Po=class extends je{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xi(t,s.x,r.x,a.x,o.x),Xi(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends je{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xi(t,s.x,r.x,a.x,o.x),Xi(t,s.y,r.y,a.y,o.y),Xi(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Io=class extends je{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends je{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends je{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wi(t,s.x,r.x,a.x),Wi(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ri=class extends je{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wi(t,s.x,r.x,a.x),Wi(t,s.y,r.y,a.y),Wi(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends je{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Kc(o,c.x,l.x,h.x,u.x),Kc(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},$m=Object.freeze({__proto__:null,ArcCurve:Ro,CatmullRomCurve3:Co,CubicBezierCurve:Po,CubicBezierCurve3:Lo,EllipseCurve:ir,LineCurve:Io,LineCurve3:Do,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:Ri,SplineCurve:Fo});var Ci=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new P,f=new P,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let E=[],v=d/n,A=0;d===0&&a===0?A=.5/e:d===n&&c===Math.PI&&(A=-.5/e);for(let b=0;b<=e;b++){let T=b/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+A,1-v),E.push(l++)}h.push(E)}for(let d=0;d<n;d++)for(let E=0;E<e;E++){let v=h[d][E+1],A=h[d][E],b=h[d+1][E],T=h[d+1][E+1];(d!==0||a>0)&&p.push(v,A,T),(d!==n-1||c<Math.PI)&&p.push(A,b,T)}this.setIndex(p),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sr=class i extends Fe{constructor(t=new Ri(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new St,h=new P,u=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(p,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),E(),d()}function m(v){h=t.getPointAt(v/e,h);let A=a.normals[v],b=a.binormals[v];for(let T=0;T<=s;T++){let R=T/s*Math.PI*2,k=Math.sin(R),S=-Math.cos(R);c.x=S*A.x+k*b.x,c.y=S*A.y+k*b.y,c.z=S*A.z+k*b.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function d(){for(let v=1;v<=e;v++)for(let A=1;A<=s;A++){let b=(s+1)*(v-1)+(A-1),T=(s+1)*v+(A-1),R=(s+1)*v+A,k=(s+1)*(v-1)+A;g.push(b,T,k),g.push(T,R,k)}}function E(){for(let v=0;v<=e;v++)for(let A=0;A<=s;A++)l.x=v/e,l.y=A/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new $m[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ds(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function tg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bo=class extends Pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sc:r=t,o=2*e-n;break;case rc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sc:a=t,c=2*n-e;break;case rc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,E=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,A=p*m-p*x;for(let b=0;b!==o;++b)r[b]=d*a[h+b]+E*a[l+b]+v*a[c+b]+A*a[u+b];return r}},No=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},zo=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ze=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ds(e,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ds(t.times,Array),values:Ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bs:e=this.InterpolantFactoryMethodDiscrete;break;case Ns:e=this.InterpolantFactoryMethodLinear;break;case Ar:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return Ns;case this.InterpolantFactoryMethodSmooth:return Ar}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&tg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ar,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ze.prototype.TimeBufferType=Float32Array;Ze.prototype.ValueBufferType=Float32Array;Ze.prototype.DefaultInterpolation=Ns;var Zn=class extends Ze{};Zn.prototype.ValueTypeName="bool";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=Bs;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Ze{};Oo.prototype.ValueTypeName="color";var Ho=class extends Ze{};Ho.prototype.ValueTypeName="number";var ko=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ln.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ki=class extends Ze{InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};Ki.prototype.ValueTypeName="quaternion";Ki.prototype.DefaultInterpolation=Ns;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends Ze{};qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=Bs;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Ze{};Go.prototype.ValueTypeName="vector";var Vo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},eg=new Vo,Wo=class{constructor(t){this.manager=t!==void 0?t:eg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Zo="\\[\\]\\.:\\/",ng=new RegExp("["+Zo+"]","g"),qo="[^"+Zo+"]",ig="[^"+Zo.replace("\\.","")+"]",sg=/((?:WC+[\/:])*)/.source.replace("WC",qo),rg=/(WCOD+)?/.source.replace("WCOD",ig),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qo),ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qo),cg=new RegExp("^"+sg+rg+og+ag+"$"),lg=["material","materials","bones","map"],Xo=class{constructor(t,e,n){let s=n||ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ng,"")}static parseTrackName(t){let e=cg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ee.Composite=Xo;ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ee.prototype.GetterByBindingType=[ee.prototype._getValue_direct,ee.prototype._getValue_array,ee.prototype._getValue_arrayElement,ee.prototype._getValue_toArray];ee.prototype.SetterByBindingTypeAndVersioning=[[ee.prototype._setValue_direct,ee.prototype._setValue_direct_setNeedsUpdate,ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_array,ee.prototype._setValue_array_setNeedsUpdate,ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_arrayElement,ee.prototype._setValue_arrayElement_setNeedsUpdate,ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_fromArray,ee.prototype._setValue_fromArray_setNeedsUpdate,ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"158"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="158");var pl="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SClnWkgpWltIKU5cSClCXUgpNV5IKSlfSCkdYEgpEGFIKQRiSCn3YkgpSnBIKT1xSCkxckgpJXPJKMmRySi4kskouqDJKKmhySiZoskoiKPJKHekyShmpckoVabJKESnySgzqMkoIqnJKBGqySgBq8ko8KvJKN+sySjOrckova7JKKyvySibsMkoirHJKHqyyShps8koWLTJKEe1ySg2tskoJbfJKBS4ySgDucko8rnJKOK6ySjRu8kowLzJKK+9ySievsko08nJKMLKySiyy8kooczJKJDNySh/zskobs/JKF3QyShM0ckoO9LJKCvTySga1MkoVPvJKET8ySgz/ckoaAjJKFcJyShGCskoNQvJKL8RySiuEskonRPJKI0UySh8FckoaxbJKFoXyShJGMkoOBnJKCcaySgWG8koBRzJKPUcySjkHcko0x7JKMIfySixIMkooCHJKI8iySh+I8kobSTJKF0lyShMJskoOyfJKCooySgZKckoCCrJKPcqySjmK8ko1SzJKMUtySi0Lskooy/JKJIwySiBMckocDLJKF8zyShONMkoPjXJKC02ySgcN8koCzjJKPo4ySjpOcko2DrJKMc7ySi2PMkopj3JKJU+ySiEP8koc0DJKGJByShRQskoQEPJKC9EySgeRckoDkbJKP1GySjsR8ko20jJKMpJySi5SskoqEvJKJdMySiGTckodk7JKGVPyShUUMkoQ1HJKDJSySghU8koEFTJKP9UySjvVcko3lbJKM1XySi8WMkoq1nJKJpaySiJW8koeFzJKGddyShXXskoRl/JKDVgySgkYckoE2LJKBZwySgFcUso+ZBLKOORSyi3k0sobKFLKFaiSyhAo0soKqRLKBOlSyj9pUso56ZLKNGnSyi7qEsopalLKI+qSyh5q0soY6xLKE2tSyg3rksoIa9LKAuwSyj1sEso37FLKMiySyiys0sonLRLKIa1SyhwtksoWrdLKES4SyguuUsoGLpLKAK7Syjsu0so1rxLKMC9Syiqvksoi8pLKHXLSyhfzEsoSc1LKDPOSygcz0soBtBLKPDQSyja0UsoxNJLKK7TSyjN/Esot/1LKNsGSyjEB0sorghLKJgJSyiCCksobAtLKP4PSyjSEUsovBJLKKYTSyiQFEsoeRVLKGMWSyhNF0soNxhLKCEZSygLGkso9RpLKN8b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YiBtKmIgIytiINorYiCQLGIgRy1iIP4tYiC0LmIgay9iICEwYiDYMGIgjjFiIEUyYiD7MmIgsjNiIGg0YiAfNWIg1TViIIw2YiBCN2Ig+TdiILA4YiBmOWIgHTpiINM6YiCKO2IgQDxiIPc8YiCtPWIgZD5iIBo/YiDRP2Igh0BiID5BYiD1QWIgq0JiIGJDYiAYRGIgz0RiIIVFYiA8RmIg8kZiIKlHYiBfSGIgFkliIMxJYiCDSmIgOUtiIPBLYiCnTGIgXU1iIBROYiDKTmIggU9iIDdQYiDuUGIgpFFiIFtSYiARU2IgyFNiIH5UYiA1VWIg61ViIKJWYiBZV2IgD1hiIMZYYiB8WWIgM1piIOlaYiCgW2IgVlxiIA1dYiDDXWIgel5iIDBfYiDnX2IgnmDjHyqp4x/eqeMfkqrjH0ar4x/6q+MfrqzjH2Kt4x8WruMfyq7jH36v4x8ysOMf5rDjH5qx4x9OsuMfArPjH7az4x9qtOMfHrXjH9K14x+GtuMfOrfjH+634x+iuOMfVrnjHwq64x++uuMfcrvjHya84x/avOMfjr3jH0K+4x/2vuMfqr/jH17A4x8SweMfxsHjH3rC4x8uw+Mf4sPjH5bE4x9KxeMf/sXjH7LG4x9mx+MfGsjjH87I4x+CyeMfNsrjH+rK4x+ey+MfUszjHwbN4x+6zeMfbs7jHyLP4x/Wz+MfitDjHz7R4x8O1OMfwtTjH6b/4x9aAOMfDgHjH8IB4x92AuMfKgPjH94D4x+SBOMfRgXjH/oF4x+uBuMfYgfjHxYI4x8yCuMf5grjH5oL4x9ODOMfAg3jH7YN4x9qDuMfHg/jH9IP4x+GEOMfOhHjH+4R4x+iEuMfVhPjHwoU4x++FOMfjhfjH0IY4x+qGeMfXhrjHxIb4x/GG+MfehzjHy4d4x/iHeMflh7jH0of4x/+H+MfsiDjH2Yh4x8aIuMfziLjH4Ij4x82JOMf6iTjH54l4x9SJuMfBifjH7on4x9uKOMfIinjH9Yp4x+KKuMfPivjH/Ir4x+mLOMfWi3jHw4u4x/CLuMfdi/jHyow4x/eMOMfkjHjH0Yy4x/6MuMfrjPjH2I04x8WNeMfyjXjH3424x8yN+Mf5jfjH5o44x9OOeMfAjrjH7Y64x9qO+MfHjzjH9I84x+GPeMfOj7jH+4+4x+iP+MfVkDjHwpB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6R26COkdZgnpHW4N6R0aDukdxQ7pHXEP6R0dEOkdyRDpHXUR6R0hEukdzRLpHYsd6R03Hukd4x7pHY8f6R06IOkd5iDpHZIh6R0+Iukd6iLpHZYj6R1CJOkd7iTpHZkl6R1FJukd8SbpHZ0n6R1JKOkd9SjpHaEp6R1NKukd+SrpHaQr6R1QLOkd/CzpHagt6R1ULukdAC/pHawv6R1YMOkdAzHpHa8x6R1bMukdBzPpHbMz6R1fNOkdCzXpHbc16R1jNukdDjfpHbo36R1mOOkdEjnpHb456R1qOukdFjvpHcI76R1tPOkdGT3pHcU96R1xPukdHT/pHck/6R11QOkdIUHpHc1B6R14QukdJEPpHdBD6R18ROkdKEXpHdRF6R2ARukdLEfpHdhH6R2DSOkdL0npHdtJ6R2HSukdM0vpHd9L6R2LTOkdN03pHeJN6R2OTukdOk/pHeZP6R2SUOkdPlHpHepR6R2WUukdQlPpHe1T6R2ZVOkdRVXpHfFV6R2dVukdSVfpHfVX6R2hWOkdTFnpHfhZ6R2kWukdUFvpHbNi6R1fY+kdC2TpHbZkah1NqWod96lqHaGqah1Lq2od9atqHZ+sah1JrWod861qHZ2uah1Hr2od8q9qHZywah1GsWod8LFqHZqyah1Es2od7rNqHZi0ah1CtWod7LVqHZa2ah1At2od6rdqHZW4ah0/uWod6blqHZO6ah09u2od57tqHZG8ah07vWod5b1qHY++ah05v2od479qHY3Aah04wWod4sFqHYzCah02w2od4MNqHYrEah00xWod3sVqHYjGah0yx2od3MdqHYbIah0xyWod28lqHYXKah0vy2od2ctqHYPMah0tzWod181qHVr6ah0E+2odrvtqHVn8ah0D/Wodrf1qHVf+ah0B/2odq/9qHVUAah3/AGodqQFqHVAGah34CGodoglqHUwKah32CmodSQ5qHfMOah2dD2odRxBqHfEQah2bEWodRRJqHe8Sah2ZE2odlhdqHUAYah2RHWodOx5qHeUeah2PH2odOSBqHeMgah2NIWodNyJqHeEiah2LI2odNSRqHd8kah2JJWodNCZqHd4mah2IJ2odMihqHdwoah2GKWodMCpqHdoqah2EK2odLixqHdgsah2CLWodLC5qHdcuah2BL2odKzBqHdUwah1/MWodKTJqHdMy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BhQoCAYUuAgGFEgJBhTYCQYUaAoGFPgKBhSICwYUGAwGFKgMBhQ4DQYUyA0GFFgOBhToDgYUeA8GFAgQBhSYEAYUKBEGFLgRBhRIEgYU2BIGFGgTBhT4EwYUiBQGFBgVBhSoFQYUOBYGFMgWBhToFwYUeBgGFAgZBhSYGQYUKBoGFLgaBhRIGwYU2BsGFGgcBhT4HAYUiB0GFBgeBhSoHgYUOB8GFMgfBhRYIAYU6CAGFHghBhQIIgYUSCQGFNgkBhRoJQYU+CUGFIgmBhQYJwYUqCcGFDgoBhTIKAYUWCkGFOgpBhR4KgYUCCsGFJgrBhQoLAYUuCwGFEgtBhTYLQYUaC4GFPguBhSILwYUGDAGFKgwBhQ4MQYUyDEGFFgyBhToMgYUeDMGFAg0BhSYNAYUKDUGFLg1BhRINgYU2DYGFGg3BhT4NwYUiDgGFBg5BhSoOQYUODoGFMg6BhRYOwYU6DsGFHg8BhQIPQYUmD0GFCg+BhS4PgYUSD8GFNg/BhRoQAYU+EAGFIhBBhQYQgYUqEIGFDhDBhTIQwYUWEQGFOhEBhR4RQYUCEYGFJhGBhQoRwYUuEcGFEhIBhTYSAYUaEkGFPhJBhSISgYUGEsGFKhLBhQ4TAYUyEwGFFhNBhToTQYUeE4GFAhPBhSYTwYUKFAGFLhQBhRIUQYU2FEGFGhSBhT4UgYUiFMGFBhUBhSoVAYUOFWHE0KvhxPRr4cTYLCHE5yyhxMrs4cTurOHE0m0hxPYtIcTZ7WHE/a1hxOFtocTFLeHE6O3hxMzuIcTwriHE1G5hxPguYcTb7qHE/66hxMrxocTusaHE0nHhxNX94cT5veHE3X4hxME+YcTk/mHEyL6hxOx+ocTQPuHE8/7hxNe/IcT7fyHE3z9hxML/ocTmv6HEyn/hxO4/4cTSACHE9cAhxNmAYcT9QGHE4QChxMTA4cTogOHEzEEhxPABIcTTwWHE94FhxNtBocT/AaHE4sHhxMaCIcTqQiHEzgJhxPHCYcTVgqHE+UKhxN0C4cTAwyHE5MMhxMiDYcTsQ2HE0AOhxPPDocTXg+HE+0PhxN8EIcTCxGHE5oRhxMpEocTuBKHE0cThxPWE4cTZRSHE/QUhxODFYcTEhaHE6EWhxMwF4cTbRmHE/wZhxOLGocTGhuHE6kbhxM4HIcTxxyHE1YdhxPlHYcTdB6HEwMfhxOSH4cTISCHE7AghxM/IYcTziGHEyklhxO4JYcTRyaHE9YmhxNlJ4cT9CeHE4MohxMSKYcToSmHEzAqhxO/KocTTiuHE90rhxNsLIcT+yyHE4othxMZLocTqC6HEzcvhxPGL4cTVjCHE+UwhxN0MYcTAzKHE5IyhxMhM4cTsDOHEz80hxPONIcTXTWHE+w1hxN7NocTCjeHE5k3hxMoOIcTtziHE0Y5hxPVOYcTZDqHE/M6hxOCO4cTETyHE6E8hxMwPYcTvz2HE04+hxPdPocTbD+HE/s/hxOKQIcTGUGHE6hBhxM3QocTxkKHE1VDhxPkQ4cTc0SHEwJFhxORRYcTIEaHE69GhxM+R4cTzUeHE11IhxPsSIcTe0mHEwpKhxOZSocTKEuHE7dLhxNGTIcT1UyHE2RNhxPzTYcTgk6HExFPhxOgT4cTL1CHE75QhxNNUYcT3FGHE2tShxP6UocTiVOHExhUhxOoVAkTWLAJE+awCRMeswkTrbMJEzu0CRPJtAkTV7UJE+W1CRNztgkTAbcJE4+3CRMduAkTq7gJEzq5CRPIuQkTVroJE+S6CROMxgkTGscJE6jHCRPX9gkTZfcJE/P3CROC+AkTEPkJE575CRMs+gkTuvoJE0j7CRPW+wkTZPwJE/L8CROB/QkTD/4JE53+CRMr/wkTuf8JE0cACRPVAAkTYwEJE/EBCRN/AgkTDgMJE5wDCRMqBAkTuAQJE0YFCRPUBQkTYgYJE/AGCRN+BwkTDQgJE5sICRMpCQkTtwkJE0UKCRPTCgkTYQsJE+8LCRN9DAkTCw0JE5oNCRMoDgkTtg4JE0QPCRPSDwkTYBAJE+4QCRN8EQkTChIJE5kSCRMnEwkTtRMJE0MUCRPRFAkTXxUJE+0VCRN7FgkTCRcJE5cXCRNCGQkT0BkJE14aCRPsGgkTehsJEwgcCROWHAkTJR0JE7MdCRNBHgkTzx4JE10fCRPrHwkTeSAJEwchCROVIQkTIyIJE7IiCRN4JQkTBiYJE5QmCRMiJwkTPygJE80oCRNbKQkT6SkJE3cqCRMFKwkTkysJEyEsCROvLAkTPi0JE8wtCRNaLgkT6C4JE3YvCRMEMAkTkjAJEyAxCROuMQkTPTIJE8syCRNZMwkT5zMJE3U0CRMDNQkTkTUJEx82CROtNgkTOzcJE8o3CRNYOAkT5jgJE3Q5CRMCOgkTkDoJEx47CROsOwkTOjwJE8k8CRNXPQkT5T0JE3M+CRMBPwkTjz8JEx1ACROrQAkTOUEJE8dBCRNWQgkT5EIJE3JDCRMARAkTjkQJExxFCROqRQkTOEYJE8ZGCRNVRwkT40cJE3FICRP/SAkTjUkJExtKCROpSgkTN0sJE8VLCRNTTAkT4kwJE3BNCRP+TQkTjE4JExpPCROoTwkTNlAJE8RQCRNSUQkT4VEJE29SCRP9UgkTi1MJExlUihLdsIoSarGKEp+zihIstIoSubSKEke1ihLUtYoSYbaKEu62ihJ7t4oSCLiKEpa4ihIjuYoSsLmKEj26ihLKuooSWLuKEuzGihJ5x4oSWfaKEuf2ihJ094oSAfiKEo74ihIb+YoSqPmKEjb6ihLD+ooSUPuKEt37ihJq/IoS+PyKEoX9ihIS/ooSn/6KEiz/ihK5/4oSRwCKEtQAihJhAYoS7gGKEnsCihIIA4oSlgOKEiMEihKwBIoSPQWKEsoFihJYBooS5QaKEnIHihL/B4oSjAiKEhkJihKnCYoSNAqKEsEKihJOC4oS2wuKEmgMihL2DIoSgw2KEhAOihKdDooSKg+KErgPihJFEIoS0hCKEl8RihLsEYoSeRKKEgcTihKUE4oSIRSKEq4UihI7FYoSyBWKElYWihLjFooScBeKEv0XihKlGYoSMhqKEr8aihJMG4oS2RuKEmccihL0HIoSgR2KEg4eihKbHooSKB+KErYfihJDIIoS0CCKEl0hihLqIYoSeCKKEgUjihKIKIoSFimKEqMpihIwKooSvSqKEkorihLYK4oSZSyKEvIsihJ/LYoSDC6KEpkuihInL4oStC+KEkEwihLOMIoSWzGKEugxihJ2MooSAzOKEpAzihIdNIoSqjSKEjg1ihLFNYoSUjaKEt82ihJsN4oS+TeKEoc4ihIUOYoSoTmKEi46ihK7OooSSDuKEtY7ihJjPIoS8DyKEn09ihIKPooSmD6KEiU/ihKyP4oSP0CKEsxAihJZQYoS50GKEnRCihIBQ4oSjkOKEhtEihKoRIoSNkWKEsNFihJQRooS3UaKEmpHihL4R4oShUiKEhJJihKfSYoSLEqKErlKihJHS4oS1EuKEmFMihLuTIoSe02KEghOihKWTooSI0+KErBPihI9UIoSylCKElhRihLlUYoSclKKEv9SihKMU4oSGVQMEnuxDBIhswwSrrMMEjq0DBLHtAwSU7UMEuC1DBJstgwS+bYMEoa3DBISuAwSn7gMEiu5DBK4uQwSRLoMEtG6DBJeuwwS5cYMEnLHDBIe9gwSqvYMEjf3DBLE9wwSUPgMEt34DBJp+QwS9vkMEoL6DBIP+wwSm/sMEij8DBK1/AwSQf0MEs79DBJa/gwS5/4MEnP/DBIAAAwSjQAMEhkBDBKmAQwSMgIMEr8CDBJLAwwS2AMMEmUEDBLxBAwSfgUMEgoGDBKXBgwSIwcMErAHDBI8CAwSyQgMElYJDBLiCQwSbwoMEvsKDBKICwwSFAwMEqEMDBIuDQwSug0MEkcODBLTDgwSYA8MEuwPDBJ5EAwSBREMEpIRDBIfEgwSqxIMEjgTDBLEEwwSURQMEt0UDBJqFQwS9xUMEoMWDBIQFwwSnBcMEikYDBJbGgwS6BoMEnQbDBIBHAwSjRwMEhodDBKmHQwSMx4MEsAeDBJMHwwS2R8MEmUgDBLyIAwSfiEMEgsiDBKYIgwSJCMMEoknDBKiKAwSLikMErspDBJHKgwS1CoMEmErDBLtKwwSeiwMEgYtDBKTLQwSHy4MEqwuDBI5LwwSxS8MElIwDBLeMAwSazEMEvcxDBKEMgwSEDMMEp0zDBIqNAwStjQMEkM1DBLPNQwSXDYMEug2DBJ1NwwSAjgMEo44DBIbOQwSpzkMEjQ6DBLAOgwSTTsMEtk7DBJmPAwS8zwMEn89DBIMPgwSmD4MEiU/DBKxPwwSPkAMEstADBJXQQwS5EEMEnBCDBL9QgwSiUMMEhZEDBKiRAwSL0UMErxFDBJIRgwS1UYMEmFHDBLuRwwSekgMEgdJDBKUSQwSIEoMEq1KDBI5SwwSxksMElJMDBLfTAwSbE0MEvhNDBKFTgwSEU8MEp5PDBIqUAwSt1AMEkNRDBLQUQwSXVIMEulSDBJ2UwwSAlSNEXKxjRH9sY0RLLSNEbi0jRFDtY0Rz7WNEVu2jRHmto0RcreNEf63jRGJuI0RFbmNEaC5jREsuo0RuLqNEUO7jRGj9Y0RLvaNEbr2jRFG940R0feNEV34jRHo+I0RdPmNEQD6jRGL+o0RF/uNEaP7jREu/I0RuvyNEUb9jRHR/Y0RXf6NEen+jRF0/40RAACNEYwAjREXAY0RowGNES8CjRG6Ao0RRgONEdIDjRFdBI0R6QSNEXUFjREABo0RjAaNERgHjRGjB40RLwiNEboIjRFGCY0R0gmNEV0KjRHpCo0RdQuNEQAMjRGMDI0RGA2NEaMNjREvDo0Ruw6NEUYPjRHSD40RXhCNEekQjRF1EY0RARKNEYwSjREYE40RpBONES8UjRG7FI0RRxWNEdIVjRFeFo0R6haNEXUXjREBGI0RjBiNEbsajRFHG40R0huNEV4cjRHqHI0RdR2NEQEejRGNHo0RGB+NEaQfjREwII0RuyCNEUchjRHTIY0RXiKNEeoijRF2I40RASSNEbwmjRFHJ40R6i6NEXYvjRECMI0RjTCNERkxjRGlMY0RMDKNEbwyjRFIM40R0zONEV80jRHrNI0RdjWNEQI2jRGONo0RGTeNEaU3jREwOI0RvDiNEUg5jRHTOY0RXzqNEes6jRF2O40RAjyNEY48jREZPY0RpT2NETE+jRG8Po0RSD+NEdQ/jRFfQI0R60CNEXdBjRECQo0RjkKNERpDjRGlQ40RMUSNEb1EjRFIRY0R1EWNEWBGjRHrRo0Rd0eNEQJIjRGOSI0RGkmNEaVJjRExSo0RvUqNEUhLjRHUS40RYEyNEetMjRF3TY0RA06NEY5OjREaT40Rpk+NETFQjRG9UI0RSVGNEdRRjRFgUo0R7FKNEXdTjREaVY0RplUOEfOxDhF+sg4RqbQOETO1DhG+tQ4RSbYOEdS2DhFetw4R6bcOEXS4DhH/uA4RibkOERS6DhGfug4RKrsOEbT1DhE+9g4RyfYOEVT3DhHf9w4RafgOEfT4DhF/+Q4RCvoOEZT6DhEf+w4RqvsOETX8DhG//A4RSv0OEdX9DhFg/g4R6v4OEXX/DhEAAA4RiwAOERYBDhGgAQ4RKwIOEbYCDhFBAw4RywMOEVYEDhHhBA4RbAUOEfYFDhGBBg4RDAcOEZcHDhEhCA4RrAgOETcJDhHCCQ4RTAoOEdcKDhFiCw4R7QsOEXcMDhECDQ4RjQ0OERgODhGiDg4RLQ8OEbgPDhFDEA4RzRAOEVgRDhHjEQ4RbhIOEfkSDhGDEw4RDhQOEZkUDhEkFQ4RrhUOETkWDhHEFg4RTxcOEdkXDhFkGA4RjxoOERobDhGlGw4RLxwOEbocDhFFHQ4R0B0OEVoeDhHlHg4RcB8OEfsfDhGFIA4RECEOEZshDhEmIg4RsSIOETsjDhHGIw4RUSQOEXwmDhEHJw4RkScOEbMvDhE9MA4RyDAOEVMxDhHeMQ4RaDIOEfMyDhF+Mw4RCTQOEZQ0DhEeNQ4RqTUOETQ2DhG/Ng4RSTcOEdQ3DhFfOA4R6jgOEXQ5DhH/OQ4RijoOERU7DhGfOw4RKjwOEbU8DhFAPQ4Ryj0OEVU+DhHgPg4Raz8OEfU/DhGAQA4RC0EOEZZBDhEgQg4Rq0IOETZDDhHBQw4RTEQOEdZEDhFhRQ4R7EUOEXdGDhEBRw4RjEcOERdIDhGiSA4RLEkOEbdJDhFCSg4RzUoOEVdLDhHiSw4RbUwOEfhMDhGCTQ4RDU4OEZhODhEjTw4RrU8OEThQDhHDUA4RTlEOEdhRDhFjUg4R7lIOERlVkBCNspAQQLWQEMq1kBBUtpAQ3raQEGm3kBDzt5AQfbiQEAe5kBCRuZAQG7qQEKa6kBAwu5AQ8PSQEHr1kBAE9pAQjvaQEBj3kBCi95AQLfiQELf4kBBB+ZAQy/mQEFX6kBDf+pAQavuQEPT7kBB+/JAQCP2QEJL9kBAc/pAQp/6QEDH/kBC7/5AQRQCQEM8AkBBZAZAQ5AGQEG4CkBD4ApAQggOQEAwEkBCWBJAQIQWQEKsFkBA1BpAQvwaQEEkHkBDTB5AQXgiQEOgIkBByCZAQ/AmQEIYKkBAQC5AQmwuQECUMkBCvDJAQOQ2QEMMNkBBNDpAQ2A6QEGIPkBDsD5AQdhCQEAARkBCKEZAQFRKQEJ8SkBApE5AQsxOQED0UkBDHFJAQUhWQENwVkBBmFpAQ8BaQEHoXkBAEGJAQjxiQEEEbkBDMG5AQVhyQEOAckBBqHZAQ9B2QEH4ekBAJH5AQkx+QEB0gkBCnIJAQMSGQELshkBBGIpAQ0CKQEFojkBDkI5AQbiSQEPgkkBCDJZAQDSaQEJcmkBAhJ5AQqyeQEDUokBDAKJAQTjCQENgwkBBiMZAQ7DGQEHcykBABM5AQizOQEBU0kBCfNJAQKTWQELQ1kBA+NpAQyDaQEFI3kBDcN5AQZjiQEPE4kBB7OZAQBTqQEI86kBAZO5AQozuQEC48kBC4PJAQQj2QEMw9kBBWPpAQ4D6QEGs/kBD1P5AQf0CQEAlBkBCTQZAQHUKQEKhCkBAyQ5AQvEOQEEZEkBDQRJAQWkWQEOVFkBBvRpAQ+UaQEINHkBANSJAQl0iQECJJkBCsSZAQNkqQEMBKkBBKS5AQ1EuQEF9MkBDpTJAQc02QEP1NkBCHTpAQEU+QEJxPkBAmUJAQsFCQEDpRkBDEUZAQd1SQEAFVERC6tREQQ7YREMy2ERBVtxEQ37cREGi4ERDxuBEQe7kREAS6ERCNuhEQFrsREEfFERDQxREQWsYREOPGERBsxxEQAvUREIv1ERAU9hEQnfYRECf3ERCw9xEQOfgREMP4ERBM+REQ1fkREF76ERDo+hEQcfsREPr7ERCE/BEQDf0REJb9ERAf/hEQqf4REDL/ERC7/xEQRQAREM4AERBXAREQ4QEREGoCERDzAhEQfAMREAYEERCPBBEQGAUREKIFERArBhEQtAYRED0HERDHBxEQUAgRENkIERBjCREQ7AkREHUKERD+ChEQiAsREBEMERCaDBEQJA0REK0NERA2DhEQvw4REEkPERDSDxEQWxAREOUQERBuEREQ9xEREIASERAKExEQkxMREBwUERCmFBEQLxURELgVERBBFhEQyxYREFQXERDdFxEQZxgREPAYERCeGxEQKBwRELEcERA6HREQwx0REE0eERDWHhEQXx8REOkfERByIBEQ+yAREIUhERAOIhEQlyIRECAjERCqIxEQMyQRELwkERBGJREQzyUREFgmERDhJhEQaycREPQnERB9KBEQBykREJApERASMREQmzERECQyERCuMhEQNzMREMAzERBKNBEQ0zQREFw1ERDlNREQbzYREPg2ERCBNxEQCzgREJQ4ERAdOREQpjkREDA6ERC5OhEQQjsREMw7ERBVPBEQ3jwREGc9ERDxPREQej4REAM/ERCNPxEQFkAREJ9AERApQREQskEREDtCERDEQhEQTkMRENdDERBgRBEQ6kQREHNFERD8RREQhUYREA9HERCYRxEQIUgREKtIERA0SREQvUkREEZKERDQShEQWUsREOJLERBsTBEQ9UwREH5NERAHThEQkU4REBpPERCjTxEQLVARELZQERA/UREQAFWTD9uPkw/FtZMPTraTD9e2kw9gt5MP6LeTD3G4kw/6uJMPgrmTDwu6kw+UupMPHbuTD7nEkw/cxpMPZceTD+7Hkw92yJMP/8iTD0D0kw/J9JMPUvWTD9v1kw9j9pMP7PaTD3X3kw/995MPhviTDw/5kw+X+ZMPIPqTD6n6kw8y+5MPuvuTD0P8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Tvu02k77M9tO+7LbTvsy3E77sdxO+zDdTvuw3U77L95O+67eTvsu3077rd9O+yzgTvus4E77K+FO+6rhTvsp4k77qeJO+yjjTvun4077J+RO+6bkTvsl5U77peVO+yTmTvuj5k77I+dO+/QITvtzCU778glO+3EKTvvxCk77cAtO++8LTvtvDE777gxO+20NTvvtDU77bA5O++sOTvtrD0776g9O+2kQTvvoEE77aBFO++cRTvtmEk775hJO+2UTTvvkE077ZBRO++MUTvtiFU774hVO+2EWTvvgFk77XxdO+98XTvteGE773RhO+10ZTvvcGU77WxpO+9saTvtaG077mEpO+xhLTvuXS077FkxO+xNOTvt9Xk77+GFO+3diTvv2Yk77dmNO+/VjTvt0ZE779GRO+3NlTvvyZU77cmZO+/FmTvtwZ07772dO+2htz/oxyM/6scjP+jHJz/qwyc/6MMrP+q/Kz/ovy8/6rsvP+i7Mz/qtzM/6Lc3P+q3Nz/oszs/6rM7P+ivPz/qrz8/6KtDP+qrQz/op0c/6qdHP+inSz/qo0s/6KNPP+qfTz/on1M/6ptTP+ibVz/ql1c/6JdbP+qXWz/ok18/6pNfP+iPYz/qj2M/6ItnP+qLZz/oi2s/6odrP+iHbz/qg28/6INzP+p/cz/of3c/6nt3P+h7ez/qe3s/6Hd/P+p3fz/oc4M/6nODP+hvhz/qb4c/6GuLP+priz/oa48/6mePP+hnkz/qY5M/6GOXP+pflz/oX5s/6lubP+hbnz/p4Cc/69wnP+ncKz/r2Cs/6dgvP+vULz/p1DM/69QzP+nQNz/r0Dc/6cw7P+vMOz/pyD8/68g/P+nEQz/rxEM/6cRHP+vARz/pwEs/67xLP+m8Tz/ruE8/6bhTP+u0Uz/ptFc/67RXP+mwWz/rsFs/6axfP+usXz/pqGM/66hjP+moZz/rpGc/6aRrP+ugaz/poG8/6PUvP+r1Lz/o9TM/6vEzP+jxNz/q7Tc/6O07P+rpOz/o6T8/6qmHP+iliz/qpYs/6KGPP+qhjz/onZM/6p2TP+iZlz/qmZc/6JmbP+qVmz/olZ1H6lchR+hXJUfqVyVH6FMpR+pTKUfoUy1H6lMtR+hTMUfqUzFH6E81R+pPNUfoTzlH6k85R+hPPUfqSz1H6EtBR+pLQUfoS0VH6ktFR+hHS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du2VVnbtIld27a9Xdu08WHbtyVh27VdZdu3kWXbtcVp27f5adu2LW3btGFx27aZcdu0zXXbtwF127U1edu3aXnbtaF927fVfdu2CYHbtD2F27Zxhdu0pYnbtt2J27URjdu3RY3btXmR27etkdu14ZXbtBmZ27ZNmdu0gZ3btrWd27Tpodu3IaHbtVWl27eJpdu1vanbt/Gp27Ylr9+yZzvfsJ8/37LXP9+xD0Pfs0dD37F/R9+zt0ffse9L37AnT9+yY0/fsJtT37LTU9+xC1ffs0NX37F7W9+zs1vfsetf37AjY9+yX2PfsJdn37LPZ9+xB2vfsz9r37F3b9+zr2/fsedz37Afd9+yV3ffsGgv37KgL9+w2DPfsxAz37FMN9+zhDffsbw737P0O9+yLD/fsGRD37KcQ9+w1EffswxH37FES9+zgEvfsbhP37PwT9+yKFPfsGBX37KYV9+w0Fvfswhb37H1Q9+wLUffsmVH37ChS9+y2UvfsRFP37NJT9+xgVPfs7lT37HxV9+wKVvfsmFb37CdX9+y1V/fsQ1j37NFY9+xfWffs7Vn37Hta9+wJW/fsl1v37CVc9+y0XPfsQl337NBd9+xeXvfs7F737Hpf9+wIYPfslmD37CRh9+yzYffsQWL37M9i9+xdY/fs62P37Hlk9+wHZffslWX37CNm9+yxZvfsQGf37M5n9+xcaPfs6mj37Hhp9+wGavfslGr37CJreexFznns1M557GPPeezyz3nsgdB57BDReeyf0XnsLtJ57L3SeexM03ns29N57GrUeez51HnsiNV57BjWeeyn1nnsNtd57MXXeexU2Hns49h57HLZeewB2nnskNp57B/beeyu23nsPdx57Mzceexb3XnsLQt57LwLeexLDHns2gx57GkNeez4DXnshw557BYPeeylD3nsNBB57MMQeexSEXns4RF57HESeewAE3nsjxN57B4UeeytFHnsPBV57MsVeexaFnns6RZ57HdQeewGUXnslVF57CRSeeyzUnnsQlN57NFTeexgVHns71R57H5VeewNVnnsnFZ57CtXeey6V3nsSVh57NhYeexnWXns9ll57IZaeewVW3nspFt57DNceezCXHnsUV157OBdeexvXnns/l557I1feewcYHnsq2B57DpheezJYXnsWGJ57Odieex2Y3nsBWR57JRkeewjZXnssmV57EFmeezRZnnsYGd57O9neex+aHnsDWl57Jxpeewrannsump57ElreezYa/rr8M3664DO+usQz/rroM/66zDQ+uvA0PrrUNH66+DR+utw0vrrANP665DT+usg1PrrsNT660DV+uvQ1frrYNb66/DW+uuA1/rrENj666DY+usw2frrwNn661Da+uvg2vrrcNv66wDc+uuQ3PrrIN3667Dd+uvQC/rrYAz66/AM+uuADfrrEA7666AO+uswD/rrwA/661AQ+uvgEPrrcBH66wAS+uuQEvrrIBP667AT+utAFPrr0BT662AV+uvwFfrrgBb66wBR+uuQUfrrIFL667BS+utAU/rr0FP662BU+uvwVPrrgFX66xBW+uugVvrrMFf668BX+utQWPrr4Fj663BZ+usAWvrrkFr66yBb+uuwW/rrQFz669Bc+utgXfrr8F3664Be+usQX/rroF/66zBg+uvAYPrrUGH66+Bh+utwYvrrAGP665Bj+usgZPrrsGT660Bl+uvQZfrrYGb66/Bm+uuAZ/rrEGj666Bo+uswafrrwGn661Bq+uvgavrrcGt86yvOfOu8znzrTc98697PfOtv0HzrANF865HRfOsi0nzrs9J860TTfOvV03zrZtR86/fUfOuI1XzrGNZ866nWfOs613zry9d861zYfOvt2Hzrftl86w/afOug2nzrMdt868LbfOtT3Hzr5Nx86+QLfOt1DHzrBg1865cNfOsoDnzruQ5860oPfOvbD3zrbBB86/0QfOuOEXzrHxJ867ASfOtBE3zr0hN862MUfOv0FHzrhRV86xYWfOv6UHzri1F86xxSfOutUnzrPlN8689TfOtgVHzr8VR864JVfOsTVnzrpFZ86zVXfOvGV3zrV1h86+hYfOt5WXzrClp865tafOssW3zrvVt8605cfOveXHzrb1186wBefOuRXnzrIl9867NffOtEYHzr1WB862ZhfOv3YXzriGJ86xljfOuqY3zrO2R868xkfOtdZXzr7mV8639mfOsQZ3zroWd86zJofOvDaHzrVGl86+VpfOt2anzrB2t865hr/epnzv3q+c796ovP/eod0P3qrtD96kDR/erS0f3qZNL96vbS/eqI0/3qGtT96qzU/eo+1f3q0NX96mLW/er01v3qhtf96hjY/eqq2P3qPNn96s7Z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";var ug=Uint8Array.from(atob(pl),i=>i.charCodeAt(0)),$o=new Int16Array(ug.buffer),Zi=$o.length/2,zt=Math.random,$n=Math.PI*2,ta=(i,t)=>{let e=(90-i)*Math.PI/180,n=(t+180)*Math.PI/180;return[-Math.sin(e)*Math.cos(n),Math.cos(e),Math.sin(e)*Math.sin(n)]},qi=(i,t)=>[(t-8)/90,(i-16)/78,0],ti=i=>{let t=new Float32Array(Zi*4);for(let e=0;e<Zi;e++)t.set(i(e),e*4);return t},gl=i=>[$o[i*2]/180,$o[i*2+1]/180],fg=()=>ti(i=>[...ta(...gl(i)),0]),dg=()=>ti(i=>{let[t,e]=gl(i);return[...qi(t,e),t<-57?-1:0]}),pg=()=>ti(()=>[zt()*2-1,zt()*2-1,zt()*2-1,zt()<.022?0:-1]),mg=()=>{let n=Math.PI*.3,s=2*n+4*.36;return ti(r=>{let a=zt()*s,o,c,l,h,u=a>s/2?-1:1;if(a%=s/2,a<2*.36)o=a-.36,c=.3,l=0,h=1;else{let E=Math.PI/2-(a-.72)/.3;o=.36+.3*Math.cos(E),c=.3*Math.sin(E),l=Math.cos(E),h=Math.sin(E)}o*=u,c*=u,l*=u,h*=u;let f=zt()*$n,p=Math.cos(f)*.105,g=Math.sin(f)*.105;o+=l*p,c+=h*p;let x=r%2,m=x?[o+.47,g,c]:[o-.47,c,g],d=Math.PI/4.6;return[m[0]*Math.cos(d)-m[1]*Math.sin(d),m[0]*Math.sin(d)+m[1]*Math.cos(d),m[2],x?1:.06]})},ml=(i,t,e,n)=>{let r=document.createElement("canvas");r.width=r.height=220;let a=r.getContext("2d",{willReadFrequently:!0}),o=220*.94/e;a.translate(220/2,220/2),a.scale(o,o),a.translate(-t/2,-e/2),a.fill(new Path2D(i));let c=a.getImageData(0,0,220,220).data,l=[],h=[],u=(p,g)=>c[(g*220+p)*4+3]>120;for(let p=1;p<219;p++)for(let g=1;g<219;g++)u(g,p)&&(u(g-1,p)&&u(g+1,p)&&u(g,p-1)&&u(g,p+1)?l:h).push([g,p]);let f=.09;return ti(()=>{let p=zt()<.5?1:-1,g=zt();if(g<.5){let d=zt()<.42?h:l,[E,v]=d[zt()*d.length|0];return[((E+zt())/220-.5)*1.18*p,(.5-(v+zt())/220)*1.18,p*(f+.03),n]}let x=zt()*$n;if(g<.7){let d=Math.round(x/$n*120)/120*$n;return[Math.cos(d),Math.sin(d),(zt()*2-1)*f,.75]}if(g<.86){let d=.965+zt()*.035;return[Math.cos(x)*d,Math.sin(x)*d,p*f,.9]}if(g<.93)return[Math.cos(x)*.84,Math.sin(x)*.84,p*f,.6];let m=Math.sqrt(zt())*.82;return[Math.cos(x)*m,Math.sin(x)*m,p*f,.25]})},gg=()=>{let i=[[[0,0]],[],[],[],[[0,0]]],t=(l,h,u)=>Array.from({length:l},(f,p)=>[Math.cos(p/l*$n+u)*h,Math.sin(p/l*$n+u)*h]);i[1]=t(6,.5,.2),i[2]=[...t(9,.82,0),...t(4,.34,.6)],i[3]=t(6,.5,.7);let e=[-1.08,-.56,0,.56,1.08],n=(l,h)=>[e[l],i[l][h][0],i[l][h][1]],s=i.flatMap((l,h)=>l.map((u,f)=>({p:n(h,f),l:h,j:f}))),r=[0,1,10,4,0],a=[],o=[];for(let l=0;l<4;l++)i[l].forEach((h,u)=>i[l+1].forEach((f,p)=>{r[l]===u&&r[l+1]===p?o.push([n(l,u),n(l+1,p),l]):(l===0||l===3||(u*7+p*3+l)%3===0)&&a.push([n(l,u),n(l+1,p)])}));let c=(l,h,u)=>{let f=zt()*2-1,p=zt()*$n,g=Math.sqrt(1-f*f)*h;return[l[0]+g*Math.cos(p),l[1]+g*Math.sin(p),l[2]+f*h,u]};return ti(l=>{let h=zt();if(h<.42){let g=s[l%s.length],x=g.l===0||g.l===4,m=r[g.l]===g.j;return c(g.p,x?.13:.05,m?2+g.l/4:0)}let u=zt(),f=h<.56?o[l%4]:a[zt()*a.length|0],p=h<.56?.012:.002;return[0,1,2].map(g=>f[0][g]+(f[1][g]-f[0][g])*u+(zt()-.5)*p).concat(h<.56?2+(f[2]+u)/4:0)})},xg=()=>{let t=[[-.82,0,0],[0,0,0],[.82,0,0]],e=[];for(let n of[-.31,.31])for(let s of[-.31,.31])e.push([[-.31,n,s],[.31,n,s]],[[n,-.31,s],[n,.31,s]],[[n,s,-.31],[n,s,.31]]);return ti(n=>{let s=n%3,r=t[s],a=s===2?1:0,o=zt(),c;if(o<.5){let[l,h]=e[zt()*12|0],u=zt();c=l.map((f,p)=>f+(h[p]-f)*u)}else if(o<.74){let l=zt()<.6?.15:.07,h=zt()*2-1,u=zt()*4|0;c=[[h*l,.31,l],[h*l,.31,-l],[l,.31,h*l],[-l,.31,h*l]][u]}else if(o<.82){let l=[-.08,0,.08][zt()*3|0],h=.15+zt()*.07,u=zt()*4|0;c=[[l,.31,h],[l,.31,-h],[h,.31,l],[-h,.31,l]][u]}else if(o<.93){let l=(zt()*2-1)*.31,h=(zt()*2-1)*.31,u=zt()*3|0,f=zt()<.5?.31:-.31;c=u===0?[f,l,h]:u===1?[l,f,h]:[l,h,f]}else{let l=s===0||s===1&&zt()<.5?1:-1,h=[[-1,-1],[-1,1],[1,-1],[1,1]][zt()*4|0];c=[l*(.31+zt()*.1),.31*.3*h[0],.31*.3*h[1]]}return[r[0]+c[0],r[1]+c[1],r[2]+c[2],a]})},Di={usd:[288,512,"M209.2 233.4l-108-31.6C88.7 198.2 80 186.5 80 173.5c0-16.3 13.2-29.5 29.5-29.5h66.3c12.2 0 24.2 3.7 34.2 10.5 6.1 4.1 14.3 3.1 19.5-2l34.8-34c7.1-6.9 6.1-18.4-1.8-24.5C238 74.8 207.4 64.1 176 64V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48h-2.5C45.8 64-5.4 118.7.5 183.6c4.2 46.1 39.4 83.6 83.8 96.6l102.5 30c12.5 3.7 21.2 15.3 21.2 28.3 0 16.3-13.2 29.5-29.5 29.5h-66.3C100 368 88 364.3 78 357.5c-6.1-4.1-14.3-3.1-19.5 2l-34.8 34c-7.1 6.9-6.1 18.4 1.8 24.5 24.5 19.2 55.1 29.9 86.5 30v48c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16v-48.2c46.6-.9 90.3-28.6 105.7-72.7 21.5-61.6-14.6-124.8-72.5-141.7z"],inr:[320,512,"M308 96c6.627 0 12-5.373 12-12V44c0-6.627-5.373-12-12-12H12C5.373 32 0 37.373 0 44v44.748c0 6.627 5.373 12 12 12h85.28c27.308 0 48.261 9.958 60.97 27.252H12c-6.627 0-12 5.373-12 12v40c0 6.627 5.373 12 12 12h158.757c-6.217 36.086-32.961 58.632-74.757 58.632H12c-6.627 0-12 5.373-12 12v53.012c0 3.349 1.4 6.546 3.861 8.818l165.052 152.356a12.001 12.001 0 0 0 8.139 3.182h82.562c10.924 0 16.166-13.408 8.139-20.818L116.871 319.906c76.499-2.34 131.144-53.395 138.318-127.906H308c6.627 0 12-5.373 12-12v-40c0-6.627-5.373-12-12-12h-58.69c-3.486-11.541-8.28-22.246-14.252-32H308z"]},ea={globe:fg,map:dg,dust:pg,link:mg,net:gg,chain:xg,usd:()=>ml(Di.usd[2],Di.usd[0],Di.usd[1],.1),inr:()=>ml(Di.inr[2],Di.inr[0],Di.inr[1],1)};var ei=64,ni=15,vg=new kt("#ffffff"),na=new kt().setRGB(.95,.72,.24),yg=.6,xl=(i,t)=>1-Math.exp(-i*t),vl=(i,t)=>new P(...ta(i,t)),yl=`
  attribute vec4 aStart; // xyz, altitude
  attribute vec4 aEnd;   // xyz, angle between the ends
  vec3 arcPoint(float t) {
    float o = aEnd.w;
    vec3 p = o < 0.001
      ? mix(aStart.xyz, aEnd.xyz, t)
      : (sin((1.0 - t) * o) * aStart.xyz + sin(t * o) * aEnd.xyz) / sin(o);
    return p * (1.0 + aStart.w * sin(t * 3.141592653589793));
  }
  void arcFrame(float t, out vec3 p, out vec3 tangent, out vec3 up, out vec3 side) {
    p = arcPoint(t);
    float a = max(t - 0.002, 0.0), b = min(t + 0.002, 1.0);
    tangent = normalize(arcPoint(b) - arcPoint(a));
    side = normalize(cross(tangent, normalize(p)));
    up = cross(side, tangent);
  }
`,$i=class i{constructor(){this.fade={value:1};let t=(d,E=1,v=ei)=>{let A=new In(new Float32Array(v*d),d,!1,E);return A.setUsage(35048),A};this.arcs=[],this.slots=Array.from({length:ei},(d,E)=>ei-1-E),this.group=new tn;let e=new Li,n=64,s=6,r=[],a=[];for(let d=0;d<=n;d++)for(let E=0;E<=s;E++){let v=E/s*Math.PI*2;r.push(d/n,Math.cos(v),Math.sin(v))}for(let d=0;d<n;d++)for(let E=0;E<s;E++){let v=d*(s+1)+E,A=v+s+1;a.push(v,A,v+1,A,A+1,v+1)}e.setAttribute("position",new me(r,3)),e.setIndex(a),this.tStart=t(4),this.tEnd=t(4),this.tState=t(3),e.setAttribute("aStart",this.tStart),e.setAttribute("aEnd",this.tEnd),e.setAttribute("aState",this.tState),e.instanceCount=ei;let o=new Re({uniforms:{goldColor:{value:na},uFade:this.fade},vertexShader:`
        ${yl}
        attribute vec3 aState;
        varying float vArc;
        varying vec3 vState;
        void main() {
          vArc = position.x;
          vState = aState;
          if (aState.z < 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
          vec3 p, t, u, s;
          arcFrame(position.x, p, t, u, s);
          p += (u * position.y + s * position.z) * 0.0021;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        uniform vec3 goldColor;
        uniform float uFade;
        varying float vArc;
        varying vec3 vState;
        void main() {
          if (vArc < vState.y || vArc > vState.x) discard;
          vec3 c = goldColor;
          if (vState.z < 6.0) c += vec3(0.14, 0.12, 0.06) * (1.0 - smoothstep(0.0, 0.08, vState.x - vArc));
          else c += vec3(0.12, 0.1, 0.05) * 0.8 * (1.0 - smoothstep(0.0, 0.1, vArc - vState.y));
          gl_FragColor = vec4(c, uFade);
        }`,transparent:!0,side:ke,depthWrite:!1,blending:mn}),c=new Li,l=new jn(.02,.0032,.0032),h=new Float32Array(ei*ni);for(let d=0;d<h.length;d++)h[d]=d%ni*2/ni%1;c.setIndex(l.index),c.setAttribute("position",l.attributes.position),c.setAttribute("aOffset",new In(h,1)),this.dStart=new In(this.tStart.array,4,!1,ni),this.dEnd=new In(this.tEnd.array,4,!1,ni),this.dState=t(2,ni),c.setAttribute("aStart",this.dStart),c.setAttribute("aEnd",this.dEnd),c.setAttribute("aDash",this.dState),c.instanceCount=ei*ni;let u=new Kn({color:na,transparent:!0,depthWrite:!1,blending:mn});u.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
          ${yl}
          attribute float aOffset;
          attribute vec2 aDash;`).replace("#include <begin_vertex>",`vec3 transformed = vec3(0.0);
          float at = fract(aOffset + aDash.x);
          if (at <= aDash.y) {
            vec3 p, t, u, d;
            arcFrame(at, p, t, u, d);
            transformed = p + t * position.x + u * position.y + d * position.z;
          }`)};let f=new Li,p=new Ci(1,14,10),g=ei*3,x=new Float32Array(g*3);for(let d=0;d<g;d++)(d%3===1?na:vg).toArray(x,d*3);f.setIndex(p.index),f.setAttribute("position",p.attributes.position),this.pCenter=t(4,1,g),f.setAttribute("aCenter",this.pCenter),f.setAttribute("aColor",new In(x,3)),f.instanceCount=g;let m=new Kn({transparent:!0,depthWrite:!1});m.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
          attribute vec4 aCenter;
          attribute vec3 aColor;
          varying vec4 vDot;`).replace("#include <begin_vertex>",`vDot = vec4(aColor, aCenter.w);
          float size = aCenter.w <= 0.002 ? 0.0 : (gl_InstanceID % 3 == 2 ? 0.012 : 0.009);
          vec3 transformed = aCenter.xyz + position * size;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vDot;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor *= vDot;`)},this.fading=[u,m],this.disposables=[e,o,c,l,u,f,p,m],[[c,u],[e,o],[f,m]].forEach(([d,E],v)=>{let A=new Te(d,E);A.frustumCulled=!1,A.renderOrder=v+1,this.group.add(A)})}spawn(t,e,n=0){this.slots.length||this.release(this.arcs[0]);let s=this.slots.pop(),r=vl(t.lat,t.lon),a=vl(e.lat,e.lon),o=Math.acos(Math.max(-1,Math.min(1,r.dot(a)))),c=(.15+Math.random()*.2)*Math.pow(o/Math.PI,.7)*1.15,l={slot:s,a:r,b:a,angle:o,altitude:c,time:n,ends:0,head:0},h=0,u=this.point(l,0,new P),f=new P;for(let g=1;g<=40;g++)this.point(l,g/40,f),h+=u.distanceTo(f),u.copy(f);l.travel=h/.5,this.tStart.array.set([r.x,r.y,r.z,c],s*4),this.tEnd.array.set([a.x,a.y,a.z,o],s*4);let p=this.pCenter.array;p.set([r.x*1.005,r.y*1.005,r.z*1.005,0],s*12),p.set([a.x*1.005,a.y*1.005,a.z*1.005,0],s*12+4),p.set([r.x,r.y,r.z,0],s*12+8),this.tStart.needsUpdate=this.tEnd.needsUpdate=!0,this.dStart.needsUpdate=this.dEnd.needsUpdate=!0,this.arcs.push(l)}point({a:t,b:e,angle:n,altitude:s},r,a){if(n<.001)a.copy(t).lerp(e,r);else{let o=Math.sin(n),c=Math.sin((1-r)*n)/o,l=Math.sin(r*n)/o;a.set(t.x*c+e.x*l,t.y*c+e.y*l,t.z*c+e.z*l)}return a.multiplyScalar(1+s*Math.sin(r*Math.PI))}release(t){let{slot:e}=t;this.arcs.splice(this.arcs.indexOf(t),1),this.tState.array.fill(0,e*3,e*3+3),this.dState.array[e*2+1]=-1;for(let n=0;n<3;n++)this.pCenter.array[e*12+n*4+3]=0;this.slots.push(e)}update(t){let e=this.tState.array,n=this.dState.array,s=this.pCenter.array,r=i.tmp;for(let a=this.arcs.length-1;a>=0;a--){let o=this.arcs[a],{slot:c,travel:l}=o;o.time+=t;let h=o.time,u=.5,f=u+l+.25,p=f+l,g=p+.25,x=g+l,m=x+.5;if(h>m+yg){this.release(o);continue}let d=0,E=0,v=0;h>=f&&h<g?(v=5,d=Math.min((h-f)/l,1)):h>=g&&h<x&&(v=7,d=1,E=(h-g)/l),e[c*3]=d,e[c*3+1]=E,e[c*3+2]=v,n[c*2]=Math.max(0,h-u)*.12,n[c*2+1]=h>=u&&h<p?Math.min((h-u)/l,1):-1,o.ends+=((h<m?1:0)-o.ends)*xl(8,t),o.head+=((v===5&&d<1?1:0)-o.head)*xl(12,t),s[c*12+3]=s[c*12+7]=o.ends,v===5&&(this.point(o,d,r),s[c*12+8]=r.x,s[c*12+9]=r.y,s[c*12+10]=r.z),s[c*12+11]=v===5?o.head:0}this.tState.needsUpdate=this.dState.needsUpdate=this.pCenter.needsUpdate=!0}dispose(){this.disposables.forEach(t=>t.dispose())}};$i.tmp=new P;var ia=new P(.949,.718,.239),sa=23.5*Math.PI/180,en=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ml=i=>i*i*i*(i*(i*6-15)+10),Sl={NY:[40.7,-74],SF:[37.8,-122.4],CHI:[41.9,-87.6],AUS:[30.3,-97.7],SEA:[47.6,-122.3],DEL:[28.6,77.2],BOM:[19.1,72.9],BLR:[13,77.6],HYD:[17.4,78.5],LON:[51.5,-.1],DXB:[25.2,55.3],SIN:[1.35,103.8],TYO:[35.7,139.7],SAO:[-23.5,-46.6],LOS:[6.5,3.4],NBO:[-1.3,36.8]},lr="NY-BOM LON-DEL SF-BLR DXB-NBO CHI-DEL NY-LON AUS-HYD SIN-TYO SEA-BLR SAO-LOS NY-BLR LON-BOM SF-DEL NY-SAO CHI-HYD DXB-BOM".split(" ").map(i=>i.split("-").map(t=>({lat:Sl[t][0],lon:Sl[t][1]}))),hr={globe:{face:1,alpha:.95,rot:(i,t)=>i.makeRotationZ(-sa).multiply(nn.makeRotationY(t.spin))},ghost:{shape:"globe",face:1,alpha:.2,rot:(i,t)=>i.makeRotationZ(-sa).multiply(nn.makeRotationY(t.spin))},world:{shape:"globe",face:1,alpha:.7,rot:(i,t)=>i.makeRotationZ(-sa).multiply(nn.makeRotationY(t.spin))},link:{alpha:.62,rot:(i,t)=>i.makeRotationY(Math.sin(t.t*.5)*.55+t.px*.4).multiply(nn.makeRotationX(.35+t.py*.3))},usd:{face:2,alpha:.8,rot:(i,t)=>i.makeRotationX(.12+t.py*.25).multiply(nn.makeRotationY(Math.sin(t.t*.6)*.5+t.px*.4+t.flip))},inr:{face:2,alpha:.8,rot:(i,t)=>i.makeRotationX(.12+t.py*.25).multiply(nn.makeRotationY(Math.sin(t.t*.6)*.5+t.px*.4+t.flip-Math.PI))},net:{alpha:.72,fit:.86,rot:(i,t)=>i.makeRotationX(.22+t.py*.2).multiply(nn.makeRotationY(-.55+Math.sin(t.t*.35)*.35+t.px*.4))},chain:{alpha:.62,fit:.86,rot:(i,t)=>i.makeRotationX(.55+t.py*.15).multiply(nn.makeRotationY(.62+Math.sin(t.t*.4)*.16+t.px*.35))},map:{alpha:.6,fit:.5,wide:!0,rot:(i,t)=>i.makeRotationX(-.95+.72*t.flat+t.py*.05)},dust:{alpha:.5,view:!0,rot:i=>i.identity()}},nn=new se,Mg=`
attribute vec4 aFrom, aTo;
uniform mat4 uA, uB;
uniform float uMix, uTime, uNoise, uSize, uPersp, uAspect, uPtrOn, uRadius;
uniform vec2 uAlpha, uFace, uDrift, uPtr;
varying float vAlpha, vGold;
float facing(vec3 local, vec3 world, mat4 m, float mode) {
  if (mode < 0.5) return 1.0;
  vec3 n = mode < 1.5 ? local : vec3(0.0, 0.0, sign(local.z));
  n = normalize(mat3(m) * n);
  float d = dot(n, normalize(cameraPosition - world));
  return mode < 1.5 ? 0.05 + 0.95 * smoothstep(-0.02, 0.22, d) : 0.12 + 0.88 * smoothstep(-0.05, 0.15, d);
}
vec2 tone(float w) {
  if (w < 0.0) return vec2(0.0);
  if (w <= 1.0) return vec2(1.0, w);
  float head = fract(uTime * 0.28) * 1.5 - 0.2, d = (w - 2.0) - head;
  float hot = exp(-d * d * (d > 0.0 ? 900.0 : 60.0));
  return vec2(1.2 + hot * 1.6, 1.0);
}
void main() {
  float k = clamp(uMix * 1.45 - position.x * 0.45, 0.0, 1.0);
  k = k * k * (3.0 - 2.0 * k);
  vec3 a = (uA * vec4(aFrom.xyz, 1.0)).xyz, b = (uB * vec4(aTo.xyz, 1.0)).xyz;
  vec3 drift = vec3(sin(uTime * 0.13 + position.y * 40.0), cos(uTime * 0.11 + position.z * 40.0), 0.0) * 26.0;
  a += drift * uDrift.x; b += drift * uDrift.y;
  vec3 p = mix(a, b, k);
  float arc = sin(k * 3.14159);
  vec3 q = p * 0.0052 + position * 0.6;
  p += arc * uNoise * vec3(sin(q.y * 2.3 + uTime * 0.7 + position.z * 5.0), cos(q.x * 2.1 - uTime * 0.6 + position.x * 5.0), 1.4 * sin(q.x + q.y + position.y * 6.0));
  vec2 ta = tone(aFrom.w), tb = tone(aTo.w), t = mix(ta, tb, k);
  float al = mix(ta.x * uAlpha.x * facing(aFrom.xyz, a, uA, uFace.x), tb.x * uAlpha.y * facing(aTo.xyz, b, uB, uFace.y), k);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  vec2 d = (gl_Position.xy / gl_Position.w - uPtr) * vec2(uAspect, 1.0);
  float near = uPtrOn * smoothstep(0.3, 0.0, length(d));
  vGold = max(mix(ta.y, tb.y, k), max(near, arc * 0.55));
  vAlpha = al * (1.0 + near * 0.5);
  gl_PointSize = uSize * (uPersp / -mv.z) * (0.85 + 0.35 * position.y) * (1.0 + 0.35 * min(t.x - 1.0, 1.0) * step(1.05, t.x));
}`,Sg=`
uniform vec3 uGold;
varying float vAlpha, vGold;
void main() {
  float r = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.28, r) * vAlpha;
  if (a < 0.004) discard;
  gl_FragColor = vec4(mix(vec3(0.93, 0.93, 0.95), uGold, vGold) * a, a);
}`;function El(i,t){let e={t:0,spin:3.05,spinV:0,flip:0,flat:0,px:0,py:0,dragging:!1,dx:0},n={},s=F=>n[F]??(n[F]=new Se(ea[F](),4)),r=new _e(30,1,1,10),a=new se,o=new se,c=1,l=1,h=1,u=null,f,p,g,x,m,d,E,v,A,b=0,T=0,R=0,k=0,S=0,_=Math.min(devicePixelRatio||1,2),V=0,j=0,Z=matchMedia("(prefers-reduced-motion: reduce)").matches;try{u=new Ji({canvas:i,alpha:!0,antialias:!1,powerPreference:"high-performance"})}catch{u=null}if(u){u.setClearColor(0,0),u.outputColorSpace=Je,Qt.enabled=!1,f=new er;let F=new Fe,J=new Float32Array(Zi*3).map(Math.random);F.setAttribute("position",new Se(J,3)),g={uA:{value:a},uB:{value:o},uMix:{value:0},uTime:{value:0},uNoise:{value:0},uSize:{value:2},uPersp:{value:1},uAspect:{value:1},uPtrOn:{value:0},uRadius:{value:1},uAlpha:{value:new St},uFace:{value:new St},uDrift:{value:new St},uPtr:{value:new St},uGold:{value:ia}},p=new nr(F,new Re({uniforms:g,vertexShader:Mg,fragmentShader:Sg,transparent:!0,depthTest:!1,depthWrite:!1,blending:Qo,blendSrc:rr,blendDst:rr})),p.frustumCulled=!1,p.renderOrder=1,f.add(p),m=new tn,m.matrixAutoUpdate=!1;let tt=(ft,yt,Gt,Mt,U)=>{let Yt=new Te(new Ci(ft,64,48),new Re({uniforms:{uFade:{value:0},uGold:{value:ia}},side:yt,transparent:!0,depthWrite:U,vertexShader:"varying vec3 vN,vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*normal);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform float uFade;uniform vec3 uGold;varying vec3 vN,vP;void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP);${Gt}}`}));return Yt.renderOrder=Mt,m.add(Yt),Yt};d=tt(.985,ke,"float f=pow(1.-max(dot(n,v),0.),3.2);float l=max(dot(n,normalize(vec3(-.55,.75,.25))),0.);vec3 c=vec3(.036,.036,.045)+mix(vec3(.5),uGold,.55)*f*(.1+l*.75);gl_FragColor=vec4(c,uFade);",0,!0),E=tt(1.16,Me,"float f=max(-dot(n,v),0.);float l=max(dot(n,normalize(vec3(-.55,.75,.0))),0.);gl_FragColor=vec4(mix(vec3(.8),uGold,.7),pow(f*1.75,3.)*(.03+l*.42)*uFade);",-1,!1),x=new $i,m.add(x.group),f.add(m);let ot=new P(...qi(39,-98)),pt=new P(...qi(21.5,79)),mt=new Ri(ot,new P((ot.x+pt.x)/2,.75,1),pt);v=new Te(new sr(mt,90,.006,8),new Re({uniforms:{uFade:{value:0},uTime:g.uTime,uGold:{value:ia},uDraw:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Us,vertexShader:"varying float vT;void main(){vT=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uFade,uTime,uDraw;uniform vec3 uGold;varying float vT;void main(){if(vT>uDraw)discard;float d=vT-(fract(uTime*.22)*1.5-.2);float h=exp(-d*d*(d>0.?4000.:50.));gl_FragColor=vec4(uGold*vec3(.9,.82,.62)+h*vec3(.3,.26,.2),(.3+h*.7)*uFade);}"})),v.matrixAutoUpdate=!1,v.frustumCulled=!1,v.renderOrder=3,f.add(v);for(let ft=0;ft<9;ft++)x.spawn(...lr[j++%lr.length],.3+ft*.75)}else A=i.getContext("2d");let L=()=>{if(c=i.clientWidth,l=i.clientHeight,h=l/2/Math.tan(15*Math.PI/180),r.aspect=c/l,r.near=h*.2,r.far=h*3,r.position.z=h,r.updateProjectionMatrix(),r.updateMatrixWorld(),u)u.setPixelRatio(_),u.setSize(c,l,!1);else{let F=Math.min(_,1.5);i.width=c*F,i.height=l*F,A.setTransform(F,0,0,F,0,0)}},H=(F,J)=>{let tt=hr[F.pose];if(tt.rot(J,e),tt.view)return J.makeScale(c*.62,l*.6,l*.35),1;let ot=F.slot.getBoundingClientRect(),pt=tt.wide?ot.width/2:Math.min(ot.width,ot.height)/2,mt=pt*(tt.fit||1);return nn.makeScale(mt,mt,mt),J.premultiply(nn),J.setPosition(ot.left+ot.width/2-c/2,l/2-ot.top-ot.height/2,0),mt},Q=(F,J,tt)=>F.pose==="map"?1:J.pose==="map"?en((tt-.8)/.2):0,W=new P,q={S:e,resize:L,flat:0,webgl:!!u,pointer(F,J,tt){T=F,R=J,S=tt?1:0},project(F,J){return W.set(...qi(F,J)).applyMatrix4(o).project(r),[(W.x+1)/2*c,(1-W.y)/2*l]},frame(F,J,tt,ot){e.t+=Z?0:F;let pt=1-Math.exp(-F*5);e.px+=((S?T/c-.5:0)-e.px)*pt,e.py+=((S?R/l-.5:0)-e.py)*pt,k+=(S-k)*pt,e.dragging?e.spin+=e.dx*.005:(e.spinV*=Math.pow(.95,F*60),e.spin+=e.spinV*.005*F*60+(Z?0:F*.07)),e.dx=0;let mt=Ml(en(ot)),ft=J,yt=tt;b<1&&(b=Z?1:Math.min(1,b+F/2.4),J===t[0]&&ot<=0&&(ft={pose:"dust"},yt=J,mt=Ml(b))),e.flip=ft.pose==="usd"?mt*Math.PI:yt.pose==="usd"?0:Math.PI;let Gt=H(ft,a),Mt=H(yt,o),U=hr[ft.pose],Yt=hr[yt.pose],gt=(Zt,w)=>Zt.view?2.2:Zt.wide?en(w*.0085,1.5,3.1):Zt.face===1?en(w*.0068,1.35,3):en(w*.0078,1.4,2.7),Et=(Zt,w)=>Zt.wide?en(w/230,.4,1):Zt.face===1?en(w/300,.55,1):Zt.view?1:en(w/210,.7,1),wt=hr[ft.pose].shape==="globe"&&ft.pose!=="globe";if(!u)return I(U,Yt,ft,yt,mt);let jt=p.geometry,It=s(U.shape||ft.pose),Dt=s(Yt.shape||yt.pose);jt.attributes.aFrom!==It&&jt.setAttribute("aFrom",It),jt.attributes.aTo!==Dt&&jt.setAttribute("aTo",Dt),g.uMix.value=mt,g.uTime.value=e.t,g.uPersp.value=h,g.uAspect.value=c/l,g.uNoise.value=Math.min(c,l)*(wt?.012:.1),g.uSize.value=(gt(U,Gt)*(1-mt)+gt(Yt,Mt)*mt)*_,g.uAlpha.value.set(U.alpha*Et(U,Gt),Yt.alpha*Et(Yt,Mt)),g.uFace.value.set(U.face||0,Yt.face||0),g.uDrift.value.set(U.view?1:0,Yt.view?1:0),g.uPtr.value.set(T/c*2-1,1-R/l*2),g.uPtrOn.value=k;let Vt=ft.pose==="globe"?en(1-mt*3.2):yt.pose==="globe"?en((mt-.72)/.28):0;m.visible=Vt>.003,m.visible&&(m.matrix.copy(ft.pose==="globe"?a:o),m.matrixWorldNeedsUpdate=!0,d.material.uniforms.uFade.value=E.material.uniforms.uFade.value=x.fade.value=Vt,x.fading.forEach(Zt=>Zt.opacity=Vt),Z||((V+=F)>.85&&(V=0,x.spawn(...lr[j++%lr.length])),x.update(F)));let ne=Q(ft,yt,mt);return v.visible=ne>.003,v.visible&&(v.matrix.copy(o),v.matrixWorldNeedsUpdate=!0,v.material.uniforms.uFade.value=ne,v.material.uniforms.uDraw.value=.02+.98*ne),u.render(f,r),ne},setQuality(F){_=F,L()},get quality(){return _},prepare(){Object.keys(ea).forEach((F,J)=>setTimeout(()=>{let tt=s(F);u&&p.geometry.setAttribute("aFrom",tt)},120*J))}},X=new P,Y=new P;function I(F,J,tt,ot,pt){let mt=s(F.shape||tt.pose).array,ft=s(J.shape||ot.pose).array;A.clearRect(0,0,c,l),A.fillStyle="#fff";let yt=null;for(let Gt=0;Gt<Zi;Gt+=4){let Mt=Gt*4,U=mt[Mt+3],Yt=ft[Mt+3],gt=(U<0?0:F.alpha)*(1-pt)+(Yt<0?0:J.alpha)*pt;if(gt<.03||(X.set(mt[Mt],mt[Mt+1],mt[Mt+2]).applyMatrix4(a),Y.set(ft[Mt],ft[Mt+1],ft[Mt+2]).applyMatrix4(o),(pt<.5?F:J).face===1&&(pt<.5?X:Y).z<0))continue;X.lerp(Y,pt);let Et=h/(h-X.z),wt=(pt<.5?U:Yt)>.5;wt!==yt&&(A.fillStyle=(yt=wt)?"#f2b73d":"#fff"),A.globalAlpha=gt,A.fillRect(c/2+X.x*Et,l/2-X.y*Et,1.5,1.5)}return Q(tt,ot,pt)}return q}var te=(i,t=document)=>t.querySelector(i),vn=(i,t=document)=>[...t.querySelectorAll(i)],xn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),is=matchMedia("(prefers-reduced-motion: reduce)").matches,Eg=te("#field"),ss=is?null:new Aa({lerp:.1}),aa=i=>ss?ss.scrollTo(i,{duration:1.4}):scrollTo(0,i),Be=i=>te("#slot-"+i),sn=[{pose:"globe",slot:Be("globe")},{pose:"link",slot:Be("flow")},{pose:"usd",slot:Be("flow")},{pose:"inr",slot:Be("flow")},{pose:"dust"},{pose:"net",slot:Be("net")},{pose:"chain",slot:Be("chain")},{pose:"ghost",slot:Be("ghost")},{pose:"world",slot:Be("map")},{pose:"map",slot:Be("map")}],Pe=El(Eg,sn);document.documentElement.classList.toggle("no-webgl",!Pe.webgl);var Kt=1,rs=[0,1],ns=i=>i.getBoundingClientRect().top+scrollY;function fr(){Pe.resize(),Kt=innerHeight;let i=te("#flow"),t=ns(i),e=Math.max(1,i.offsetHeight-Kt);rs=[t,e];let n=u=>[ns(u),ns(u)+u.offsetHeight],s=(u,f)=>{let[p,g]=n(u);if(getComputedStyle(te(".pin",u)).position==="sticky")return[p-Kt*.18,g-Kt*.82];let x=Be(f).getBoundingClientRect(),m=x.top+scrollY+x.height/2;return[m-Kt*.68,m-Kt*.2]},r=n(te("#edge")),a=n(te("#magicians")),o=Be("map").getBoundingClientRect(),c=o.top+scrollY+o.height/2,l=Math.min(c-Kt*.5,document.documentElement.scrollHeight-Kt*1.1);[[-1e9,Kt*.12],[t-Kt*.1,t+e*.2],[t+e*.4,t+e*.6],[t+e*.8,t+e+Kt*.12],[r[0]-Kt*.15,r[1]-Kt*.95],s(te("#magic"),"net"),s(te("#security"),"chain"),[a[0]-Kt*.25,l-Kt*1],[l-Kt*.55,l-Kt*.45],[l,1e9]].forEach(([u,f],p)=>{let g=p?sn[p-1].end:-1e9;sn[p].start=Math.max(u,g+(p?Kt*.25:0)),sn[p].end=Math.max(f,sn[p].start+1)})}var dr=te("header"),wg=vn(".step"),Pl=vn(".rail button"),Ag=te(".rail"),wl=te(".plane"),Al=te(".hero-copy"),bl=vn(".marker"),bg=Be("map"),ts=scrollY,ur=performance.now(),_l=-1,Tl=-1,ge={n:0,sum:0,skip:90,done:!1,was:0,from:0},Rl=!1;function _g(i){if(ge.done||i>.25)return;if(ge.skip>0)return void ge.skip--;if(ge.sum+=i,++ge.n<60)return;let t=ge.sum/ge.n;if(ge.n=ge.sum=0,ge.from&&t>ge.was*.88){Pe.setQuality(ge.from),ge.done=!0;return}ge.from=0,t>1/42&&Pe.quality>1&&(ge.was=t,ge.from=Pe.quality,ge.skip=20,Pe.setQuality(Pe.quality>1.5?1.5:1))}function Ll(i){requestAnimationFrame(Ll);let t=Math.min((i-ur)/1e3,.1);_g((i-ur)/1e3),ur=i,ss?.raf(i);let e=scrollY;ts+=(e-ts)*(is?1:1-Math.exp(-t*9));let n=0;for(;n<sn.length-1&&ts>=sn[n+1].start;)n++;let s=sn[n],r=sn[Math.min(n+1,sn.length-1)],a=s===r?0:xn((ts-s.end)/(r.start-s.end)),o=xn((ts-rs[0])/rs[1]);Ag.style.setProperty("--p",xn((o-.1)/.72).toFixed(4));let c=o<.3?0:o<.7?1:2;if(c!==_l&&(_l=c,wg.forEach((f,p)=>{f.classList.toggle("on",p===c),f.classList.toggle("past",p<c)}),Pl.forEach((f,p)=>{f.classList.toggle("on",p<=c),p===c?f.setAttribute("aria-current","step"):f.removeAttribute("aria-current")})),e<Kt*1.1){let f=xn(e/(Kt*.55));Al.style.opacity=1-f,Al.style.transform=`translate3d(0,${-f*40}px,0)`}dr.classList.toggle("scrolled",e>24);let l=wl.getBoundingClientRect();if(l.top<Kt*1.4&&l.bottom>-Kt*.4){let f=is?1:xn((Kt*1.02-l.top)/(Kt*.62));f!==Tl&&wl.style.setProperty("--p",(Tl=f).toFixed(4))}let h=bg.getBoundingClientRect();if(Pe.S.flat=xn((Kt*1.05-h.top)/(Kt*.75)),(Rl=!Rl)&&s.pose==="dust"&&a===0){ra+=t;return}let u=Pe.frame(t+ra,s,r===s?s:r,a);ra=0,u>.01?bl.forEach(f=>{let[p,g]=Pe.project(+f.dataset.lat,+f.dataset.lon);f.style.transform=`translate3d(${p-h.left}px,${g-h.top}px,0) translate(-50%,-50%) scale(${.6+u*.4})`,f.style.opacity=u}):bl.forEach(f=>f.style.opacity=0)}var ra=0;addEventListener("pointermove",i=>i.pointerType==="mouse"&&Pe.pointer(i.clientX,i.clientY,!0),{passive:!0});document.addEventListener("pointerleave",()=>Pe.pointer(0,0,!1));{let i=Be("globe"),t=Pe.S,e=null,n=0,s=0;i.addEventListener("pointerdown",a=>{e!==null||a.button||(e=a.pointerId,n=a.clientX,s=a.timeStamp,t.dragging=!0,t.spinV=0,i.setPointerCapture(e))}),i.addEventListener("pointermove",a=>{if(a.pointerId!==e)return;let o=a.clientX-n,c=Math.max(1,a.timeStamp-s);t.dx+=o,t.spinV+=(xn(o/c*16.7,-40,40)-t.spinV)*.5,n=a.clientX,s=a.timeStamp});let r=a=>{a.pointerId===e&&(e=null,t.dragging=!1,(a.type==="pointercancel"||a.timeStamp-s>80)&&(t.spinV=0))};i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r)}var ca=te(".menu-button"),Il=()=>{dr.classList.remove("open"),ca.setAttribute("aria-expanded","false")};ca.addEventListener("click",()=>ca.setAttribute("aria-expanded",String(dr.classList.toggle("open"))));document.addEventListener("pointerdown",i=>dr.contains(i.target)||Il());document.addEventListener("click",i=>{let t=i.target.closest('a[href^="#"]');if(!t)return;i.preventDefault(),Il();let e=t.getAttribute("href");if(e==="#waitlist")return Bl();if(e==="#home")return aa(0);let n=te(e);aa(ns(n)+(n.dataset.offset?+n.dataset.offset*Kt:0))});Pl.forEach((i,t)=>i.addEventListener("click",()=>aa(rs[0]+rs[1]*[.1,.5,.92][t])));var oa=[{label:["Chimère"],x:[.12,.13],y:.85,gold:1,at:["r","r"],rows:[["Chimère","1% flat","20 seconds"]]},{label:["Skydo"],x:[.4,.39],y:.73,at:["tr","tr"],rows:[["Skydo","$19 flat + GST (~2%)","~24h"]]},{label:["Wise,","Razorpay"],x:[.62,.61],y:.73,at:["r","r"],rows:[["Wise","1.6% + GST (~2%)","1–2 days"],["Razorpay","~1.2–2.5%","T+1 (1–2 days)"]]},{label:["Payoneer"],x:[.62,.61],y:.55,at:["r","r"],rows:[["Payoneer","2–5%, FX-heavy","1–3 days"]]},{label:["Banks"],x:[.85,.91],y:.44,at:["tr","tl"],rows:[["Banks · SWIFT","3–6%, opaque","2–5 days"]]},{label:["PayPal"],x:[.85,.91],y:.08,at:["r","bl"],rows:[["PayPal","7–8%, FX-heavy","2–5 days"]]}],Tg=[["7.5%",.08],["4.5%",.44],["3.5%",.55],["2%",.73],["1%",.85,1]],Rg=[["20 seconds",.12,.13,1],["~24h",.4,.39],["1–3 days",.62,.61],["2–5 days",.85,.91]],Dn=te(".chart"),Dl=matchMedia("(min-width: 700px)");function Ul(){let i=Dl.matches?{v:[1e3,560],o:[84,20],w:846,h:480,f:20,d:6,k:0,lh:24}:{v:[400,420],o:[50,16],w:336,h:350,f:15,d:5,k:1,lh:18},t=u=>i.o[0]+u*i.w,e=u=>i.o[1]+u*i.h,n=e(1),s=12,r=i.k?12:7,a=`<svg viewBox="0 0 ${i.v}" aria-hidden="true"><g class="grid">`;for(let u=1;u<=s;u++)a+=`<path d="M${t(u/s)} ${i.o[1]}V${n}"/>`;for(let u=0;u<r;u++)a+=`<path d="M${i.o[0]} ${e(u/r)}H${t(1)}"/>`;a+=`</g><path class="axis" d="M${i.o[0]} ${i.o[1]}V${n}H${t(1)}"/>`,Tg.forEach(([u,f,p])=>a+=`<text class="${p?"gold":""}" x="${i.o[0]-12}" y="${e(f)+i.f*.35}" text-anchor="end" font-size="${i.f}">${u}</text>`),Rg.forEach(([u,f,p,g])=>a+=`<text class="${g?"gold":""}" x="${t(i.k?p:f)}" y="${n+i.f*1.9}" text-anchor="middle" font-size="${i.f}">${u}</text>`);let o="";oa.forEach((u,f)=>{let p=t(u.x[i.k]),g=e(u.y),x=u.at[i.k],m=x.includes("l"),d=u.label.length,E=x[0]==="t"?g-i.d-6:x[0]==="b"?g+i.f+i.d+4:g+i.f*.35-(d-1)*i.lh/2;a+=`<g class="pt ${u.gold?"gold":""}" data-i="${f}" style="--d:${(oa.length-1-f)*.16}s"><path class="guide h" d="M${i.o[0]} ${g}H${p}"/><path class="guide" d="M${p} ${n}V${g}"/>${u.gold?`<circle class="ping" cx="${p}" cy="${g}" r="${i.d}"/>`:""}<circle class="dot" cx="${p}" cy="${g}" r="${u.gold?i.d+2:i.d}"/>${u.label.map((v,A)=>`<text x="${p+(m?-1:1)*(i.d+8)}" y="${E+A*i.lh}" text-anchor="${m?"end":"start"}" font-size="${i.f}">${v}</text>`).join("")}</g>`,o+=`<button type="button" data-i="${f}" style="left:${p/i.v[0]*100}%;top:${g/i.v[1]*100}%" aria-label="${u.rows.map(v=>`${v[0]}: cost ${v[1]}, speed ${v[2]}`).join(". ")}"></button>`}),Dn.innerHTML=a+`</svg>${o}<div class="tip" aria-hidden="true"></div>`;let c=te(".tip",Dn),l=u=>{let f=oa[u],p=te(`button[data-i="${u}"]`,Dn);vn(".pt",Dn).forEach(T=>T.classList.toggle("hot",+T.dataset.i===u)),c.innerHTML=f.rows.map(T=>`<dl><dt>${T[0]}</dt><dd><span>Cost</span>${T[1]}</dd><dd><span>Speed</span>${T[2]}</dd></dl>`).join("");let g=p.offsetLeft,x=p.offsetTop,m=c.offsetWidth,d=c.offsetHeight,E=Dn.offsetWidth,v=Dn.offsetHeight,A,b;i.k?(A=xn(g-m/2,0,E-m),b=x-d-22>0?x-d-22:x+22):(A=g>E/2?g-m-26:g+26,b=xn(x-d/2,0,v-d)),c.style.transform=`translate(${A}px,${b}px)`,c.classList.add("on")},h=()=>{c.classList.remove("on"),vn(".pt.hot",Dn).forEach(u=>u.classList.remove("hot"))};vn("button",Dn).forEach(u=>{let f=+u.dataset.i;u.onpointerenter=p=>p.pointerType==="mouse"&&l(f),u.onpointerleave=p=>p.pointerType==="mouse"&&h(),u.onfocus=u.onclick=()=>l(f),u.onblur=h})}Ul();Dl.addEventListener("change",Ul);var Fl=new IntersectionObserver(i=>i.forEach(t=>{t.isIntersecting&&(t.target.classList.add("in"),Fl.unobserve(t.target))}),{rootMargin:"0px 0px -18% 0px",threshold:.15});vn("[data-in]").forEach(i=>Fl.observe(i));matchMedia("(hover: hover)").matches&&!is&&vn(".card").forEach(i=>{i.addEventListener("pointermove",t=>{let e=i.getBoundingClientRect(),n=(t.clientX-e.left)/e.width,s=(t.clientY-e.top)/e.height;i.style.setProperty("--x",n.toFixed(3)),i.style.setProperty("--y",s.toFixed(3)),i.classList.add("lean")}),i.addEventListener("pointerleave",()=>{i.classList.remove("lean"),i.style.setProperty("--x",.5),i.style.setProperty("--y",.5)})});{let i=te(".cards"),t=vn(".dots button"),e=()=>{let n=i.children[1].offsetLeft-i.children[0].offsetLeft,s=i.scrollLeft>=i.scrollWidth-i.clientWidth-2,r=s?2:Math.round(i.scrollLeft/n);t.forEach((a,o)=>o===r?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))};i.addEventListener("scroll",e,{passive:!0}),t.forEach((n,s)=>n.addEventListener("click",()=>i.scrollTo({left:i.children[s].offsetLeft-i.children[0].offsetLeft,behavior:is?"auto":"smooth"})))}var Un=te("dialog"),la=te("form"),Cl=te(".note"),es=te("form button");function Bl(){Un&&(ss?.stop(),Un.showModal(),te("input",la).focus())}Un&&(Un.addEventListener("close",()=>ss?.start()),Un.addEventListener("click",i=>(i.target===Un||i.target.closest(".close"))&&Un.close()),la.addEventListener("submit",async i=>{i.preventDefault();let t=la.email.value.trim(),e=(n,s)=>{Cl.textContent=n,Cl.classList.toggle("ok",!!s)};if(!t)return e("Please enter your email");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t))return e("Please enter a valid email");e(""),es.disabled=!0,es.textContent="Joining...";try{if(!(await fetch("/api/joinwaitlist",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:t})})).ok)throw 0;e("You're on the waitlist!",!0),es.textContent="Joined",setTimeout(()=>Un.close(),2e3)}catch{e("Could not join right now. Please try again."),es.disabled=!1,es.textContent="Join"}}));var ha=0;addEventListener("resize",()=>{(innerWidth!==ha||Math.abs(innerHeight-Kt)>130)&&(ha=innerWidth,fr())});ha=innerWidth;fr();new ResizeObserver(()=>fr()).observe(document.body);document.fonts?.ready.then(fr);requestAnimationFrame(i=>{ur=i,document.documentElement.classList.add("ready"),Ll(i)});setTimeout(Pe.prepare,1200);location.hash.length>1&&/^#[a-z]+$/.test(location.hash)&&(location.hash==="#waitlist"?Bl():te(location.hash)&&scrollTo(0,ns(te(location.hash))));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
