// Paigaa pakkane edaari gaali vaste: and the desert is next door, when the wind blows.
import { Wd, dustP, gust, sandS, say, show } from './burjw.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => sandS(st), cam: [3.0, 9.8, 8.7], items: [{ o: dustP(1.5, 'happy'), at: [-1.0, 2.0, .6], hop: [.1, 8] }, { o: dustP(1.2, 'smug'), at: [.4, 1.5, .8], hop: [.1, 9] }, { o: dustP(1.1, 'happy'), at: [1.3, 2.4, .5], hop: [.1, 7] }, { o: gust(2.4), at: [-3.4, 4.0, .7], mv: [[2.03, 3.03, [.2, 4.0, .7]]] }, say('DESERT NEXT DOOR', 0, 5.75, 0.93, '#e01b1b', { hide: 2.03 }), say('WIND COMES...', 0, 5.75, 2.08, '#2f7fd0')] });
}
