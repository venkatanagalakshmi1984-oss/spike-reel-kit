// Anduke modati konda annitikante ettu: so the first hill is the tallest of all.
import { Wd, arrow2, hillPts, numB, parkS, say, show, trackG } from './coaster.js';
export async function build({ dur = 3.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = trackG(hillPts(), { cw: .5 });
  return show(stage, dur, { set: st => parkS(st), cam: [2.8, 10.3, 9.0], items: [{ o: G, at: [.1, 2.1, .4] }, { o: arrow2(1.0, '#1f9d4d'), at: [-1.45, 4.0, .9], rot: Math.PI / 2, pop: 2.93, bob: [.12, 8] }, { o: numB('1', .6, '#ffd23c'), at: [-.95, 3.4, .8], pop: 0.93 }, { o: numB('2', .6), at: [.65, 2.9, .8], pop: 1.83 }, { o: numB('3', .6), at: [1.8, 2.45, .8], pop: 2.23 }, say('THE FIRST HILL', 0, 5.95, 0.91, '#2f7fd0', { hide: 2.43 }), say('IS THE TALLEST!', 0, 5.95, 2.48, '#e01b1b')], f: t => G.userData.set(.2 + t * .75) });
}
