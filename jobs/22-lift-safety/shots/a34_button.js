// Endukante button nokkadame marchipoyaadu: because he forgot to press the button.
import { HOLD, Wd, flat, panel, say, show } from './lift.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [2.9, 9.6, 8.5], who: [['tata', -.9, 3.0, [[0, 'dot up - THINK'], [1.58, 'shock up - HOLD +sweat']], { z: 1.2 }]], items: [{ o: panel(1.7), at: [.95, 3.1, .6] }, say('WHY?', 0, 5.7, 0.13, '#2f7fd0', { hide: 0.83 }), say('FORGOT THE BUTTON!', 0, 5.7, 0.88, '#e01b1b')], shake: [1.63] });
}
