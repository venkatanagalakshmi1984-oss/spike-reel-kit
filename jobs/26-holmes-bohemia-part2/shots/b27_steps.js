// Metla lekka gurtundi gontu maatram gurtu raaledu: he remembers the steps, but not the voice.
import { HOLD, Wd, card2, crossP, flat, say, show, stairs, tick } from './holmes.js';
export async function build({ dur = 3.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => stairs(st), cam: [2.9, 9.6, 8.6], who: [['holmes', -.95, 3.1, [[0, 'happy smug grin ONE'], [1.57, 'wide worried wavy HOLD +sweat']], { z: 1.1 }], ['watson', 1.05, 2.8, [[0, 'half flat flat'], [2.37, 'happy up grin point']], { z: 1.3 }]], items: [{ o: card2('17 STEPS', 1.75, '#fff'), at: [-.3, 4.55, .9], pop: 0.17 }, { o: tick(.62), at: [1.05, 4.6, 1.0], pop: 0.77 }, { o: card2('VOICE', 1.75, '#fff'), at: [-.3, 3.72, .9], pop: 1.57 }, { o: crossP(.62), at: [1.05, 3.72, 1.0], pop: 2.37 }, say('FORGOT!', 0, 5.65, 2.39, '#e01b1b')], shake: [2.42] });
}
