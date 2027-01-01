// The milk tooth smile, and he copies it
import { Wd, burst, cam2, clamp01, flat, glow, heart, rainFall, show, wetWorld } from './dd.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 240, [0, -1], 9); const s1 = glow(.9, '255,255,255', 1); scene.add(s1); const sp = burst(scene, 24, '#ffffff', .04);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.35, 2.3, 7.0], [.1, 2.1, 0], [-.05, 2.2, 6.0], [0, 2.0, 0]), who: [['chinni', .68, 2.75, [[0, 'happy up smile'], [.55, 'happy up grin m:tooth'], [1.9, 'happy up grin m:tooth+blush']], { z: 1.2, y: -.3, bob: .05, f: 9.4 }], ['nanna', -.72, 3.0, [[0, 'dot up flat'], [.8, 'wide up smile'], [1.35, 'happy up grin m:tooth'], [2.1, 'happy up grin f:belly m:tooth']], { z: .8, bob: .04, f: 9.4 }]], items: [{ o: heart(.38), at: [0, 3.0, 1.2], pop: 1.6, bob: [.07, 6] }], f: t => { rn(t); const u = clamp01((t - .55) / .6); s1.position.set(.78, 1.66, 1.5); s1.scale.setScalar(Math.sin(u * Math.PI) * 1.1 + .001); s1.material.rotation = t * 3; sp(t, .6, [.75, 1.65, 1.4], .9, .6); } });
}
