// Chemata mootram koodaa subhram chesi mallee taage neellu chestaaru: even sweat and urine are cleaned and made into drinking water.
import { Wd, cleanM, flat, say, show } from './spc.js';
export async function build({ dur = 4.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const M = cleanM(3.7);
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.6, 8.3], items: [{ o: M, at: [0, 3.5, .5] }, say('SWEAT AND URINE TOO!', 0, 5.75, 0.10, '#e01b1b', { hide: 1.38 }), say('CLEANED: DRINK AGAIN', 0, 5.75, 1.42, '#1f9d4d')], shake: [0.80], f: t => M.userData.set((t - 0.00) * .5) });
}
