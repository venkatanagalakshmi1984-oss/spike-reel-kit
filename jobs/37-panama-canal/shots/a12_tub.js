// Oda oka pedda tottiloki veltundi: the ship goes into a big tub.
import { Wd, clamp01, lockG, say, show, skyS } from './canal.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = lockG();
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.7, 8.5], items: [{ o: G, at: [0, 2.0, .3] }, say('INTO A BIG TUB', 0, 5.75, 0.75, '#2f7fd0')], f: t => G.userData.set(0, 1, 0, -2.6 + 2.6 * Wd.ease(clamp01((t - 0.20) / 1.7)), t) });
}
