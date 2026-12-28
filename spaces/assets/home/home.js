/* Beyond Spaces concept home. One set of dimensions draws the 2D plan and builds the 3D model.
   x runs left to right, z runs back to front, metres. Inside faces: x -6..6, z -4.5..4.5. */
(function(g){
"use strict";
var H=2.7, PI=Math.PI;
var ROOMS=[
  {id:"living",n:"Living",x0:-6,x1:-2,z0:.8,z1:4.5,at:[-2.75,1.5],yaw:-.95},
  {id:"kitchen",n:"Kitchen and dining",x0:-2,x1:3.2,z0:.8,z1:4.5,at:[-1.75,1.45],yaw:1.12},
  {id:"main",n:"Main bedroom",x0:2,x1:6,z0:-4.5,z1:.8,at:[3.05,-.85],yaw:2.72},
  {id:"guest",n:"Guest bedroom",x0:3.2,x1:6,z0:.8,z1:4.5,at:[3.75,1.35],yaw:.62},
  {id:"two",n:"Bedroom two",x0:-6,x1:-2.5,z0:-4.5,z1:.8,at:[-3.45,-.75],yaw:-2.55},
  {id:"study",n:"Study",x0:-.5,x1:2,z0:-4.5,z1:.8,at:[.45,.2],yaw:2.95},
  {id:"bath",n:"Bathroom",x0:-2.5,x1:-.5,z0:-4.5,z1:.8,at:[-1.25,-.25],yaw:3.36}
];
/* runs: axis, fixed coordinate, from, to, thickness, openings [type, from, to, sill, head] */
var RUNS=[
  ["x",4.65,-6.3,6.3,.3,[["w",-5.6,-2.7,.06,2.4],["e",-2.35,-1.4],["w",-1,2.5,.06,2.4],["w",3.9,5.4,.9,2.3]]],
  ["x",-4.65,-6.3,6.3,.3,[["w",-5.1,-3.4,.9,2.3],["w",-1.9,-1.1,1.55,2.3],["w",0,1.5,.9,2.3],["w",3,5,1.6,2.3]]],
  ["z",-6.15,-4.5,4.5,.3,[["w",-1.7,-.3,.9,2.3],["w",1.7,3.7,1.15,2.3]]],
  ["z",6.15,-4.5,4.5,.3,[["w",-3.2,-.9,.4,2.3]]],
  ["x",.8,-6,6,.12,[["d",-3.55,-2.65,1],["d",-1.9,-1,-1],["d",0,.9,1],["d",2.15,3.05,-1]]],
  ["z",-2.5,-4.5,.74,.12,[]],["z",-.5,-4.5,.74,.12,[]],["z",2,-4.5,.74,.12,[]],
  ["z",3.2,.86,4.5,.12,[["d",.95,1.85,1]]]
];
/* furniture: kind, x, z, turn, width, depth */
var ITEMS=[
  ["rug",-4.05,2.75,0,2.9,2.7],["sofa",-5.42,2.75,PI/2,2.5,.98],["coffee",-3.95,2.75,0,.75,1.2],["arm",-3.55,4.0,PI-.35,.8,.8],["media",-2.32,3.05,-PI/2,1.9,.42],["lampf",-5.55,1.2,0,.4,.4],["plant",-5.5,4.08,0,.5,.5],
  ["table",-.62,3.1,0,.95,2],["chair",-1.32,2.6,PI/2,.46,.48],["chair",-1.32,3.6,PI/2,.46,.48],["chair",.08,2.6,-PI/2,.46,.48],["chair",.08,3.6,-PI/2,.46,.48],
  ["island",1.42,3.15,0,.85,2.1],["stool",.8,2.55,PI/2,.36,.36],["stool",.8,3.15,PI/2,.36,.36],["stool",.8,3.75,PI/2,.36,.36],["counter",2.83,3.2,-PI/2,2.5,.62],
  ["bed",4.1,-3.35,0,1.8,2.1],["side",2.88,-4.2,0,.46,.42],["side",5.32,-4.2,0,.46,.42],["wardrobe",2.38,-1.75,PI/2,2.1,.6],["arm",5.35,-.1,PI+.6,.8,.8],["plant",5.6,-1.5,0,.45,.45],["rugs",4.1,-2.5,0,2.7,1.8],
  ["bed",5.0,3.1,-PI/2,1.5,2.0],["side",5.78,4.18,0,.4,.4],["wardrobe",5.3,1.16,0,1.3,.58],
  ["bed",-4.9,-2.95,PI/2,1.6,2.05],["side",-5.75,-1.88,PI/2,.42,.42],["side",-5.75,-4.12,PI/2,.42,.42],["wardrobe",-2.86,-2.9,-PI/2,2.4,.6],["desk",-5.1,.42,PI,1.4,.6],["plant",-5.65,-.95,0,.4,.4],
  ["desk",.75,-4.08,0,1.8,.68],["chair",.75,-3.35,PI,.5,.5],["shelf",1.78,-1.9,-PI/2,2.4,.34],["arm",.1,-1.55,.9,.8,.8],["rugs",.75,-2.6,0,1.7,2.2],
  ["tub",-1.5,-4.02,0,1.7,.78],["vanity",-2.2,-2.0,PI/2,1.4,.5],["wc",-.88,-2.2,-PI/2,.4,.62]
];

/* ---------- 2D plan ---------- */
function rect(w,d,r,c){ return '<rect x="'+(-w/2).toFixed(3)+'" y="'+(-d/2).toFixed(3)+'" width="'+w+'" height="'+d+'" rx="'+(r||0)+'"'+(c?' class="'+c+'"':"")+"/>"; }
function rc(x,z,w,d,r){ return '<rect x="'+x+'" y="'+z+'" width="'+w+'" height="'+d+'" rx="'+(r||0)+'"/>'; }
function sym(k,w,d){
  var a=-w/2,b=-d/2;
  switch(k){
    case "bed": return rect(w,d,.06)+rc(a+.12,b+.12,w/2-.18,.42,.08)+rc(.06,b+.12,w/2-.18,.42,.08)+'<path d="M'+a+" "+(b+.8)+"H"+(w/2)+'"/>';
    case "sofa": return rect(w,d,.12)+'<path d="M'+(a+.22)+" "+(d/2)+"V"+(b+.28)+"H"+(w/2-.22)+"V"+(d/2)+"M0 "+(b+.28)+"V"+(d/2)+'"/>';
    case "arm": return rect(w,d,.16)+rc(a+.14,b+.2,w-.28,d-.2,.08);
    case "chair": return rect(w,d,.08)+'<path d="M'+(a+.04)+" "+(b+.09)+"H"+(w/2-.04)+'"/>';
    case "stool": return '<circle r="'+w/2+'"/>';
    case "lampf": return '<circle r=".2"/><circle r=".05"/>';
    case "plant": return '<circle r="'+w/2+'"/><path d="M0 0L.02 -.2M0 0L.18 -.08M0 0L.13 .15M0 0L-.1 .18M0 0L-.19 -.05"/>';
    case "coffee": return rect(w,d,w/2.2);
    case "counter": return rect(w,d)+rc(-1,-.2,.5,.38,.05)+'<circle cx=".42" cy="-.1" r=".09"/><circle cx=".72" cy="-.1" r=".09"/><circle cx=".42" cy=".13" r=".07"/><circle cx=".72" cy=".13" r=".07"/>';
    case "island": return rect(w,d,.03);
    case "wardrobe": return rect(w,d)+'<path d="M'+a+" "+b+"L"+(w/2)+" "+(d/2)+'"/>';
    case "tub": return rect(w,d,.04)+rc(a+.09,b+.09,w-.18,d-.18,.28);
    case "vanity": return rect(w,d)+'<ellipse cx="'+(-w/4)+'" cy="0" rx=".2" ry=".15"/><ellipse cx="'+(w/4)+'" cy="0" rx=".2" ry=".15"/>';
    case "wc": return rc(-.2,b,.4,.2,.03)+'<ellipse cy=".1" rx=".18" ry=".22"/>';
    case "rug": case "rugs": return rect(w,d,.02,"dash");
    default: return rect(w,d,.02);
  }
}
function planSVG(){
  var w="",o="",f="";
  RUNS.forEach(function(r){
    var ax=r[0],c=r[1],t=r[4],p=r[2];
    function R(a,b){ if(b-a<.001) return ""; return ax==="x"?'<rect x="'+a.toFixed(3)+'" y="'+(c-t/2).toFixed(3)+'" width="'+(b-a).toFixed(3)+'" height="'+t+'"/>':'<rect x="'+(c-t/2).toFixed(3)+'" y="'+a.toFixed(3)+'" width="'+t+'" height="'+(b-a).toFixed(3)+'"/>'; }
    r[5].forEach(function(q){
      w+=R(p,q[1]); p=q[2];
      if(q[0]==="w") o+=ax==="x"?'<path d="M'+q[1]+" "+(c-t/2)+"H"+q[2]+"M"+q[1]+" "+c+"H"+q[2]+"M"+q[1]+" "+(c+t/2)+"H"+q[2]+'"/>':'<path d="M'+(c-t/2)+" "+q[1]+"V"+q[2]+"M"+c+" "+q[1]+"V"+q[2]+"M"+(c+t/2)+" "+q[1]+"V"+q[2]+'"/>';
      else { var L=q[2]-q[1],hinge=q[3]===-1?q[2]:q[1],free=q[3]===-1?q[1]:q[2];
        if(ax==="x") o+='<path d="M'+hinge+" "+c+"V"+(c-L).toFixed(3)+"A"+L.toFixed(3)+" "+L.toFixed(3)+" 0 0 "+(q[3]===-1?0:1)+" "+free+" "+c+'"/>';
        else o+='<path d="M'+c+" "+hinge+"H"+(c+L).toFixed(3)+"A"+L.toFixed(3)+" "+L.toFixed(3)+" 0 0 1 "+c+" "+free+'"/>'; }
    });
    w+=R(p,r[3]);
  });
  ITEMS.forEach(function(i){ f+='<g transform="translate('+i[1]+" "+i[2]+") rotate("+(-i[3]*180/PI).toFixed(1)+')">'+sym(i[0],i[4],i[5])+"</g>"; });
  return {walls:w,open:o,furn:f};
}

/* ---------- finding a way through the doors ---------- */
var C=.1,GX=120,GZ=90,grid=null;
function solid(){
  if(grid) return grid; grid=new Uint8Array(GX*GZ); var m=.24;
  function mark(x0,z0,x1,z1){ for(var i=Math.max(0,Math.floor((x0+6)/C));i<Math.min(GX,Math.ceil((x1+6)/C));i++) for(var j=Math.max(0,Math.floor((z0+4.5)/C));j<Math.min(GZ,Math.ceil((z1+4.5)/C));j++) grid[j*GX+i]=1; }
  mark(-6,-4.5,6,-4.5+m); mark(-6,4.5-m,6,4.5); mark(-6,-4.5,-6+m,4.5); mark(6-m,-4.5,6,4.5);
  RUNS.slice(4).forEach(function(r){ var p=r[2]; r[5].concat([["end",r[3],r[3]]]).forEach(function(q){ /* leave the door clear: jambs only eat a little of the opening */
      var A=p===r[2]?p:p-.18,B=q[0]==="end"?q[1]:q[1]+.18; if(r[0]==="x") mark(A,r[1]-m,B,r[1]+m); else mark(r[1]-m,A,r[1]+m,B); p=q[2]; }); });
  ITEMS.forEach(function(i){ if(/rug/.test(i[0])) return; var s=Math.abs(Math.sin(i[3])),c=Math.abs(Math.cos(i[3])),w=(i[4]*c+i[5]*s)/2+.16,d=(i[4]*s+i[5]*c)/2+.16; mark(i[1]-w,i[2]-d,i[1]+w,i[2]+d); });
  return grid;
}
function cell(x,z){ var i=Math.max(0,Math.min(GX-1,Math.floor((x+6)/C))),j=Math.max(0,Math.min(GZ-1,Math.floor((z+4.5)/C))); return j*GX+i; }
function pt(k){ return [(k%GX+.5)*C-6,(Math.floor(k/GX)+.5)*C-4.5]; }
function free(x,z){ return !solid()[cell(x,z)]; }
/* nearest open spot, kept in the same room */
function near(x,z){
  var s=solid(),rm=roomAt(x,z),best=-1,bd=1e9;
  for(var k=0;k<s.length;k++) if(!s[k]){ var p=pt(k),d=(p[0]-x)*(p[0]-x)+(p[1]-z)*(p[1]-z); if(d<bd&&(!rm||roomAt(p[0],p[1])===rm||d<.02)){ bd=d; best=k; } }
  return pt(best);
}
function clear(a,b){ var d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/.05); for(var i=0;i<=n;i++) if(!free(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n)) return false; return true; }
function route(from,to){
  var s=solid(),a=near(from[0],from[1]),b=near(to[0],to[1]),A=cell(a[0],a[1]),B=cell(b[0],b[1]),prev=new Int32Array(GX*GZ).fill(-1),dist=new Float32Array(GX*GZ).fill(1e9),q=[[]],N=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];
  dist[A]=0; var bk=[[A]],i=0;
  for(;i<bk.length;i++){ var L=bk[i]; if(!L) continue; for(var y=0;y<L.length;y++){ var k=L[y]; if(dist[k]<i/2-.5) continue; if(k===B){ i=1e9; break; }
    var cx=k%GX,cz=Math.floor(k/GX); for(var n=0;n<8;n++){ var X=cx+N[n][0],Z=cz+N[n][1]; if(X<0||Z<0||X>=GX||Z>=GZ) continue; var m=Z*GX+X; if(s[m]) continue; var nd=dist[k]+N[n][2]; if(nd<dist[m]-1e-4){ dist[m]=nd; prev[m]=k; var h=Math.floor(nd*2); (bk[h]=bk[h]||[]).push(m); } } } if(i===1e9) break; }
  if(prev[B]<0&&A!==B) return [b];
  var path=[b],c=B; while(c!==A&&prev[c]>=0){ c=prev[c]; path.push(pt(c)); } path.reverse();
  var out=[path[0]],u=0; while(u<path.length-1){ var v=path.length-1; while(v>u+1&&!clear(path[u],path[v])) v--; out.push(path[v]); u=v; }
  return out;
}
function roomAt(x,z){ for(var i=0;i<ROOMS.length;i++){ var r=ROOMS[i]; if(x>=r.x0&&x<r.x1&&z>=r.z0&&z<r.z1) return r; } return null; }

