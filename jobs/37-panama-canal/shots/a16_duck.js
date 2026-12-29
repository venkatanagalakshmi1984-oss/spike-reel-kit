// Bucket lo plastic baatu laagaa: like a plastic duck in a bucket.
import { Wd, duckG, homeS, say, show } from './canal.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const D = duckG(2.8);
  return show(stage, dur, { set: st => homeS(st, '#dfe9f0'), cam: [3.0, 9.4, 8.2], items: [{ o: D, at: [0, 2.7, .7] }, say('LIKE A DUCK IN A BUCKET', 0, 5.7, 0.81, '#e01b1b')], f: t => D.userData.set((t - 0.13) / 1.6, t) });
}
