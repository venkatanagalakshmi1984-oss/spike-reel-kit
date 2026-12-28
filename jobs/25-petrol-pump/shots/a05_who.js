// Mari tank nindindani daaniki evaru cheppaaru: then who told it that the tank is full.
import { WHO, Wd, cloudy, flat, nozP, say, show, stationS } from './pump.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => stationS(st), cam: [2.9, 9.6, 8.6], who: [['babai', -1.0, 3.0, 'dot worried flat THINK', { z: 1.2 }]], items: [{ o: nozP(1.8, 'smug'), at: [.8, 2.7, .7], sway: [.05, 5] }, { o: cloudy('?', 1.6), at: [.3, 4.5, .8], pop: 0.40 }, say('WHO TOLD IT?', 0, 5.7, 1.60, '#8338ec')] });
}
