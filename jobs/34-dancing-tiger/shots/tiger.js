// Furry tiger cub: one smooth body mesh (signed-distance shapes -> surface nets), skinned to bones, with shell fur.
import * as THREE from 'three';
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- bones (rest pose joints; +x = the viewer's right) ----------
export const J = {
  hips: [null, [0, .64, 0]], chest: ['hips', [0, .86, 0]], head: ['chest', [0, 1.17, 0]],
  earL: ['head', [-.29, 1.76, 0]], earR: ['head', [.29, 1.76, 0]],
};
for (const [s, k] of [['L', -1], ['R', 1]]) {
  J['armU' + s] = ['chest', [k * .19, 1.05, 0]]; J['armF' + s] = ['armU' + s, [k * .42, .89, 0]]; J['hand' + s] = ['armF' + s, [k * .64, .73, 0]];
  J['legU' + s] = ['hips', [k * .155, .58, 0]]; J['legF' + s] = ['legU' + s, [k * .175, .335, .02]]; J['foot' + s] = ['legF' + s, [k * .185, .10, 0]];
}
const TP = [[0, .60, -.20], [0, .53, -.38], [0, .56, -.55], [0, .69, -.66], [0, .86, -.70], [0, 1.03, -.66]];
for (let i = 0; i < 5; i++) J['tail' + i] = [i ? 'tail' + (i - 1) : 'hips', TP[i]];
export const NAMES = Object.keys(J);

// ---------- shape ----------
const ell = (c, r) => (x, y, z) => { const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], d = (z - c[2]) / r[2], k0 = Math.hypot(a, b, d), k1 = Math.hypot(a / r[0], b / r[1], d / r[2]); return k1 < 1e-6 ? -Math.min(...r) : k0 * (k0 - 1) / k1; };
const cap = (a, b, ra, rb) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], bb = bx * bx + by * by + bz * bz; return (x, y, z) => { const h = Math.min(1, Math.max(0, ((x - a[0]) * bx + (y - a[1]) * by + (z - a[2]) * bz) / bb)); return Math.hypot(x - a[0] - bx * h, y - a[1] - by * h, z - a[2] - bz * h) - ra - (rb - ra) * h; }; };
const PR = [ // [bone, blend, sdf]
  ['hips', .05, ell([0, .68, 0], [.265, .235, .225])], ['hips', .08, ell([0, .79, .06], [.225, .22, .2])], ['chest', .1, ell([0, .95, 0], [.225, .225, .19])],
  ['head', .03, ell([0, 1.50, .03], [.42, .375, .36])],
];
for (const [s, k] of [['L', -1], ['R', 1]]) {
  const p = n => J[n + s][1];
  PR.push(['head', .09, ell([k * .2, 1.40, .14], [.2, .17, .2])], ['head', .035, ell([k * .07, 1.392, .345], [.1, .078, .09])]);
  PR.push(['ear' + s, .035, (() => { const o = ell([k * .3, 1.80, -.01], [.135, .14, .06]), i = ell([k * .3, 1.805, .06], [.088, .095, .05]); return (x, y, z) => { const a = o(x, y, z), b = -i(x, y, z), h = Math.max(.02 - Math.abs(a - b), 0) / .02; return Math.max(a, b) + h * h * .02 * .25; }; })()]);
  PR.push(['armU' + s, .07, cap(p('armU'), p('armF'), .092, .08)], ['armF' + s, .03, cap(p('armF'), p('hand'), .08, .078)], ['hand' + s, .03, ell([k * .685, .695, .005], [.105, .098, .092])]);
  PR.push(['legU' + s, .06, cap(p('legU'), p('legF'), .125, .105)], ['legF' + s, .03, cap(p('legF'), p('foot'), .105, .092)], ['foot' + s, .04, ell([k * .19, .075, .06], [.112, .078, .155])]);
}
PR.push(['head', .05, ell([0, 1.325, .28], [.11, .07, .1])]);
for (let i = 0; i < 5; i++) PR.push(['tail' + i, .03, cap(TP[i], TP[i + 1], .052 + i * .002, .054 + i * .002)]);
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
export const sdf = (x, y, z) => { let d = 9; for (const p of PR) d = smin(d, p[2](x, y, z), p[1]); return d; };
export function faceZ(x, y) { let z = .9; for (let i = 0; i < 60; i++) { const d = sdf(x, y, z); if (d < 5e-4) break; z -= d * .8; if (z < -.5) break; } return z; }

