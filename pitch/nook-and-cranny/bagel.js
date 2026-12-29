// A bagel drawn like a linocut print, but in real 3D. Used in the opening and beside the bagel card.
import * as T from './js/three.module.min.js';
export { T };
const INK = '#7A1E1B', BUTTER = '#FBF6DE';
const vs = `varying vec3 vN,vV;varying vec2 vU;
void main(){vU=uv;vec4 p=vec4(position,1.);vec3 n=normal;
#ifdef USE_INSTANCING
p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
#endif
vec4 m=modelViewMatrix*p;vN=normalize(normalMatrix*n);vV=normalize(-m.xyz);gl_Position=projectionMatrix*m;}`;
const fs = `precision highp float;varying vec3 vN,vV;varying vec2 vU;uniform vec3 mid,hi,ink;uniform float freq,cut;uniform vec3 L;
float h(float x){return fract(sin(x*91.7)*4375.5);}
float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
void main(){vec3 n=normalize(vN);float d=dot(n,normalize(L))*.5+.5;float rim=1.-max(dot(n,normalize(vV)),0.);
 float wob=nz(vU.y*9.)*.5+nz(vU.y*23.+7.)*.22;float x=(vU.x*freq+wob*.55);float id=floor(x);
 float dark=clamp((cut-d)*2.1+rim*rim*.55+(h(id)-.5)*.22+(nz(vU.y*14.+id*3.1)-.5)*.34,0.,1.);
 float s=abs(fract(x)-.5)*2.;float aa=fwidth(x)*2.2;float ln=smoothstep(1.-dark-aa,1.-dark+aa,s);
 ln*=smoothstep(.02,.1,dark);ln=mix(ln,dark*.8,smoothstep(.55,1.3,aa));
 float lit=smoothstep(.70,.73,d+(nz(vU.x*70.)-.5)*.10+(nz(vU.y*30.)-.5)*.06);
 vec3 c=mix(mid,hi,lit);c=mix(c,ink,ln);c=mix(c,ink,smoothstep(.80,.86,rim));gl_FragColor=vec4(c,1.);}`;
const light = new T.Vector3(-.55, .8, .75);
export const print = (mid, hi = BUTTER, o = {}) => new T.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, side: o.side || T.FrontSide, uniforms: { mid: { value: new T.Color(mid) }, hi: { value: new T.Color(hi) }, ink: { value: new T.Color(o.ink || INK) }, freq: { value: o.freq ?? 84 }, cut: { value: o.cut ?? .56 }, L: { value: light } } });
T.ColorManagement.enabled = false;

function ring(R, r, map, seg = [72, 220]) { // a torus whose points can be pushed around
  const g = new T.TorusGeometry(R, r, seg[0], seg[1]), p = g.attributes.position, v = new T.Vector3;
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const a = Math.atan2(v.y, v.x); map(v, a); p.setXYZ(i, v.x, v.y, v.z) }
  g.computeVertexNormals(); return g;
}
const lump = (v, a) => { const k = 1 + .022 * Math.sin(a * 3 + 1) + .014 * Math.sin(a * 7) + .008 * Math.sin(a * 13 + v.z * 6); v.x *= k; v.y *= k };
export const CRUST = ['#D98F45', '#F3C883'];
export function half(top, gap = .1) { const s = top ? 1 : -1; return new T.Mesh(ring(1, .52, (v, a) => { const z = v.z * s; v.z = s * (gap + Math.max(z, -.02) * (top ? 1.02 : .86) + (z > 0 ? .02 * Math.sin(a * 5) : 0)); lump(v, a) }), print(...CRUST)) }
export function spread(color, z = 0, thick = .19) { return new T.Mesh(ring(1, .53, (v, a) => { const k = Math.hypot(v.x, v.y) - 1, w = 1 + .07 * Math.sin(a * 9 + 1) + .05 * Math.sin(a * 5) + .03 * Math.sin(a * 17); const q = (1 + k * w) / (1 + k); v.x *= q; v.y *= q; v.z = z + v.z / .53 * thick }), print(color, '#' + new T.Color(color).lerp(new T.Color('#FFFDF2'), .16).getHexString(), { freq: 60, cut: .42 })) }
export function seeds(geo, n, color, side = 1) {
  const s = new T.SphereGeometry(1, 10, 8), m = new T.InstancedMesh(s, print(color, color === '#2B1A16' ? '#6d4a3d' : '#FFFDF2', { freq: 6, cut: .4, ink: color === '#2B1A16' ? '#1a0d0a' : INK }), n), p = geo.attributes.position, N = geo.attributes.normal, o = new T.Object3D, v = new T.Vector3, q = new T.Vector3; let c = 0, sd = 11; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  for (let t = 0; c < n && t < n * 40; t++) { const i = R() * p.count | 0; q.fromBufferAttribute(N, i); if (q.z * side < .25 + R() * .4) continue; v.fromBufferAttribute(p, i); o.position.copy(v).addScaledVector(q, .012); o.lookAt(v.clone().add(q)); o.rotateZ(R() * 6.3); o.scale.set(.028, .05, .018).multiplyScalar(.85 + R() * .4); o.updateMatrix(); m.setMatrixAt(c++, o.matrix) }
  m.count = c; return m;
}
export function whole() { const g = new T.Group, a = half(true, .15), b = half(false, .15); g.add(a, b, spread('#F7EBC6', 0, .2), seeds(a.geometry, 420, '#FBF1D0'), seeds(a.geometry, 260, '#2B1A16')); return g }
export function stage(canvas, fov = 32) {
  const r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' }); r.outputColorSpace = T.LinearSRGBColorSpace; r.setClearColor(0, 0);
  const scene = new T.Scene, cam = new T.PerspectiveCamera(fov, 1, .01, 60); cam.position.z = 7;
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); return [w, h] };
  size(); return { r, scene, cam, size };
}
