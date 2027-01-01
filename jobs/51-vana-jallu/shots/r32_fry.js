// Hot mirchi bajji in the pan
import { THREE, Wd, bajji, cam2, h1, rainFall, show, splash, stall, steam, wetWorld } from './vj.js';
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, { huts: false }); const rn = rainFall(scene, 260, [0, -5], 9); const g = stall(scene); const B = Array.from({ length: 7 }, (_, i) => { const b = bajji(.46); scene.add(b); return b; }); const sm = steam(scene, 26, '#ffffff', .55); const L = new THREE.PointLight('#ffb765', 3, 7, 1.3); L.position.set(.4, 3.9, 1.2); scene.add(L); const sp = splash(scene, 10, .03);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-.15, 3.7, 6.6], [-.3, 2.4, 0], [-.3, 3.4, 5.8], [-.35, 2.4, 0]), who: [['babai', .42, 2.9, [[0, 'happy up tache GIVEL'], [.5, 'dot up tache GIVEL'], [1.0, 'happy up tache GIVEL']], { z: -.9, y: .95, bob: .04, f: 7 }]], f: t => { rn(t); B.forEach((b, i) => { const a = i * .9 + t * .5, r = .2 + (i % 3) * .17; b.position.set(-.75 + Math.cos(a) * r, 2.1 + Math.sin(t * 9 + i * 2) * .03 + Math.sin(a) * r * -.18, .2 + Math.sin(a) * r); b.rotation.z = Math.sin(t * 3 + i) * .5; }); sm(t, .75, -.75, 2.3, .4, 2, .6); sp(t, Math.floor(t / .3) * .3, [-.75 + (h1(Math.floor(t / .3)) - .5) * .8, 2.15, .6], .35, .28); } });
}
