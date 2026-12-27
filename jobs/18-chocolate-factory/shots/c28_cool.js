// Jaagrattagaa challaarchi, konchem vedi chestaaru: thermometer goes down, then a little up.
import { CHOC, Wd, bowlB, clamp01, flat, say, show, thermo3 } from './choco.js';
export async function build({ dur = 4.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const T = thermo3(1.05);
  return show(stage, dur, { set: ['flat', '#d9f6ff', '#7fc4e6'], cam: [3.0, 9.8, 8.9], items: [{ o: bowlB(2.3, CHOC, 'calm'), at: [-.8, 2.7, .5], mood: [[0, 'happy'], [2.47, 'worry'], [3.77, 'happy']] }, { o: T, at: [1.25, 3.5, .7] }, say('COOL IT', -.3, 5.75, 2.47, '#2f7fd0', { hide: 3.72, w: 2.5 }), say('WARM A LITTLE', 0, 5.75, 3.77, '#e01b1b')], f: t => T.userData.lv(t < 2.37 ? .95 - .15 * clamp01((t - .3) / 2) : t < 3.37 ? .8 - .62 * clamp01((t - 2.37) / .8) : .18 + .2 * clamp01((t - 3.77) / .5)) });
}
