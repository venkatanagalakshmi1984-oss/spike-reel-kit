// Okka nela aagu: the boss sips his tea and holds up one hand.
import { Wd, cup, man, move, orchard, palm, shades, show, talk } from './people.js';
export async function build({ dur = 0.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => orchard(s, { chair: true }), items: [{ o: man('boss', 3.0, 'smug stop/reach palm cup', { shades: true, sit: true }), at: [0, .25, .95], mood: talk(0.14, 0.72, 'smug stop/reach palm cup', 'talk stop/reach palm cup') }], f: move(stage, dur, [0, 3.0, 8.5], [0, 3.0, 7.9], [0, 2.85, 0], [0, 2.9, 0]) });
}
