// Inko vinta, akkada manushulu konchem podugu avutaaru: another wonder, people become a little taller there.
import { Wd, clamp01, flat, growP, say, show } from './spc.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const H = growP(3.5);
  return show(stage, dur, { set: ['flat', '#e6d9ff', '#8f6fe0'], cam: [3.0, 9.6, 8.3], items: [{ o: H, at: [0, 3.2, .5] }, say('ANOTHER WONDER', 0, 5.75, 0.17, '#8338ec', { hide: 1.37 }), say('PEOPLE GET TALLER!', 0, 5.75, 1.43, '#e01b1b')], f: t => H.userData.set(clamp01((t - 1.67) / .8) * .85) });
}