function surfaceNets(h = .021) {
  const o = [-.86, -.03, -.84], n = [Math.ceil(1.72 / h), Math.ceil(2.03 / h), Math.ceil(1.42 / h)], [nx, ny, nz] = n;
  const F = new Float32Array((nx + 1) * (ny + 1) * (nz + 1)), id = (i, j, k) => i + (nx + 1) * (j + (ny + 1) * k);
  for (let k = 0; k <= nz; k++) for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) F[id(i, j, k)] = sdf(o[0] + i * h, o[1] + j * h, o[2] + k * h);
  const vid = new Int32Array(F.length).fill(-1), P = [], I = [];
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    let m = 0, c = 0, sx = 0, sy = 0, sz = 0; const f = [];
    for (let q = 0; q < 8; q++) { const v = F[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; f.push(v); if (v < 0) m |= 1 << q; }
    if (!m || m === 255) continue;
    for (let a = 0; a < 8; a++) for (const b of [a | 1, a | 2, a | 4]) if (b !== a && (f[a] < 0) !== (f[b] < 0)) { const t = f[a] / (f[a] - f[b]); sx += (a & 1) + t * ((b & 1) - (a & 1)); sy += (a >> 1 & 1) + t * ((b >> 1 & 1) - (a >> 1 & 1)); sz += (a >> 2) + t * ((b >> 2) - (a >> 2)); c++; }
    vid[id(i, j, k)] = P.length / 3; P.push(o[0] + (i + sx / c) * h, o[1] + (j + sy / c) * h, o[2] + (k + sz / c) * h);
  }
  const quad = (a, b, c, d, flip) => { if (Math.min(a, b, c, d) < 0) return; flip ? I.push(a, c, b, a, d, c) : I.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz; k++) for (let j = 1; j < ny; j++) for (let i = 1; i < nx; i++) {
    const s = F[id(i, j, k)] < 0;
    if (s !== F[id(i + 1, j, k)] < 0) quad(vid[id(i, j - 1, k - 1)], vid[id(i, j, k - 1)], vid[id(i, j, k)], vid[id(i, j - 1, k)], !s);
    if (s !== F[id(i, j + 1, k)] < 0) quad(vid[id(i - 1, j, k - 1)], vid[id(i - 1, j, k)], vid[id(i, j, k)], vid[id(i, j, k - 1)], !s);
    if (s !== F[id(i, j, k + 1)] < 0) quad(vid[id(i - 1, j - 1, k)], vid[id(i, j - 1, k)], vid[id(i, j, k)], vid[id(i - 1, j, k)], !s);
  }
  return { P, I };
}
export const EYE = [.168, 1.545];

function buildGeometry() {
  const { P, I } = surfaceNets(); const n = P.length / 3, N = [], si = [], sw = [], fl = [];
  const bi = Object.fromEntries(NAMES.map((k, i) => [k, i]));
  for (let v = 0; v < n; v++) {
    let x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2], g;
    for (let r = 0; r < 2; r++) { const e = .004, d = sdf(x, y, z); g = V(sdf(x + e, y, z) - sdf(x - e, y, z), sdf(x, y + e, z) - sdf(x, y - e, z), sdf(x, y, z + e) - sdf(x, y, z - e)).normalize(); x -= g.x * d; y -= g.y * d; z -= g.z * d; }
    P[v * 3] = x; P[v * 3 + 1] = y; P[v * 3 + 2] = z; N.push(g.x, g.y, g.z);
    const best = {}; for (const [b, , f] of PR) { const d = f(x, y, z); if (!(b in best) || d < best[b]) best[b] = d; }
    const top = Object.entries(best).sort((a, b) => a[1] - b[1]).slice(0, 4), w = top.map(q => Math.exp(-(q[1] - top[0][1]) / .035)), s = w.reduce((a, b) => a + b);
    top.forEach((q, i) => { si.push(bi[q[0]]); sw.push(w[i] / s); });
    // fur length: short on the face, none under the eyes, longer on cheeks and tail tip
    let L = 1; if (y > 1.15) L = z > .12 ? .5 : .95; if (y > 1.25 && y < 1.5 && Math.abs(x) > .27) L = 1.45;
    if (z > .1 && y > 1.3) { const e = Math.hypot(Math.abs(x) - EYE[0], (y - EYE[1]) * .9); L *= THREE.MathUtils.smoothstep(e, .075, .14); L *= THREE.MathUtils.smoothstep(Math.hypot(x, y - 1.36), .06, .2) * .7 + .3; }
    if (y > 1.7 && Math.abs(x) > .2 && z > .02) L *= .5; if (y < .2) L *= .6; if (Math.hypot(Math.abs(x) - .685, y - .695) < .12) L *= .65; if (z < -.6 && y > .85) L = 1.35;
    fl.push(L);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setAttribute('furL', new THREE.Float32BufferAttribute(fl, 1)); g.setIndex(I);
  return g;
}

