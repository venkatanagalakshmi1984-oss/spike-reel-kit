// Maa baabai koodaa pelli bhojanam tarvaata swimming pool lo digaadu: Baabai too got in a pool after a wedding meal.
import { Wd, clamp01, mealP, poolB, say, show, skyS } from './sub.js';
export async function build({ dur = 3.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const P = poolB(3.8);
  return show(stage, dur, { set: st => skyS(st), cam: [2.9, 9.7, 8.4], items: [{ o: P, at: [0, 3.0, .5] }, { o: mealP(1.6), at: [.9, 4.75, .8], pop: 1.27, hide: 2.37 }, say('AFTER A WEDDING MEAL', 0, 5.8, 1.27, '#2f7fd0', { hide: 2.37 }), say('BABAI WENT FOR A SWIM', 0, 5.8, 2.41, '#8338ec')], f: t => P.userData.set(clamp01((t - 3.27) / .7) * .3) });
}
