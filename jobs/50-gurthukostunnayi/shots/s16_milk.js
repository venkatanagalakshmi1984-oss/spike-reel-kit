// Close: milk moustache, and the goat's face next to his
import { Wd, cam2, fence, flat, goat, heart, show, village } from './nst.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'gold' }); const fn = fence(9, 17); fn.position.set(0, 0, -2.6); scene.add(fn); const gt = goat(4.4, '#fbf3e4', '#a8683a', 'calm'); gt.scale.x = -1;
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 2.2, 6.7], [0, 2.05, 0], [0, 2.15, 5.8], [0, 2.05, 0]), who: [['raju', -.68, 3.3, [[0, 'happy up smile m:milk'], [0.82, 'dot up flat m:milk'], [1.17, 'happy up grin m:milk']], { z: 1.1, y: -.45, bob: .02, f: 5 }]], items: [{ o: gt, at: [3.2, 1.35, .9], mv: [[0.32, 0.77, [1.9, 1.35, .9]]], bob: [.03, 6] }, { o: heart(.5), at: [-.1, 3.5, 1.2], pop: 1.17, sway: [.2, 7] }] });
}
