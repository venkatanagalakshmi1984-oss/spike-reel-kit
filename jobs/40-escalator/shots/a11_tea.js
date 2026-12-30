// Daaniki ade tea break: for it, that is a tea break.
import { Wd, flat, say, show, stepG, teaC } from './esc.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff8a1a'], cam: [3.0, 9.3, 8.1], items: [{ o: stepG(2.6, 'smug'), at: [-.35, 3.2, .6], rot: Math.PI, sway: [.05, 5] }, { o: teaC(1.2), at: [1.15, 2.95, .9], pop: 0.70, hop: [.08, 8] }, say('ITS TEA BREAK!', 0, 5.6, 0.70, '#e01b1b')], shake: [1.00] });
}
