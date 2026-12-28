// Paapam gurram koodaa nammesindi: even the horse believes him.
import { Wd, heart, horseF, say, show, stable } from './holmes.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => stable(st), cam: [2.9, 9.6, 8.7], items: [{ o: horseF(2.6, 'look'), at: [0, 3.4, .5], mood: [[0, 'look'], [1.61, 'love']], sway: [.05, 5] }, ...[[-1.3, 4.2], [1.3, 4.3]].map(([x, y], i) => ({ o: heart(.6), at: [x, y, 1.0], pop: 1.67 + i * .1, pulse: [.12, 9] })), say('EVEN THE HORSE!', 0, 5.5, 0.91, '#8338ec')] });
}
