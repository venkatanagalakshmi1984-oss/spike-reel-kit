// Bag lo emundi, oka chokkaa, padi laddulu: what is in the bag, one shirt, ten laddus.
import { Wd, homeS, ladP, say, shirtP, show, suitC } from './spc.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.5, 8.2], items: [{ o: suitC(2.8, true), at: [0, 2.5, .6] }, { o: shirtP(1.0), at: [0, 4.2, .9], pop: 1.31 }, ...Array.from({ length: 10 }, (_, i) => ({ o: ladP(.38), at: [-.74 + (i % 5) * .37, 3.42 - Math.floor(i / 5) * .36, 1.0], pop: 2.07 + i * .05 })), say('WHAT IS INSIDE?', 0, 5.7, 0.19, '#2f7fd0', { hide: 1.27 }), say('ONE SHIRT...', 0, 5.7, 1.31, '#8338ec', { hide: 2.03 }), say('10 LADDUS!', 0, 5.7, 2.07, '#e01b1b')], shake: [2.33] });
}
