// Caught: both boys cough, Grandfather is right behind them
import { Wd, cam2, clamp01, hay, show, steam, village } from './nst.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'gold', huts: false }); const hy = hay(2.6, 4.6); hy.position.set(0, 0, -3.2); scene.add(hy); const sm = steam(scene, 30, '#f2f0ec', .7);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 2.3, 7.4], [0, 1.9, 0], [0, 2.2, 6.3], [0, 1.95, 0]), who: [['tataD', 0, 3.7, 'wide angry - hips', { z: -.3, pop: 0.53, bob: .03, f: 9 }], ['raju', -.72, 2.3, [[0, 'half worried wavy f:mouth'], [0.63, 'shock up open +sweat']], { z: 1.3, bob: .07, f: 17 }], ['gopi', .72, 2.25, [[0, 'half worried wavy f:mouth'], [0.68, 'shock up open f:hold +sweat']], { z: 1.3, bob: .07, f: 19 }]], shake: [[0.58, .06]], f: t => sm(t * .8, .8 * (1 - clamp01((t - .8) / .7)), 0, 1.3, 1.0, 2.2, 1.3) });
}
