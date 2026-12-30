// Samudramlo vimaanam: a plane in the sea.
import { Wd, deepS, jetP, say, show, subP } from './sub.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => deepS(st), cam: [3.0, 9.4, 8.1], items: [{ o: jetP(3.2, 'shock'), at: [0, 4.35, .5], bob: [.07, 5] }, { o: subP(2.7, 'smug'), at: [0, 2.95, .6], bob: [.07, 4] }, say('A PLANE IN THE SEA!', 0, 5.65, 0.09, '#e01b1b')], shake: [0.93] });
}
