// Paina teletappudu vaati nindaa gaali: when it floats they are full of air.
import { Wd, say, show, subX, topS, watG } from './sub.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const X = subX(3.7, { lab: 'AIR' });
  return show(stage, dur, { set: st => topS(st), cam: [3.0, 9.5, 8.3], items: [{ o: X, at: [0, 3.9, .5], bob: [.07, 4] }, { o: watG(5.4, 7), at: [0, .2, 1.0] }, say('FLOATING:', 0, 5.75, 0.11, '#2f7fd0', { hide: 1.27 }), say('TANKS FULL OF AIR', 0, 5.75, 1.33, '#1f9d4d')] });
}
