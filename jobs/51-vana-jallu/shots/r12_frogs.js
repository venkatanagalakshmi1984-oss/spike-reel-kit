// Three frogs dance in the puddle
import { BEAT, Wd, cam2, dancer, frog, puddle, rainFall, show, splash, tuft, wetWorld } from './vj.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 320, [0, 0], 8); const pd = puddle(scene, 0, 1.1, 4.4); const F = [[-1.0, .9, '#4fb33a'], [0, 1.15, '#7cc23a'], [1.0, .9, '#2f9a5a']].map(([x, w, c]) => { const d = dancer(frog(w, 0, c), frog(w, 1, c)); d.position.set(x, w * .48, 1.2); scene.add(d); return d; }); const S = F.map(() => splash(scene, 12, .045)); for (const [x, z] of [[-1.7, .2], [1.75, .1], [-1.5, 2.3], [1.6, 2.4]]) { const u = tuft(.8, '#3f8a2e'); u.position.set(x, .26, z); scene.add(u); }
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.2, 1.9, 8.0], [0, 1.2, 0], [-.05, 1.6, 7.1], [0, 1.1, 0]), f: t => { rn(t); pd(t); const k = Math.floor(t / BEAT), u = t / BEAT - k; F.forEach((f, i) => { f.userData.beat((k + i) % 2); f.position.y = [.9, 1.15, .9][i] * .48 + Math.sin(u * Math.PI) * .22; f.rotation.z = ((k + i) % 2 ? 1 : -1) * .1; S[i](t, k * BEAT, [f.position.x, .1, 1.35], .6, .35); }); } });
}
