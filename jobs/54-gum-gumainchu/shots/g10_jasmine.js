// He brings her a string of jasmine
import { Wd, burst, cam2, clamp01, flat, heart, jasP, show, winter } from './gg.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = winter(stage, { fogN: 8, k: 'gold' }); const js = jasP(1.15); scene.add(js); const sp = burst(scene, 26, '#ffffff', .05);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.2, 2.4, 7.0], [0, 2.1, 0], [0, 2.35, 6.0], [0, 2.05, 0]), who: [['ravi', -.78, 2.55, [[0, 'dot smug smirk hips'], [.57, 'happy up grin GIVE'], [1.5, 'happy up grin GIVE m:blush']], { z: 1.0, bob: .04, f: 11 }], ['malli', .8, 2.35, [[0, 'dot up flat'], [.57, 'wide up open'], [1.15, 'happy up grin f:hold m:blush']], { z: 1.0, bob: .05, f: 11 }]], items: [{ o: heart(.42), at: [.05, 3.1, 1.1], pop: 1.3, bob: [.07, 7] }], f: t => { const u = Wd.ease(clamp01((t - .45) / .35)), v = Wd.ease(clamp01((t - 1.1) / .4)); js.visible = t > .45; js.position.set(-.55 + .55 * u + .8 * v, 1.55 + .15 * u + .38 * v, 1.25); js.scale.setScalar(.3 + .7 * u - .42 * v); js.rotation.z = Math.sin(t * 6) * .06; sp(t, .8, [0, 1.9, 1.3], 1.3, .8); } });
}
