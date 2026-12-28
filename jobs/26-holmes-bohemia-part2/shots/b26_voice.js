// Aa gontu ekkado vinnaadu: he has heard that voice somewhere.
import { Wd, flat, say, show, voiceP } from './holmes.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#3b4a86', '#141a3c'], cam: [2.9, 9.4, 8.4], who: [['holmes', -.7, 3.4, [[0, 'wide up flat THINK'], [1.17, 'half worried flat THINK']], { z: .9 }]], items: [{ o: voiceP(1.3), at: [1.0, 3.2, 1.1], pop: 0.45, pulse: [.08, 12] }, say('THAT VOICE...?', 0, 5.55, 1.07, '#ffd23c')] });
}