const COAT = /* glsl */`
float band(float v, float w){ return smoothstep(w, w-.16, abs(fract(v)-.5)*2.); }
vec3 coat(vec3 p){
  float ax=abs(p.x);
  vec3 org=vec3(1.,.235,.018), deep=vec3(.78,.13,.008), cream=vec3(1.,.80,.55), dark=vec3(.035,.014,.012);
  float wob=sin(p.x*17.+p.y*9.)*.05+sin(p.z*21.-p.y*13.)*.05;
  vec3 c=mix(org,deep,smoothstep(.1,-.35,p.z)); float s=0.;
  bool arm=ax>.27&&p.y<1.2&&p.y>.55&&p.z>-.2, head=p.y>1.17&&p.z>-.5&&!(p.z<-.4), tail=p.z<-.27&&p.y<1.15;
  if(tail){ s=band(p.y*4.2-p.z*4.2,.42); if(p.y>.95) s=1.; }
  else if(arm){ float a=dot(vec2(ax-.19,p.y-1.05),vec2(.82,-.572)); c=mix(c,cream,smoothstep(.50,.56,a+wob*.4)); s=band(a*8.2+wob*2.+.12,.36*smoothstep(.13,-.06,p.z)+.08)*step(a,.49); }
  else if(head){
    float cr=smoothstep(.028,-.02,length(vec2(ax-.07,(p.y-1.385)*1.05)/vec2(1.15,1.))-.115)*step(.12,p.z);
    cr=max(cr,smoothstep(.05,-.03,length(vec2(p.x*.62,p.y-1.27))-.13)*step(.0,p.z));
    cr=max(cr,smoothstep(.05,-.03,length(vec2(ax-.29,p.y-1.33)*vec2(1.,1.1))-.085)*step(.0,p.z));
    cr=max(cr,smoothstep(.02,-.015,length(vec2(ax-.155,(p.y-1.70)*1.5))-.062)*step(.0,p.z));
    c=mix(c,cream,cr);
    if(p.y>1.71&&ax>.19){ float e=length(vec2(ax-.3,p.y-1.805)); if(p.z>.0) c=mix(c,vec3(1.,.5,.42),smoothstep(.10,.075,e)); if(p.z<-.01||e>.118) s=smoothstep(1.80,1.83,p.y); }
    else {
      float t=smoothstep(1.62,1.74,p.y), f=step(-.02,p.z);
      s=max(s,f*smoothstep(.026,.014,ax*(1.35-.5*t))*smoothstep(1.655,1.69,p.y));
      s=max(s,f*smoothstep(.022,.010,abs(ax-.075-(p.y-1.70)*.22))*smoothstep(1.735,1.765,p.y));
      s=max(s,f*smoothstep(.015,.007,abs(p.y-1.775+ax*.5))*step(ax,.055));
      float k=smoothstep(.27,.37,ax); 
      s=max(s,k*band((p.y-.12*ax)*9.+.12,.42*k)*step(p.y,1.63)*step(1.25,p.y));
      if(p.z<-.02) s=max(s,band(p.y*7.+cos(p.x*9.)*.35+wob,.42));
    }
  } else {
    float legs=step(p.y,.5), a=abs(atan(p.x,p.z));
    float bel=smoothstep(.05,-.03,length(vec2(p.x/.165,(p.y-.80)/.255))-1.)*step(0.,p.z); c=mix(c,cream,bel*(1.-legs));
    if(legs>.5){ c=mix(c,cream,smoothstep(.15,.10,p.y+wob*.4)); s=band(p.y*8.+wob*2.,.42*smoothstep(-.06,.10,ax-.17+(-p.z)*.6)+.05)*step(.17,p.y); }
    else s=band(p.y*6.6+cos(a*1.3)*.5+wob,.46*smoothstep(.75,1.7,a));
  }
  return mix(c,dark,clamp(s,0.,1.));
}
float h31(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
vec3 h33(vec3 p){ return vec3(h31(p),h31(p+17.3),h31(p+41.7)); }`;

