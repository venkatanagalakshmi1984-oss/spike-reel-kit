// In the goat pen: milk straight from the goat
import { Wd, cam2, fence, flow, goat, show, sitY, string, village } from './nst.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'gold', huts: true }); const fn = fence(9, 17); fn.position.set(0, 0, -2.6); scene.add(fn); const ml = string(scene, '#ffffff', .028); const dp = flow(scene, 5, '#ffffff', .026, .5); const gt = goat(3.4, '#fbf3e4', '#a8683a', 'shock'); const g2 = goat(2.3, '#c98f5a', '#7a4a2c', 'calm'), g3 = goat(2.1, '#4a403c', '#2b2422', 'calm'), g4 = goat(1.1, '#fbf3e4', '#d9a066', 'calm'); g3.scale.x = -1;
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-.1, 2.5, 7.8], [.1, 1.7, 0], [.3, 2.0, 6.7], [.25, 1.5, 0]), who: [['raju', 1.0, 2.15, [[0, 'happy up open f:knee l:sit'], [1.23, 'wide up open f:knee l:sit']], { z: 1.25, y: sitY(2.15, .02), bob: .015, f: 6 }]], items: [{ o: g2, at: [-1.7, 1.0, -1.8], sway: [.02, 3] }, { o: g3, at: [1.9, .9, -1.6], sway: [.02, 4] }, { o: gt, at: [-.35, 1.22, .3], bob: [.02, 4] }, { o: g4, at: [-1.45, .46, 1.5], hop: [.28, 8] }], f: t => { const k = .5 + .5 * Math.sin(t * 15); ml([-.42, .42, .6], [.93, 1.02, 1.3], -.22 - k * .08); dp(t, 1, [.9, 1.0, 1.32], [1.05, .5, 1.36], 0, .25, 1.6); } });
}
