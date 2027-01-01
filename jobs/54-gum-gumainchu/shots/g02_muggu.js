// She draws a rangoli at the door, he watches from behind the hay
import { Wd, cam2, gobbi, hay, hut, muggu, show, winter } from './gg.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = winter(stage, { huts: true }); const h = hut('#e3bd88', 5, 2.8, 3); h.position.set(.2, 0, -3.8); scene.add(h); const M3 = [.2, .5, 1].map(k => { const m = muggu(3.4, k); m.position.set(0, .03, 2.2); scene.add(m); return m; }); const hy = hay(1.2, 2.3); hy.position.set(-1.75, 0, -.5); scene.add(hy); const gb1 = gobbi(.55); gb1.position.set(1.5, .28, 2.3); scene.add(gb1);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.2, 4.6, 8.4], [0, 1.3, .4], [-.1, 4.0, 7.6], [0, 1.3, .4]), who: [['malli', .55, 2.3, [[0, 'happy up smile m:shawl'], [1.3, 'dot up smile m:shawl+blush']], { z: .5, bob: .05, f: 11 }], ['ravi', -1.0, 2.4, [[0, 'dot up smile m:shawl2'], [1.1, 'happy up grin m:shawl2+blush']], { z: -.9, bob: .03, f: 5.5 }]], f: t => { const k = Math.min(2, Math.floor(t / .7)); M3.forEach((m, i) => { m.visible = i === k; }); } });
}
