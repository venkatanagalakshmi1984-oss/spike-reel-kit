// Naayanamma light vesindi, duppatiki kaallu vachaayaa: the light goes on; Grandma asks if blankets have legs now.
import { REACH, Wd, arrow2, blanket, bulb2, room, say, show } from './cctv.js';
export async function build({ dur = 3.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.8, 9], who: [['amma', -1.2, 2.8, [[0, 'dot smug - REACH hairc:#c9ccd1 shirt:#8f5bd6'], [1.50, 'wide angry shout PUSH hairc:#c9ccd1 shirt:#8f5bd6']], { z: 1.6 }]], items: [{ o: blanket(2.1, true), at: [.85, 1.75, 1.5], jit: .015 }, { o: bulb2(1.2), at: [.1, 4.6, .6], pop: 0.40, sway: [.1, 6] }, { o: arrow2(.8), top: 1, at: [-.3, .72, 2.0], rot: 0, pop: 2.20, bob: [.08, 9] }, say('BLANKET HAS LEGS?', 0, 5.85, 2.20, '#ffd23c')], shake: [0.45] });
}
