// Ippudu Sheru Bhai pandu thinaalannaa: the boss happily lifts a mango to eat it.
import { Wd, heart, man, mango, move, orchard, show } from './people.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => orchard(s, { tree: [1.5, -3.4] }), items: [{ o: man('boss', 3.0, 'happy down/side - mango'), at: [-.1, 0, .4], mood: [[1.13, 'laugh hips/reach - mango'], [1.67, 'happy hips/chin - mango']], hop: [.05, 7] }, ...[0, 1, 2].map(i => ({ o: heart(.42 + i * .1), at: [-1.35 + i * .3, 4.3 + i * .5, .9], pop: 1.57 + i * .14, bob: [.08, 7] }))], f: move(stage, dur, [.4, 3.0, 9.0], [0, 3.2, 8.0], [.1, 2.95, 0], [0, 3.1, 0]) });
}
