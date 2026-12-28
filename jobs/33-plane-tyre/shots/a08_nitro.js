// Lopala maamoolu gaali kaadu nitrogen: inside is not normal air, it is nitrogen.
import { Wd, flat, gasP, redX, say, show } from './ptyre.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [3.0, 9.6, 8.5], items: [{ o: gasP('AIR', '#c9d2da', 2.1, 'none'), at: [0, 3.0, .5], hide: 1.82 }, { o: redX(1.7), at: [0, 3.0, 1.0], pop: 1.35, hide: 1.82 }, { o: gasP('N2', '#2f7fd0', 2.7, 'happy'), at: [0, 3.0, .5], pop: 1.85, hop: [.07, 8] }, say('NOT NORMAL AIR', 0, 5.7, 0.73, '#1c1612', { hide: 1.82 }), say('NITROGEN!', 0, 5.7, 1.91, '#e01b1b')], shake: [1.92] });
}
