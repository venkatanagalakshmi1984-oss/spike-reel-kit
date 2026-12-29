// Paigaa gatti seat lock: and also a strong seat lock.
import { Wd, bigCar, ring, say, show, skyS } from './coaster.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.3, 8.2], items: [{ o: bigCar(3.2, [['guy', 'h', 0], ['pinni', 'h', 0]]), at: [0, 2.95, .5] }, { o: ring(.95, '#e01b1b'), at: [-.56, 3.05, .9], pop: 0.93, pulse: [.08, 9] }, { o: ring(.95, '#e01b1b'), at: [.6, 3.05, .9], pop: 1.13, pulse: [.08, 9] }, say('AND A STRONG LOCK', 0, 5.65, 0.87, '#1f9d4d')] });
}