/* ---------- 3D ---------- */
function create(canvas,opt){
  opt=opt||{}; var T=g.THREE,film=!!opt.film; T.ColorManagement.legacyMode=false;
  var R=new T.WebGLRenderer({canvas:canvas,antialias:false,powerPreference:"high-performance",preserveDrawingBuffer:film});
  if(!R.capabilities.isWebGL2) throw new Error("webgl2");
  R.extensions.get("EXT_color_buffer_float")||R.extensions.get("EXT_color_buffer_half_float");
  R.outputEncoding=T.sRGBEncoding; R.toneMapping=T.NoToneMapping; R.shadowMap.enabled=true; R.shadowMap.type=T.PCFSoftShadowMap; R.shadowMap.autoUpdate=false;
  var scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.05,120),home=new T.Group(); scene.add(home);
  var lerp=function(a,b,t){return a+(b-a)*t;},cl=function(v){return v<0?0:v>1?1:v;},ss=function(v){v=cl(v);return v*v*(3-2*v);};

  var mats=[],CLAY=new T.Color(0xE9ECF6);
  function mat(c,ro,o){ var m=new T.MeshStandardMaterial(Object.assign({color:c,roughness:ro===undefined?.8:ro},o||{})); m.userData.real=new T.Color(c); mats.push(m); return m; }
  var M={wall:mat(0xF3EFE7,.95),cap:mat(0x2B3258,.8),oak:mat(0xB98350,.6),wal:mat(0x6E4426,.55),white:mat(0xF7F5F0,.6),cream:mat(0xE9E1D2,.95),terra:mat(0xCB5A2A,.9),blue:mat(0x2A43A8,.9),ink:mat(0x1E2130,.45),stone:mat(0xD8D2C6,.35),linen:mat(0xF4F0E8,.95),rug:mat(0xDDD3C2,1),green:mat(0x4B7A3A,.9),green2:mat(0x35602C,.9),pot:mat(0xE8E2D8,.8),brass:mat(0xB68B45,.35),tile:mat(0xC9D3D4,.35),book:mat(0x8494C9,.9),olive:mat(0x7C7F4F,.95)};
  var glass=new T.MeshStandardMaterial({color:0xBFD0F2,transparent:true,opacity:.16,roughness:.5,depthWrite:false});
  var shade=new T.MeshStandardMaterial({color:0xFFF2DC,emissive:0xFFB25E,emissiveIntensity:0,roughness:.9});

  /* merge helper: each item becomes one mesh per material */
  function Bag(){ this.b=new Map(); }
  Bag.prototype.add=function(geo,m,x,y,z,ry,rx){ var q=geo.index?geo.toNonIndexed():geo.clone(),X=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx||0,ry||0,0,"YXZ")); X.setPosition(x,y,z); q.applyMatrix4(X); if(!this.b.has(m)) this.b.set(m,[]); this.b.get(m).push(q); return this; };
  Bag.prototype.done=function(shadow){ var G=new T.Group(); this.b.forEach(function(L,m){ var n=0,o=0; L.forEach(function(q){ n+=q.attributes.position.count; }); var P=new Float32Array(n*3),N=new Float32Array(n*3); L.forEach(function(q){ P.set(q.attributes.position.array,o*3); N.set(q.attributes.normal.array,o*3); o+=q.attributes.position.count; }); var e=new T.BufferGeometry(); e.setAttribute("position",new T.BufferAttribute(P,3)); e.setAttribute("normal",new T.BufferAttribute(N,3)); var k=new T.Mesh(e,m); k.castShadow=shadow!==false&&m!==glass&&m!==shade; k.receiveShadow=m!==glass; G.add(k); }); return G; };
  function bx(w,h,d){ return new T.BoxGeometry(w,h,d); }
  function rb(w,h,d,r){ r=Math.min(r,w/2-.002,h/2-.002,d/2-.002); var a=w/2-r,b=h/2-r,s=new T.Shape(); s.moveTo(-a,-b); s.lineTo(a,-b); s.lineTo(a,b); s.lineTo(-a,b); s.closePath(); var q=new T.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:3,curveSegments:1}); q.translate(0,0,-(d/2-r)); return q; }
  function cy(r,h,s,r2){ return new T.CylinderGeometry(r2===undefined?r:r2,r,h,s||24); }
  function leg(B,m,w,d,h,r){ [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(q){ B.add(cy(r||.018,h,10),m,q[0]*(w/2-.05),h/2,q[1]*(d/2-.05)); }); }

  var build={
    rug:function(B,w,d){ B.add(rb(w,.03,d,.012),M.rug,0,.015,0); }, rugs:function(B,w,d){ B.add(rb(w,.025,d,.01),M.cream,0,.0125,0); },
    sofa:function(B,w,d){ B.add(rb(w,.24,d,.06),M.cream,0,.22,0); B.add(rb(w,.5,.24,.08),M.cream,0,.56,-d/2+.12); [-1,1].forEach(function(s){ B.add(rb(.2,.34,d,.07),M.cream,s*(w/2-.1),.45,0); B.add(rb(w/2-.22,.17,d-.26,.06),M.linen,s*(w/4-.1),.42,.11); B.add(rb(w/2-.26,.36,.16,.07),M.linen,s*(w/4-.1),.66,-d/2+.32,0,-.16); });
      B.add(rb(.44,.4,.14,.065),M.terra,-w/2+.44,.68,-.02,.35,-.25); B.add(rb(.4,.36,.13,.06),M.blue,w/2-.46,.66,0,-.3,-.25); leg(B,M.ink,w-.1,d-.1,.1); },
    arm:function(B,w,d){ B.add(rb(w-.2,.18,d-.16,.06),M.terra,0,.36,.03); B.add(rb(w-.2,.5,.15,.06),M.terra,0,.6,-d/2+.14,0,-.18); [-1,1].forEach(function(s){ B.add(rb(.06,.52,d-.06,.02),M.wal,s*(w/2-.06),.3,0); }); },
    coffee:function(B,w,d){ var s=w/2; [-1,1].forEach(function(k){ B.add(cy(s,.05,40),M.wal,0,.36,k*(d/2-s)); }); B.add(bx(w,.05,d-w),M.wal,0,.36,0); B.add(cy(.16,.33,28),M.wal,0,.165,.2); B.add(cy(.12,.33,28),M.wal,0,.165,-.25); B.add(cy(.06,.14,18,.04),M.pot,.05,.455,.12); B.add(bx(.26,.03,.2),M.blue,-.04,.4,-.24,.3); },
    media:function(B,w,d){ B.add(rb(w,.34,d,.012),M.wal,0,.3,0); leg(B,M.ink,w-.1,d,.14); for(var i=-1;i<2;i++) B.add(bx(.006,.3,.004),M.ink,i*w/4,.3,d/2+.002); B.add(cy(.07,.24,20,.045),M.pot,-w/2+.25,.59,0); B.add(bx(.3,.05,.22),M.cream,w/2-.35,.495,0); B.add(bx(.24,.04,.18),M.terra,w/2-.35,.54,0,.2); },
    lampf:function(B){ B.add(cy(.15,.025,28),M.ink,0,.0125,0); B.add(cy(.011,1.45,8),M.ink,0,.74,0); B.add(cy(.19,.27,32,.13),shade,0,1.55,0); },
    plant:function(B,w){ var s=w/.5; B.add(cy(.13*s,.34*s,24,.18*s),M.pot,0,.17*s,0); for(var i=0;i<16;i++){ var a=i*2.4,r=.1+.017*i,h=.55+((i*7)%10)*.055; var e=new T.IcosahedronGeometry(.13*s,1); e.scale(1,.42,.62); B.add(e,i%3?M.green:M.green2,Math.cos(a)*r*s,h*s+.1,Math.sin(a)*r*s,-a,.3); } B.add(cy(.02,.6*s,8),M.wal,0,.55*s,0); },
    table:function(B,w,d){ B.add(rb(w,.045,d,.018),M.wal,0,.74,0); [-1,1].forEach(function(s){ B.add(rb(.5,.7,.07,.02),M.wal,0,.36,s*(d/2-.35)); }); B.add(cy(.17,.07,28,.21),M.pot,0,.8,0); },
    chair:function(B,w,d){ B.add(rb(w,.06,d-.06,.025),M.blue,0,.45,.02); B.add(rb(w,.32,.045,.02),M.wal,0,.68,-d/2+.05,0,-.1); leg(B,M.wal,w,d-.04,.44,.016); [-1,1].forEach(function(s){ B.add(cy(.013,.36,8),M.wal,s*(w/2-.05),.6,-d/2+.07,0,-.1); }); },
    stool:function(B){ B.add(cy(.17,.05,28),M.terra,0,.66,0); B.add(cy(.17,.012,28),M.ink,0,.24,0); [0,1,2,3].forEach(function(i){ B.add(cy(.011,.64,8),M.ink,Math.cos(i*PI/2+.78)*.14,.32,Math.sin(i*PI/2+.78)*.14); }); },
    island:function(B,w,d){ B.add(bx(w-.2,.86,d-.12),M.blue,.06,.45,0); for(var i=0;i<20;i++) B.add(bx(.02,.84,.05),M.blue,-w/2+.15,.45,-d/2+.13+i*(d-.26)/19); B.add(rb(w+.04,.05,d+.04,.012),M.stone,0,.905,0); B.add(cy(.1,.09,26,.15),M.pot,.05,.975,-.5); for(i=0;i<4;i++) B.add(new T.IcosahedronGeometry(.045,1),i%2?M.terra:M.green,.05+Math.cos(i*1.6)*.05,1.03,-.5+Math.sin(i*1.6)*.05); },
    counter:function(B,w,d){ B.add(bx(w,.86,d-.03),M.white,0,.45,0); B.add(rb(w,.04,d,.01),M.stone,0,.9,0); B.add(bx(w,.58,.02),M.tile,0,1.2,-d/2+.012); B.add(bx(w,.72,.34),M.oak,0,1.86,-d/2+.17); for(var i=1;i<4;i++){ B.add(bx(.006,.8,.004),M.ink,-w/2+i*w/4,.45,d/2-.013); B.add(bx(.006,.7,.004),M.ink,-w/2+i*w/4,1.86,-d/2+.342); } for(i=0;i<4;i++) B.add(bx(.18,.012,.02),M.brass,-w/2+(i+.5)*w/4,.78,d/2-.005); B.add(bx(.56,.012,.46),M.ink,.57,.925,0); B.add(bx(.46,.008,.36),M.ink,-.75,.922,0); B.add(cy(.012,.3,10),M.brass,-.75,1.07,-.22); B.add(cy(.01,.18,10),M.brass,-.75,1.21,-.14,0,PI/2); },
    bed:function(B,w,d){ B.add(rb(w+.06,.22,d,.03),M.wal,0,.2,0); B.add(rb(w+.2,1.02,.09,.04),M.wal,0,.56,-d/2-.0); B.add(rb(w-.03,.24,d-.08,.08),M.linen,0,.42,.02); B.add(rb(w+.03,.12,d*.62,.05),M.linen,0,.53,d*.17); B.add(rb(w+.06,.1,d*.28,.045),w>1.7?M.terra:w>1.55?M.blue:M.olive,0,.58,d*.3); [-1,1].forEach(function(s){ B.add(rb(w/2-.16,.17,.46,.08),M.white,s*w/4,.62,-d/2+.36,0,-.22); }); },
    side:function(B,w,d){ B.add(rb(w,.4,d,.015),M.wal,0,.32,0); leg(B,M.ink,w,d,.12,.012); B.add(cy(.05,.16,18,.03),M.pot,0,.6,0); B.add(cy(.13,.18,28,.09),shade,0,.76,0); },
    wardrobe:function(B,w,d){ B.add(bx(w,2.25,d-.02),M.oak,0,1.125,0); var n=Math.round(w/.5); for(var i=1;i<n;i++) B.add(bx(.008,2.2,.006),M.ink,-w/2+i*w/n,1.13,d/2-.009); for(i=0;i<n;i++) B.add(bx(.012,.3,.02),M.brass,-w/2+(i+(i%2?.12:.88))*w/n,1.1,d/2); },
    desk:function(B,w,d){ B.add(rb(w,.04,d,.014),M.oak,0,.73,0); leg(B,M.ink,w,d,.71,.016); B.add(bx(.62,.36,.022),M.ink,.1,1.06,-d/2+.16); B.add(bx(.05,.14,.05),M.ink,.1,.82,-d/2+.15); B.add(bx(.42,.014,.14),M.white,.1,.757,.05); B.add(cy(.035,.1,14),M.terra,-w/2+.25,.8,-.08); },
    shelf:function(B,w,d){ B.add(bx(w,2.15,.02),M.wal,0,1.075,-d/2+.01); [-1,1].forEach(function(s){ B.add(bx(.025,2.15,d),M.wal,s*(w/2-.0125),1.075,0); }); for(var i=0;i<6;i++){ var y=.03+i*.42; B.add(bx(w,.025,d),M.wal,0,y,0); if(i<5){ var x=-w/2+.08+((i*37)%5)*.1,e=x+.9+((i*13)%4)*.2; for(var k=0;x<e&&x<w/2-.1;k++){ var t=.025+((k*7+i*3)%5)*.009,h=.2+((k*11+i*5)%6)*.022; B.add(bx(t,h,.2),[M.book,M.cream,M.terra,M.white,M.blue,M.olive][(k*5+i*2)%6],x,y+.013+h/2,-.03); x+=t+.003; } if(i%2) B.add(cy(.07,.2,18,.04),M.pot,w/2-.3,y+.11,0); } } },
    tub:function(B,w,d){ B.add(rb(w,.5,d,.09),M.white,0,.26,0); B.add(rb(w-.16,.03,d-.16,.012),M.tile,0,.505,0); B.add(cy(.014,.75,10),M.brass,w/2-.2,.75,-d/2+.06); },
    vanity:function(B,w,d){ B.add(bx(w,.42,d),M.oak,0,.58,0); B.add(rb(w,.04,d,.01),M.stone,0,.81,0); [-1,1].forEach(function(s){ B.add(cy(.13,.11,28,.18),M.white,s*w/4,.885,.03); B.add(cy(.012,.24,10),M.brass,s*w/4,.95,-.2); }); B.add(rb(w-.1,.8,.03,.012),M.tile,0,1.55,-d/2+.02); },
    wc:function(B,w,d){ B.add(rb(.38,.8,.17,.03),M.white,0,.42,-d/2+.1); B.add(cy(.13,.36,24,.17),M.white,0,.2,.06); B.add(cy(.185,.035,28),M.white,0,.4,.08); }
  };
  var items=ITEMS.map(function(i,n){ var B=new Bag(); build[i[0]](B,i[4],i[5]); var G=B.done(); G.position.set(i[1],.0,i[2]); G.rotation.y=i[3]; G.userData.n=n; home.add(G); return G; });
  /* fixed extras that are not on the plan */
  var ex=new Bag();
  for(var i=0;i<3;i++){ ex.add(cy(.006,.85,6),M.ink,-.62,2.28,2.45+i*.65); ex.add(cy(.15,.17,32,.06),shade,-.62,1.79,2.45+i*.65); }
  var hang=ex.done(); home.add(hang);
  var artG=new T.Group();
  [[-5.0,1.55,.868,1.3,.95,0,M.terra],[4.1,1.62,-4.482,1.6,.55,0,M.blue],[-2.572,1.5,-1.2,.8,1.0,-PI/2,M.terra],[-.432,1.5,-2.2,1.1,.8,PI/2,M.olive]].forEach(function(a,k){ if(k===1) return; var B=new Bag(); B.add(bx(a[3],a[4],.03),M.wal,0,0,0); B.add(bx(a[3]-.05,a[4]-.05,.034),M.linen,0,0,0); var c=cy(a[4]*.27,.036,40); c.rotateX(PI/2); B.add(c,a[6],-a[3]*.12,.04,.001); c=cy(a[4]*.19,.038,40); c.rotateX(PI/2); B.add(c,M.blue,a[3]*.14,-.09,.002); var G=B.done(false); G.position.set(a[0],a[1],a[2]); G.rotation.y=a[5]; artG.add(G); }); home.add(artG);

  /* walls */
  var pcs=[];
  function piece(ax,c,a,b,t,y0,y1,m,extra){ if(b-a<.002) return; var e=ax==="x"?bx(b-a,1,t):bx(t,1,b-a),k=new T.Mesh(e,m); k.position.set(ax==="x"?(a+b)/2:c,0,ax==="x"?c:(a+b)/2); k.castShadow=m!==glass; k.receiveShadow=m!==glass; k.userData={y0:y0,y1:y1,full:!!extra}; home.add(k); pcs.push(k); return k; }
  RUNS.forEach(function(r,ri){ var ax=r[0],c=r[1],t=r[4],p=r[2];
    r[5].forEach(function(q){ piece(ax,c,p,q[1],t,0,H,M.wall); p=q[2]; var a=q[1],b=q[2];
      if(q[0]==="w"){ piece(ax,c,a,b,t,0,q[3],M.wall); piece(ax,c,a,b,t,q[4],H,M.wall); piece(ax,c,a,b,.02,q[3],q[4],glass);
        var n=Math.max(1,Math.round((b-a)/1.15)); for(var i=0;i<=n;i++){ var x=a+.025+(b-a-.05)*i/n; piece(ax,c,x-.025,x+.025,.07,q[3],q[4],M.ink); } piece(ax,c,a,b,.07,q[3],q[3]+.05,M.ink); piece(ax,c,a,b,.07,q[4]-.05,q[4],M.ink); }
      else { piece(ax,c,a,b,t,2.1,H,M.wall); if(q[0]==="e"){ piece(ax,c,a,b,.06,0,2.1,M.wal); piece(ax,c+.05,a+.08,a+.1,.03,.7,1.5,M.brass); }
        else { var L=b-a-.04,h=q[3]===-1?b-.02:a+.02,op=1.42,D=new T.Mesh(bx(L,1,.04),M.oak); D.geometry.translate(L/2,0,0); if(ax==="x"){ D.position.set(h,0,c); D.rotation.y=q[3]===-1?PI-op:op; } else { D.position.set(c,0,h); D.rotation.y=-PI/2+op; } D.castShadow=D.receiveShadow=true; D.userData={y0:0,y1:2.08}; home.add(D); pcs.push(D); } } });
    piece(ax,c,p,r[3],t,0,H,M.wall); });
  var ceilM=mat(0xF7F5F0,.95); ceilM.shadowSide=T.DoubleSide; M.wall.shadowSide=T.DoubleSide; var ceil=new T.Mesh(bx(13.4,.12,10.4),ceilM); ceil.position.y=H+.06; ceil.castShadow=true; ceil.receiveShadow=true; home.add(ceil);

  /* floor: boards, tiles in the bathroom, and soft contact shade under walls and furniture */
  var FW=2048,FH=1536,fc=document.createElement("canvas"); fc.width=FW; fc.height=FH; var fx=fc.getContext("2d"),ftex=new T.CanvasTexture(fc); ftex.encoding=T.sRGBEncoding; ftex.anisotropy=8;
  var finish="oak",FIN={oak:["#C79A68","#B98A58","#D2A878","#C0905E"],walnut:["#7A5033","#6B442A","#865B3B","#73492D"],stone:["#CFCBC2","#C8C3B9","#D5D1C9","#CBC6BC"]};
  function rnd(n){ var s=Math.sin(n*127.1)*43758.5453; return s-Math.floor(s); }
  function paintFloor(){
    var P=FIN[finish],sx=FW/12,sz=FH/9,n=0,x,y; fx.setTransform(1,0,0,1,0,0); fx.shadowBlur=0;
    if(finish==="stone"){ for(x=0;x<12;x++) for(y=0;y<9;y++){ fx.fillStyle=P[Math.floor(rnd(n++)*4)]; fx.fillRect(x*sx,y*sz,sx,sz); fx.strokeStyle="rgba(90,86,76,.35)"; fx.lineWidth=2; fx.strokeRect(x*sx,y*sz,sx,sz); } for(var i=0;i<1600;i++){ fx.fillStyle="rgba(110,104,92,"+(.03+rnd(i)*.05)+")"; fx.beginPath(); fx.arc(rnd(i+.3)*FW,rnd(i+.7)*FH,1+rnd(i+.1)*5,0,7); fx.fill(); } }
    else for(y=0;y<FH;y+=sz*.16){ x=-rnd(y+3)*sx*1.8; while(x<FW){ var w=sx*(1.3+rnd(n+.5)*1.1); fx.fillStyle=P[Math.floor(rnd(n++)*4)]; fx.fillRect(x,y,w,sz*.16); fx.strokeStyle="rgba(50,25,8,.08)"; fx.lineWidth=1; for(var k=0;k<4;k++){ var yy=y+rnd(n+k*.21)*sz*.16; fx.beginPath(); fx.moveTo(x,yy); fx.bezierCurveTo(x+w*.3,yy+3,x+w*.6,yy-3,x+w,yy); fx.stroke(); } fx.fillStyle="rgba(40,20,6,.35)"; fx.fillRect(x,y,1.4,sz*.16); x+=w; } fx.fillStyle="rgba(40,20,6,.28)"; fx.fillRect(0,y,FW,1.4); }
    fx.fillStyle="#C6CFD0"; fx.fillRect(3.5*sx,0,2*sx,5.3*sz); fx.strokeStyle="rgba(70,85,90,.28)"; fx.lineWidth=1.5; for(x=0;x<=5;x++){ fx.beginPath(); fx.moveTo((3.5+x*.4)*sx,0); fx.lineTo((3.5+x*.4)*sx,5.3*sz); fx.stroke(); } for(y=0;y<5.3;y+=.4){ fx.beginPath(); fx.moveTo(3.5*sx,y*sz); fx.lineTo(5.5*sx,y*sz); fx.stroke(); }
    /* contact shade: draw off canvas, keep only the blur */
    fx.save(); fx.shadowColor="rgba(28,16,10,.42)"; fx.shadowOffsetX=9000; fx.fillStyle="#000";
    fx.shadowBlur=46; RUNS.forEach(function(r){ var p=r[2]; r[5].filter(function(q){return q[0]==="d";}).concat([[0,r[3],r[3]]]).forEach(function(q){ var X=r[0]==="x"?[p,r[1]-r[4]/2,q[1]-p,r[4]]:[r[1]-r[4]/2,p,r[4],q[1]-p]; fx.fillRect((X[0]+6)*sx-9000,(X[1]+4.5)*sz,X[2]*sx,X[3]*sz); p=q[2]; }); });
    fx.shadowBlur=34; ITEMS.forEach(function(i){ if(/rug/.test(i[0])) return; fx.save(); fx.translate((i[1]+6)*sx-9000,(i[2]+4.5)*sz); fx.rotate(-i[3]); fx.fillRect(-i[4]/2*sx*.96,-i[5]/2*sz*.96,i[4]*sx*.96,i[5]*sz*.96); fx.restore(); });
    fx.restore(); ftex.needsUpdate=true;
  }
  paintFloor();
  var floorM=new T.MeshStandardMaterial({map:ftex,roughness:.62}),floor=new T.Mesh(new T.PlaneGeometry(12,9),floorM); floor.rotation.x=-PI/2; floor.position.y=.002; floor.receiveShadow=true; home.add(floor);
  var slab=new T.Mesh(rb(13.1,.22,10.1,.02),M.white); slab.position.y=-.113; slab.receiveShadow=true; home.add(slab);

  /* the drawing itself, laid on the slab */
  var dc=document.createElement("canvas"); dc.width=2620; dc.height=2020; var dtex=new T.CanvasTexture(dc); dtex.encoding=T.sRGBEncoding; dtex.anisotropy=16;
  var paperM=new T.MeshBasicMaterial({map:dtex,transparent:true,toneMapped:false,depthWrite:false}),paper=new T.Mesh(new T.PlaneGeometry(13.1,10.1),paperM); paper.rotation.x=-PI/2; paper.position.y=.012; paper.renderOrder=3; home.add(paper);
  var drawn=new Promise(function(ok){ var p=planSVG(),im=new Image(); im.onload=function(){ dc.getContext("2d").drawImage(im,0,0); dtex.needsUpdate=true; dirty=true; ok(); }; im.onerror=ok;
    im.src="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="2620" height="2020" viewBox="-6.55 -5.05 13.1 10.1"><rect x="-6.55" y="-5.05" width="13.1" height="10.1" fill="#2139A6"/><g fill="#fff">'+p.walls+'</g><g fill="none" stroke="#fff" stroke-width=".024">'+p.open+'</g><g fill="none" stroke="#BFCBFB" stroke-width=".02">'+p.furn+"</g></svg>"); });

  /* ground: blueprint grid from above, garden when you are inside */
  var gc=document.createElement("canvas"); gc.width=gc.height=2048; var gx=gc.getContext("2d"); gx.fillStyle="#1D3296"; gx.fillRect(0,0,2048,2048);
  for(i=0;i<=80;i++){ gx.fillStyle=i%5?"rgba(255,255,255,.07)":"rgba(255,255,255,.16)"; gx.fillRect(i*25.6-.8,0,1.6,2048); gx.fillRect(0,i*25.6-.8,2048,1.6); }
  var gtex=new T.CanvasTexture(gc); gtex.encoding=T.sRGBEncoding; gtex.anisotropy=16;
  var BG=new T.Color(0x1D3296),gridM=new T.ShaderMaterial({uniforms:{t:{value:gtex},k:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D t;uniform float k;varying vec2 u;void main(){vec3 b=vec3(.0123,.0319,.3050);vec3 c=texture2D(t,u).rgb;float f=smoothstep(.5,.2,length(u-.5));gl_FragColor=vec4(mix(b,c,f)*k,1.);}"}),grid3=new T.Mesh(new T.PlaneGeometry(40,40),gridM); grid3.rotation.x=-PI/2; grid3.position.y=-.24; scene.add(grid3);
  var shM=new T.ShadowMaterial({opacity:.42,color:0x050B33}),shp=new T.Mesh(new T.PlaneGeometry(40,40),shM); shp.rotation.x=-PI/2; shp.position.y=-.236; shp.receiveShadow=true; scene.add(shp);
  var yard=new T.Group(); scene.add(yard); var lawn=mat(0x7F9A5C,1),pave=mat(0xD2CCC0,.9);
  (function(){ var k=new T.Mesh(new T.PlaneGeometry(120,120),lawn); k.rotation.x=-PI/2; k.position.y=-.2; k.receiveShadow=true; yard.add(k); k=new T.Mesh(bx(13.1,.12,3),pave); k.position.set(0,-.1,6.5); k.receiveShadow=true; yard.add(k);
    var B=new Bag(); [[-9,9.5,1.2],[-3.4,12.5,1.5],[2.2,10.8,1.05],[7.5,11.5,1.4],[-11,2,1.3],[-10.5,-3,1.1],[-6,-10,1.4],[1,-9.5,1.2],[6,-10.5,1.4],[11,-2,1.4],[12,4,1.2],[13,-7,1.3]].forEach(function(t,n){ B.add(cy(.1*t[2],1.6*t[2],10),M.wal,t[0],.7*t[2],t[1]); for(var j=0;j<7;j++){ var e=new T.IcosahedronGeometry((.62+rnd(n*9+j)*.4)*t[2],2); B.add(e,j%2?M.green:M.green2,t[0]+(rnd(n+j*3.1)-.5)*1.5*t[2],(2+rnd(n*2+j)*1.3)*t[2],t[1]+(rnd(n*5+j)-.5)*1.5*t[2]); } });
    for(var h=0;h<44;h++){ var e=new T.IcosahedronGeometry(.55+rnd(h)*.2,1); B.add(e,h%2?M.green2:M.green,-17+h*.8,.25,14.5+rnd(h+.4)*.4); B.add(e,h%3?M.green2:M.green,-17+h*.8,.25,-12.5); } for(h=0;h<34;h++){ var e2=new T.IcosahedronGeometry(.6+rnd(h+.2)*.2,1); B.add(e2,h%2?M.green2:M.green,-15,.25,-12+h*.8); B.add(e2,h%2?M.green2:M.green,15.5,.25,-12+h*.8); } yard.add(B.done()); })();

  /* light */
  var hemi=new T.HemisphereLight(0xffffff,0xcdbfae,.6),sun=new T.DirectionalLight(0xFFF1DC,1.3),sky=new T.DirectionalLight(0xE4ECFF,0); scene.add(hemi,sun,sky,sun.target,sky.target);
  [sun,sky].forEach(function(l,k){ l.castShadow=true; var s=k?1024:2048; l.shadow.mapSize.set(s,s); var c=l.shadow.camera; c.left=-12;c.right=12;c.top=12;c.bottom=-12;c.near=1;c.far=50; l.shadow.normalBias=.025; l.shadow.bias=-.0004; l.shadow.radius=k?4:2; });
  var lamps=[[-5.4,1.5,1.4,1],[-.62,1.7,3.1,1.25],[1.5,2.2,3.1,.6],[2.95,.95,-3.95,.6],[5.25,.95,-3.95,.6],[5.7,.95,4.05,.6],[-5.6,.95,-1.95,.6],[.75,1.3,-3.6,.7],[-1.5,2.2,-2,.7]].map(function(a){ var l=new T.PointLight(0xFFB067,0,5.2,1.7); l.position.set(a[0],a[1],a[2]); l.userData.k=a[3]; scene.add(l); return l; });

  /* targets and the final pass */
  var o={minFilter:T.LinearFilter,magFilter:T.LinearFilter,type:T.HalfFloatType,stencilBuffer:true,samples:film?0:4},rtA=new T.WebGLRenderTarget(4,4,o),rtS=new T.WebGLRenderTarget(4,4,Object.assign({},o,{samples:0})),rtC=new T.WebGLRenderTarget(4,4,{type:film?T.FloatType:T.HalfFloatType,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
  var qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),qv="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";
  var addM=new T.ShaderMaterial({uniforms:{t:{value:rtS.texture},a:{value:1}},vertexShader:qv,fragmentShader:"uniform sampler2D t;uniform float a;varying vec2 u;void main(){gl_FragColor=vec4(min(texture2D(t,u).rgb,vec3(6.)),a);}",transparent:true,depthTest:false,depthWrite:false});
  var outM=new T.ShaderMaterial({uniforms:{a:{value:rtA.texture},c:{value:rtC.texture},w:{value:0},e:{value:1}},vertexShader:qv,fragmentShader:"uniform sampler2D a,c;uniform float w,e;varying vec2 u;vec3 tm(vec3 x){x=max(x,0.)*e;vec3 s=x*(1.+x/7.)/(1.+x*.42);return mix(x,s,smoothstep(.35,1.1,max(x.r,max(x.g,x.b))));}void main(){vec3 k=mix(texture2D(a,u).rgb,texture2D(c,u).rgb,w);k=clamp(tm(k),0.,1.);k=mix(k*12.92,1.055*pow(max(k,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,k));float d=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(k+(d-.5)/255.,1.);}",depthTest:false,depthWrite:false});
  var quad=new T.Mesh(new T.PlaneGeometry(2,2),addM); quad.frustumCulled=false; qs.add(quad);

  var S={rise:1,cut:1.25,colour:1,furn:1,dusk:0,inside:false,paper:0},W=0,HH=0,dirty=true,shad=true;
  var sunP=new T.Vector3();
  function apply(){
    var c=S.colour,d=S.dusk,cut=S.inside?H:S.cut;
    pcs.forEach(function(k,n){ var u=k.userData,rs=film?ss(S.rise*1.7-((k.position.x+6)/12)*.7):S.rise,top=Math.min(u.y1,cut)*rs,h=Math.min(top,u.y1)-u.y0; k.visible=h>.004&&(S.inside||k.material!==glass||rs>.5); if(k.visible){ k.scale.y=h; k.position.y=u.y0+h/2; } });
    items.forEach(function(G,n){ var a=film?ss(S.furn*2.2-(n/items.length)*1.2):S.furn; G.visible=a>.01; G.scale.setScalar(.6+.4*a); G.position.y=(1-a)*1.6; });
    var low=S.inside||S.cut>2.2; hang.visible=artG.visible=S.furn>.99&&S.inside; ceil.visible=S.inside; yard.visible=S.inside; grid3.visible=shp.visible=!S.inside;
    mats.forEach(function(m){ m.color.copy(CLAY).lerp(m.userData.real,c); }); floorM.color.setRGB(1,1,1); floorM.opacity=c; floorM.transparent=c<1; floor.visible=c>.01; 
    paper.visible=S.paper>.01; paperM.opacity=S.paper;
    hemi.intensity=lerp(1,.34,d); hemi.color.set(0xffffff).lerp(new T.Color(0x7F93E6),d); hemi.groundColor.set(0xd8cbbb).lerp(new T.Color(0x3A3F6E),d);
    sun.color.set(0xFFEFD8).lerp(new T.Color(0xFF9A66),d); sunP.set(lerp(-7,-12,d),lerp(11,5,d),lerp(12,9,d)); if(!S.inside) sunP.set(lerp(9,13,d),lerp(13,6,d),lerp(8,-3,d));
    lamps.forEach(function(l){ l.intensity=d*2.1*l.userData.k*(S.furn>.9?1:0); }); shade.emissiveIntensity=d*1.6; gridM.uniforms.k.value=lerp(1,.42,d); shM.opacity=lerp(.42,.55,d);
    scene.background=S.inside?new T.Color(0xBFD6F5).lerp(new T.Color(0x18245E),d):BG.clone().multiplyScalar(lerp(1,.42,d)); glass.opacity=S.inside?.08:.22;
    cam.near=S.inside?.06:4; cam.updateProjectionMatrix(); shad=true; dirty=true;
  }
  function light(n,N){ // n<0: single pass; else sample n of N
    var d=S.dusk,hb=lerp(S.inside?.98:.8,.4,d),sb=lerp(S.inside?1.6:1.02,.34,d);
    if(n<0){ hemi.intensity=hb; sun.intensity=sb; sky.intensity=0; sun.position.copy(sunP); }
    else { var h1=(n+.5)/N,h2=(n*.618034)%1,r=Math.sqrt(h1),a=h2*2*PI; sun.position.set(sunP.x+r*Math.cos(a)*1.1,sunP.y+r*Math.sin(a)*.8,sunP.z-r*Math.cos(a)*.9);
      var y=S.inside?.12+.75*h1:.15+.85*h1,q=Math.sqrt(Math.max(0,1-y*y)),b=((n*.7548777)%1)*2*PI; sky.position.set(q*Math.cos(b)*20,y*20,q*Math.sin(b)*20);
      hemi.intensity=hb*(S.inside?.8:.42); sun.intensity=sb; sky.intensity=lerp(S.inside?1.5:.92,.36,d); }
  }
  function size(w,h,pr){ W=Math.round(w*pr); HH=Math.round(h*pr); R.setPixelRatio(1); R.setSize(W,HH,false); [rtA,rtS,rtC].forEach(function(t){ t.setSize(W,HH); }); cam.aspect=w/h; cam.updateProjectionMatrix(); dirty=true; }
  function out(w){ quad.material=outM; outM.uniforms.w.value=w; R.setRenderTarget(null); R.render(qs,qc); }
  function fast(){ light(-1); cam.clearViewOffset(); if(shad){ R.shadowMap.needsUpdate=true; shad=false; } R.setRenderTarget(rtA); R.render(scene,cam); out(0); count=0; }
  var count=0,MAX=opt.samples||56;
  function refine(k){ if(count>=MAX) return false; light(count,MAX); R.shadowMap.needsUpdate=true; shad=true; cam.setViewOffset(W,HH,((count*.7548777)%1)-.5,((count*.5698403)%1)-.5,W,HH); R.setRenderTarget(rtS); R.render(scene,cam); addM.uniforms.a.value=1/(count+1); quad.material=addM; var ac=R.autoClear; R.autoClear=false; R.setRenderTarget(rtC); R.render(qs,qc); R.autoClear=ac; count++; out(k===undefined?ss(count/(MAX*.7)):k); return true; }
  apply();
  return {S:S,cam:cam,apply:apply,size:size,fast:fast,refine:refine,resetSamples:function(){count=0;},drawn:drawn,get count(){return count;},setFinish:function(f){ finish=f; paintFloor(); dirty=true; },setAccent:function(h){ M.terra.userData.real.set(h); apply(); },renderer:R,exposure:function(v){ outM.uniforms.e.value=v; },dispose:function(){ R.dispose(); }};
}
g.BSHome={ROOMS:ROOMS,RUNS:RUNS,ITEMS:ITEMS,planSVG:planSVG,route:route,near:near,roomAt:roomAt,free:free,create:create};
})(typeof window!=="undefined"?window:globalThis);
