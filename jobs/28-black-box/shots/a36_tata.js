// Aa gontu taatayyade: that voice is Taatayya's own.
import { HOLD, REACH, Wd, homeS, jantP, say, show } from './bbox.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.6, 8.4], who: [['amma', -1.15, 2.8, 'wide angry shout REACH hairc:#c9ccd1 shirt:#8f5bd6', { z: .9 }], ['tata', 0, 3.0, [[0, 'happy smug - hips'], [0.82, 'shock worried - HOLD +sweat']], { z: 1.2 }], ['guy', 1.15, 2.8, 'wide up open hips', { z: .9 }]], items: [{ o: jantP(.9, 2), at: [0, .7, 1.5] }, say('THAT VOICE IS...', 0, 5.65, 0.07, '#2f7fd0', { hide: 0.82 }), say('GRANDPA!', 0, 5.65, 0.87, '#e01b1b')], shake: [[0.89, .1]] });
}
