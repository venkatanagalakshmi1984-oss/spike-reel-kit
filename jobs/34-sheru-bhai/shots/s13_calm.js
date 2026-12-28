// Okka nela aagu: the boss sips his tea and holds up one hand.
import { Wd, cup, jungle, lion, move, palm, show, talk } from './sheru.js';
export async function build({ dur = 1.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s, { throne: true }), items: [{ o: lion(3.0, 'smug stop/reach palm cup', { shades: true, sit: true }), at: [0, .2, 1.0], mood: talk(0.17, 1.15, 'smug stop/reach palm cup', 'talk stop/reach palm cup') }], f: move(stage, dur, [0, 3.1, 8.6], [0, 3.1, 8.0], [0, 2.95, 0], [0, 3.0, 0]) });
}
