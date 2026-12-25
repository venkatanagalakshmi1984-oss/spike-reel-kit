// Kinda oka chinna plate untundi: a toothed golden plate shines under the opening.
import { Wd, burst, faced, flat, plateD, say, show } from './sprink.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = burst(scene, 40, '#fff6c4', .08);
  return show(stage, dur, { set: ['flat', '#dff1ff', '#8fc0ea'], cam: [3.2, 9.6, 8.6], items: [{ o: faced(plateD(3.6), 'happy', 1.1, 0, .25, .05), at: [0, 3.0, .3], pop: 0.07, hop: [.1, 8] }, say('SMALL PLATE', 0, 5.5, 0.62, '#ffd23c')], f: t => b(t, 0.57, [0, 3.4, 1], 2.6) });
}
