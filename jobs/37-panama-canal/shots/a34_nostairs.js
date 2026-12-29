// Idi vinna taatayya metlu ekkadam maanesaadu: Grandpa heard this and stopped climbing stairs.
import { Wd, homeS, redX, say, show, stairP } from './canal.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.6, 8.5], who: [['tata', -1.15, 2.9, 'happy smug - hips', { z: 1.0 }]], items: [{ o: stairP(2.2, 5, '#c98b3c'), at: [.72, 2.45, .6] }, { o: redX(1.5), at: [.75, 2.7, 1.0], pop: 1.77 }, say('GRANDPA HEARD THIS', 0, 5.7, 0.47, '#8338ec', { hide: 1.47 }), say('NO MORE STAIRS!', 0, 5.7, 1.56, '#e01b1b')], shake: [1.82] });
}
