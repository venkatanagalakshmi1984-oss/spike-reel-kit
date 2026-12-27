// Daanni gantala tarabadi kaluputaaru: the mixer turns for hours; the clock spins; a worker falls asleep.
import { CL2, Wd, clock3, factory, flat, grinder, say, show, zz } from './choco.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = grinder(2.3, CL2, 'happy'), K = clock3(1.6);
  return show(stage, dur, { set: 'factory', cam: [2.9, 9.8, 9], who: [['worker', -1.35, 2.7, 'half flat open hips', { z: 1.4 }]], items: [{ o: G, at: [.75, 2.7, .8] }, { o: K, at: [.75, 4.7, .5], pop: 0.43 }, { o: zz(.8), at: [-1.2, 3.5, 1.6], pop: 1.03, bob: [.1, 5] }, say('MIX FOR HOURS', 0, 5.95, 1.33, '#e01b1b')], f: t => { G.userData.turn(t); K.userData.turn(t * 9); } });
}
