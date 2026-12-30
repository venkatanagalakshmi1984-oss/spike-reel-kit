// Rojuki rendu gantalu vyaayaamam: two hours of exercise a day.
import { Wd, isS, say, show, treadM } from './spc.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = treadM(3.4);
  return show(stage, dur, { set: st => isS(st), cam: [2.9, 9.5, 8.2], items: [{ o: G, at: [0, 3.1, .7] }, say('EXERCISE: 2 HOURS A DAY', 0, 5.7, 0.57, '#1f9d4d')], f: t => G.userData.set((t - 0.07) * 1.3) });
}
