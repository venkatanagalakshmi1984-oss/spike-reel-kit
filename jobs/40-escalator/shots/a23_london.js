// Paddenimidi vandala tombhai enimidilo London lo oka shop lo escalator pettaaru: in 1898 a London shop put in an escalator.
import { Wd, escP, say, shop98, show } from './esc.js';
export async function build({ dur = 4.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const E = escP(3.2, { cover: true, riders: [[-.02, 'boss', '-', 'down']] });
  return show(stage, dur, { set: st => shop98(st), cam: [3.0, 9.6, 8.4], items: [{ o: E, at: [.1, 2.75, .7], pop: 3.09 }, say('YEAR 1898', 0, 5.75, 0.27, '#8a6a44', { hide: 1.75 }), say('A SHOP IN LONDON', 0, 5.75, 1.79, '#2f7fd0', { hide: 3.05 }), say('NEW: ESCALATOR!', 0, 5.75, 3.09, '#e01b1b')], f: t => E.userData.set((t - 0.07) * .05) });
}
