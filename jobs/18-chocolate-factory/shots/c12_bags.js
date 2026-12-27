// Bastaallo factory ki pamputaaru: beans are packed in sacks and loaded on a lorry.
import { Wd, grp3, lorry, road, sack, say, show } from './choco.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'road', cam: [2.9, 10, 9.1], items: [{ o: grp3(lorry(3.6, 'happy'), sack(1.0, null), sack(1.0, null), sack(1.0, null)), at: [0, 2.3, .8], hop: [.05, 14], mv: [[1.10, 1.80, [5.2, 2.3, .8], 'in']] }, say('TO THE FACTORY', 0, 5.5, 0.55, '#2f7fd0')], f: (t, { I }) => I[0].o.userData.drop(t - 0.01) });
}
