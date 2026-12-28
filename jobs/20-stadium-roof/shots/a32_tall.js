// Mundu seetlo edu adugula aayana koorchunnaadu: a seven foot man sits in front.
import { HOLD, Wd, flat, say, show, stadS } from './stadium.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => stadS(st, true), cam: [2.9, 9.6, 8.7], who: [['babai', 1.0, 2.8, [[0, 'happy up smile hips'], [0.87, 'shock worried wavy HOLD +sweat']], { z: .5 }], ['guy', -.35, 4.6, 'happy up grin hips hat:flat:#e01b1b', { z: 1.0, y: -.2, pop: 0.37 }]], items: [say('7 FEET TALL!', 0, 5.8, 0.87, '#e01b1b', { z: 1.9 })], shake: [[0.82, .1]] });
}
