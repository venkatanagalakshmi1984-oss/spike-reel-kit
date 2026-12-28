// Sheru Bhai maamidi thotalo: crane down to the boss on his big chair with a cup of tea.
import { Wd, cup, man, move, orchard, say, shades, show } from './people.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => orchard(s, { chair: true }), items: [{ o: man('boss', 2.6, 'smug hips/reach - cup', { shades: true, sit: true }), at: [0, .3, .75] }, { o: man('akka', 1.75, 'happy hips/up'), at: [-1.65, 0, .7], hop: [.06, 8] }, { o: man('mama', 1.75, 'happy down/salute'), at: [1.7, 0, .5], hop: [.06, 7] }, say('SHERU BHAI', 0, 5.0, 0.27, '#ffd23c', { z: 1 })], f: move(stage, dur, [0, 6.2, 11], [0, 3.0, 8.7], [0, 3.8, 0], [0, 2.9, 0]) });
}