export const furU = { uMouth: { value: new THREE.Vector3(.085, .06, 0) }, uVel: { value: V(0, 0, 0) }, uRimA: { value: new THREE.Color('#37d6ff') }, uRimB: { value: new THREE.Color('#ff4fa0') } };

export function makeTiger({ shells = 22, len = .052 } = {}) {
  const bones = {}, root = new THREE.Group();
  for (const n of NAMES) { const b = new THREE.Bone(); b.name = n; bones[n] = b; const [p, x] = J[n]; const w = V(...x); if (p) { b.position.copy(w).sub(V(...J[p][1])); bones[p].add(b); } else { b.position.copy(w); root.add(b); } }
  root.updateMatrixWorld(true);
  const skel = new THREE.Skeleton(NAMES.map(n => bones[n])); const geo = buildGeometry();
  const ig = new THREE.InstancedBufferGeometry(); for (const k in geo.attributes) ig.setAttribute(k, geo.attributes[k]); ig.setIndex(geo.index); ig.instanceCount = shells + 1;
  const mat = new THREE.MeshLambertMaterial({ color: '#fff', side: THREE.DoubleSide });
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, furU);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute float furL; uniform vec3 uVel; varying vec3 vR; varying float vH; varying float vL; varying vec3 vNw;`)
      .replace('#include <skinning_vertex>', `#include <skinning_vertex>
        vR=position; vL=furL; vH=float(${shells}-gl_InstanceID)/float(${shells}); vec3 fn=normalize(objectNormal); vNw=fn;
        vec3 bend=vec3(0.,-.55,0.)-uVel; bend-=fn*dot(bend,fn)*.6; transformed+=(fn*vH+bend*vH*vH*.6)*furL*${len.toFixed(3)};`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vR; varying float vH; varying float vL; varying vec3 vNw; uniform vec3 uMouth,uRimA,uRimB;\n${COAT}`)
      .replace('#include <color_fragment>', `
        if(!gl_FrontFacing&&vH>.001) discard;
        if(vR.z>.2&&vR.y>1.2){ float mx=vR.x/uMouth.x; if(abs(mx)<1.){ float top=1.335+.028*mx*mx+uMouth.z*mx, bot=top-.007-uMouth.y*(1.-mx*mx*mx*mx); if(vR.y<top&&vR.y>bot) discard; } }
        float strand=1.;
        if(vH>.001){ if(vL<.06) discard;
          float hq=step(1.2,vR.y)*step(.05,vR.z); vec3 q=vR*mix(98.,128.,hq), i=floor(q), f=fract(q)-.5; vec3 r=h33(i); vec3 o=f-(r-.5)*.5; float hl=.45+.55*r.x; float t=vH/hl; if(t>1.||dot(o,o)>.30*(1.-t*.82)*(1.-t*.3)) discard; strand=mix(.80+.38*r.y,.93+.12*r.y,hq); }
        vec3 cc=coat(vR+ (h33(floor(vR*70.))-.5)*.012); 
        float ln=smoothstep(.0085,.004,abs(vR.x))*step(1.337,vR.y)*step(vR.y,1.41)*step(.3,vR.z); cc=mix(cc,vec3(.05,.02,.02),ln);
        vec2 wd=vec2(abs(vR.x)-.085,vR.y-1.395); float dots=min(length(wd),min(length(wd-vec2(.035,.012)),length(wd-vec2(.022,-.026)))); cc=mix(cc,vec3(.12,.05,.03),smoothstep(.0085,.005,dots)*step(.3,vR.z));
        diffuseColor.rgb*=cc*strand*mix(vec3(.62,.40,.30),vec3(1.14),smoothstep(0.,.8,vL<.06?1.:mix(vH,.35+vH*.65,step(1.2,vR.y)*step(.05,vR.z))));
        diffuseColor.rgb*=mix(.62,1.,smoothstep(1.06,.92,vR.y)+step(1.2,vR.y));`)
      .replace('#include <opaque_fragment>', `vec3 vd=normalize(vViewPosition); float fr=pow(1.-clamp(abs(dot(normalize(vNormal),vd)),0.,1.),2.4);
        vec3 rim=mix(uRimB,uRimA,smoothstep(-.35,.35,vNw.x)); outgoingLight+=(rim*.55+diffuseColor.rgb*.7)*fr*(.25+.75*vH)*(.55+.45*vNw.y); if(!gl_FrontFacing) outgoingLight=vec3(.045,.004,.009);\n#include <opaque_fragment>`);
  };
  const mesh = new THREE.SkinnedMesh(ig, mat); mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.bind(skel, new THREE.Matrix4()); root.add(mesh);
  const sh = new THREE.SkinnedMesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); sh.castShadow = true; sh.frustumCulled = false; sh.bind(skel, new THREE.Matrix4()); root.add(sh);
  // ---------- face ----------
  const at = (o, bone, p) => { o.position.copy(V(...p)).sub(V(...J[bone][1])); bones[bone].add(o); return o; };
  const std = o => new THREE.MeshStandardMaterial(o); const sph = (r, m, w = 32) => new THREE.Mesh(new THREE.SphereGeometry(r, w, w * .75 | 0), m);
  const eyes = [], lids = [], brows = [];
  for (const k of [-1, 1]) {
    const z = faceZ(k * EYE[0], EYE[1]); const e = at(new THREE.Group(), 'head', [k * EYE[0], EYE[1], z - .022]);
    const cv = document.createElement('canvas'); cv.width = cv.height = 256; const c = cv.getContext('2d'); c.fillStyle = '#1a0a04'; c.fillRect(0, 0, 256, 256);
    let gr = c.createRadialGradient(128, 128, 20, 128, 128, 112); gr.addColorStop(0, '#120603'); gr.addColorStop(.52, '#1c0a03'); gr.addColorStop(.6, '#7a3a08'); gr.addColorStop(.9, '#d98a1e'); gr.addColorStop(1, '#2a1004'); c.fillStyle = gr; c.beginPath(); c.arc(128, 128, 112, 0, 7); c.fill();
    gr = c.createLinearGradient(0, 0, 0, 170); gr.addColorStop(0, 'rgba(0,0,0,.85)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, 256, 256);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
    const g = new THREE.SphereGeometry(.079, 40, 30), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, .5 + p.getX(i) / .158, .5 + p.getY(i) / .158);
    const ball = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ map: tx, roughness: .12, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: .6 })); ball.scale.set(1, 1.14, .62); e.add(ball);
    const hl = new THREE.MeshBasicMaterial({ color: '#fff' }), h1 = sph(.021, hl, 16), h2 = sph(.0095, hl, 12); h1.position.set(-.024, .04, .040); h2.position.set(.026, -.036, .040); h1.scale.z = h2.scale.z = .4; e.add(h1, h2);
    e.rotation.y = k * .30; eyes.push(e);
    const pts = []; for (let i = 0; i <= 16; i++) { const a = -1 + i / 8, x = k * EYE[0] + a * .072, y = EYE[1] - .018 + .05 * (1 - a * a); pts.push(V(x, y, faceZ(x, y) + .006).sub(V(...J.head[1]))); }
    const lid = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, .0115, 8), std({ color: '#180a06', roughness: .6 })); bones.head.add(lid); lids.push(lid);
  }
  const nose = at(sph(.052, new THREE.MeshPhysicalMaterial({ color: '#e0506a', roughness: .3, clearcoat: .8 })), 'head', [0, 1.437, faceZ(0, 1.437) - .006]); nose.scale.set(1.15, .74, .62);
  // mouth inside: bowl, tongue, two fangs
  const zm = faceZ(0, 1.31), bowl = at(sph(.13, new THREE.MeshBasicMaterial({ color: '#4a0a14', side: THREE.BackSide })), 'head', [0, 1.30, zm - .128]); bowl.scale.set(.95, .78, .72);
  const plate = at(new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: '#3a0710' })), 'head', [0, 1.315, zm - .125]); plate.scale.set(.17, .085, 1);
  const tongue = at(sph(.062, std({ color: '#ff6f86', roughness: .5 })), 'head', [0, 1.25, zm - .108]); tongue.scale.set(1, .55, .8);
  const fangs = [-1, 1].map(k => { const f = at(new THREE.Mesh(new THREE.ConeGeometry(.0135, .04, 12), std({ color: '#fffaf0', roughness: .3 })), 'head', [k * .052, 1.327, zm - .012]); f.rotation.x = Math.PI; return f; });
  const wm = new THREE.MeshBasicMaterial({ color: '#fff3df', transparent: true, opacity: .75 });
  for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { const a = V(k * .125, 1.405 - i * .022, faceZ(k * .125, 1.4 - i * .022)), c = V(k * .33, 1.43 - i * .05, a.z + .03), b = V(k * .50, 1.40 - i * .075, a.z - .06); for (const q of [a, b, c]) q.sub(V(...J.head[1])); bones.head.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, c, b), 12, .0022, 5), wm)); }
  // paw pads + toe lines
  for (const [s, k] of [['L', -1], ['R', 1]]) {
    const pm = std({ color: '#ff8fa3', roughness: .55 });
    const pad = (bone, c, r, n) => { const m = sph(r, pm, 16); at(m, bone, c); m.scale.set(...n); };
    pad('hand' + s, [k * .70, .68, .083], .038, [1.15, .95, .5]); for (let i = 0; i < 3; i++) pad('hand' + s, [k * (.715 + .035 * Math.cos(i * .9 - 1.3 + .3)), .69 + .058 * Math.sin(i * .9 - .45) - .0, .072], .017, [1, 1, .6]);
  }
  // ---------- outfit: red silk scarf + gold ankle bells ----------
  const silk = new THREE.MeshPhysicalMaterial({ color: '#b80a22', roughness: .45, sheen: .3, sheenColor: new THREE.Color('#ff6a50'), sheenRoughness: .4, side: THREE.DoubleSide }), gold = std({ color: '#ffc23a', metalness: .9, roughness: .25 });
  const tg = new THREE.TorusGeometry(.215, .058, 18, 60), tp = tg.attributes.position; for (let i = 0; i < tp.count; i++) { const a = Math.atan2(tp.getY(i), tp.getX(i)), f = 1 + .06 * Math.sin(a * 9 + tp.getZ(i) * 60); tp.setXYZ(i, tp.getX(i) * f, tp.getY(i) * f, tp.getZ(i) * (1 + .1 * Math.sin(a * 5))); } tg.computeVertexNormals();
  const ring = at(new THREE.Mesh(tg, silk), 'chest', [0, 1.115, .005]); ring.rotation.x = Math.PI / 2 + .12; ring.castShadow = ring.receiveShadow = true;
  const knot = at(sph(.056, silk, 20), 'chest', [.03, 1.075, .245]); knot.scale.set(1, .85, .8); knot.castShadow = true;
  const flaps = [-1, 1].map(k => {
    const g = new THREE.PlaneGeometry(.12, .27, 6, 10), p = g.attributes.position, col = []; for (let i = 0; i < p.count; i++) { const u = (.135 - p.getY(i)) / .27, x = p.getX(i) * (.45 + .75 * u); p.setXYZ(i, x, -u * .27 - (Math.abs(x) < .001 ? 0 : 0), .02 * Math.sin(p.getX(i) * 60) * u); const c = u > .8 ? [1, .72, .12] : u > .72 ? [.3, .02, .05] : [.72, .02, .05]; col.push(...c); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
    const m = at(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5, side: THREE.DoubleSide })), 'chest', [.03 + k * .02, 1.06, .292]); m.castShadow = true; m.userData.k = k; return m;
  });
  for (const [s, k] of [['L', -1], ['R', 1]]) for (let r = 0; r < 1; r++) for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; const b = at(sph(.0185, gold, 12), 'legF' + s, [k * .184 + Math.cos(a) * .116, .152, .004 + Math.sin(a) * .116]); b.castShadow = true; }
  const face = f => { // {eye:0 closed..1 open, wink:0..1, mouth:0..1, side}
    eyes.forEach((e, i) => { const o = Math.max(.001, f.eye * (i === 1 ? 1 - (f.wink || 0) : 1)); e.scale.y = o; e.visible = o > .18; lids[i].visible = o <= .18; });
    furU.uMouth.value.set(.078 + .02 * f.mouth, .092 * f.mouth, f.side || 0); fangs.forEach(q => q.visible = f.mouth > .3); tongue.visible = f.mouth > .35; bowl.scale.set(.9, .60 * Math.max(.3, Math.min(1.1, f.mouth)), .72); bowl.position.y = 1.325 - .042 * Math.min(1.1, f.mouth) - J.head[1][1]; tongue.position.y = 1.272 - .014 * f.mouth - J.head[1][1];
  };
  return { root, bones, mesh, flaps, face, len: { arm: [V(.23, .16, 0).length(), V(.22, .16, 0).length()], leg: [V(.02, .245, .02).length(), V(.01, .235, .02).length()] } };
}
