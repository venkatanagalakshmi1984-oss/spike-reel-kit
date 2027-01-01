// A gust takes her head scarf
import { Wd, cam2, clamp01, dancer, gust, rainFall, scarfP, show, wetWorld } from './vj.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 260, [0, 0], 9); const sc = dancer(scarfP(1.9, 0), scarfP(1.9, 1)); scene.add(sc);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 2.4, 6.8], [0, 2.2, 0], [.2, 2.7, 7.6], [.1, 2.6, 0]), who: [['ravi', -.78, 2.55, [[0, 'dot up smile'], [.55, 'wide worried open'], [1.1, 'shock up open UP']], { z: 1.1, bob: .05, f: 9 }], ['malli', .7, 2.35, [[0, 'happy up smile m:scarf'], [.5, 'wide worried open UP m:scarf'], [.85, 'shock worried open UP']], { z: 1.15, bob: .05, f: 9 }]], items: [{ o: gust(2.3), at: [-3.4, 2.6, 1.7], mv: [[.25, 1.0, [3.5, 3.0, 1.7], 'lin']] }, { o: gust(1.7), at: [-3.6, 3.7, 1.5], mv: [[.5, 1.3, [3.5, 4.1, 1.5], 'lin']] }], f: (t, { A }) => { rn(t); const u = clamp01((t - .85) / 1.3); sc.visible = t > .85; sc.userData.beat(Math.floor(t * 8) % 2); sc.position.set(.8 + u * 1.0 - Math.sin(u * 5) * .7, 2.35 + u * 2.6, 1.4); sc.rotation.z = Math.sin(t * 7) * .3; const k = clamp01((t - .35) / .4) * (1 - clamp01((t - 1.2) / .4)); A[1].a.tilt = -.12 * k || .0001; A[0].a.tilt = -.1 * k || .0001; } });
}
