// Chaalaa electric carlalo pedda battery: three electric cars; a big flat battery slides in below.
import { Wd, carPic, flat, pack, show } from './ev.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9f6ff', '#7fc4e6'], cam: [3.2, 10, 9], items: [...[['#e63946', 5.75], ['#2f7fd0', 4.8], ['#33b887', 3.85]].map(([c, y], i) => ({ o: carPic(1.9, c, 'happy'), at: [i % 2 ? .75 : -.75, y, .3 + i * .1], pop: 0.05 + i * .22 })), { o: pack(3.5, 'happy'), at: [4.6, 2.7, 1], mv: [[1.60, 2.00, [0, 2.7, 1], 'out']] }], shake: [2.00] });
}
