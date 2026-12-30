// Escalator metlu paiki velli maayam: the steps go up and vanish.
import { Wd, escP, mallS, say, show } from './esc.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const E = escP(3.9, { cover: true, rail: true, riders: [[-.02, 'pinni', 'h', 'hold'], [.12, 'kid', 'h', 'down']] });
  return show(stage, dur, { set: st => mallS(st), cam: [3.0, 9.6, 8.4], items: [{ o: E, at: [0, 3.35, .5] }, say('STEPS GO UP...', 0, 5.8, 0.10, '#2f7fd0', { hide: 1.88 }), say('AND VANISH!', 0, 5.8, 1.94, '#e01b1b')], shake: [2.00], f: t => E.userData.set(t * .05) });
}
