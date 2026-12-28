// Ippudu Sheru Bhai pandu thinaalannaa: the boss happily lifts a mango to eat it.
import { Wd, heart, jungle, lion, mango, move, show } from './sheru.js';
export async function build({ dur = 2.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s, { tree: [1.4, -3.2] }), items: [{ o: lion(2.9, 'happy down/side - mango'), at: [0, 0, .4], mood: [[1.02, 'laugh hips/reach - mango'], [1.47, 'happy hips/chin - mango']], hop: [.05, 7] }, ...[0, 1, 2].map(i => ({ o: heart(.42 + i * .1), at: [-1.35 + i * .3, 4.1 + i * .5, .9], pop: 1.37 + i * .14, bob: [.08, 7] }))], f: move(stage, dur, [.4, 3.0, 8.9], [0, 3.2, 8.0], [.1, 2.9, 0], [0, 3.05, 0]) });
}
