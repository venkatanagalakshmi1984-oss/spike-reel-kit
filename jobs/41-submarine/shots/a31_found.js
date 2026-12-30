// Sabdam vaste dorikipotaaru: if there is noise they are found.
import { Wd, flat, radarP, say, show } from './sub.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const R = radarP(2.9);
  return show(stage, dur, { set: ['flat', '#3a4252', '#1c222c', false], cam: [3.0, 9.4, 8.2], items: [{ o: R, at: [0, 3.4, .5] }, say('IF THERE IS NOISE...', 0, 5.65, 0.07, '#2f7fd0', { hide: 1.09 }), say('THEY ARE FOUND!', 0, 5.65, 1.13, '#e01b1b')], shake: [1.23], f: t => R.userData.set((t - 0.03) * .55) });
}
