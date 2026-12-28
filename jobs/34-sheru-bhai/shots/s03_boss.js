// Sheru Bhai adavilo: crane down to the boss on his rock throne with a cup of tea.
import { Wd, beast, cup, jungle, lion, move, say, show } from './sheru.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s, { throne: true }), items: [{ o: lion(2.5, 'smug hips/reach - cup', { shades: true, sit: true }), at: [0, .62, .75] }, { o: beast('rabbit', 1.35, 'happy up/up'), at: [-1.65, 0, 1.0], hop: [.12, 9] }, { o: beast('deer', 1.4, 'happy hips/up'), at: [1.7, 0, .7], hop: [.1, 8] }, say('SHERU BHAI', 0, 5.15, 0.32, '#ffd23c', { z: 1 })], f: move(stage, dur, [0, 6.4, 11], [0, 3.1, 8.6], [0, 4.0, 0], [0, 2.95, 0]) });
}
