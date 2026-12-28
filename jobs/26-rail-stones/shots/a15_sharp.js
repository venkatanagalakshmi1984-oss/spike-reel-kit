// Anduke padunaina moolalu unna kankara: that is why stones with sharp corners.
import { Wd, flat, say, show, starP, stoneG } from './rail.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff7a1a'], cam: [3.0, 9.5, 8.4], items: [{ o: stoneG(3.0, 'smug', 3), at: [0, 2.8, .5], sway: [.05, 5] }, ...[[-1.3, 3.9], [1.35, 3.6], [-1.2, 1.7], [1.2, 1.7]].map(([x, y], i) => ({ o: starP(.55), at: [x, y, .9], pop: 0.87 + i * .1, spin: 1.5 })), say('SHARP CORNERS', 0, 5.65, 0.87, '#e01b1b')], shake: [0.92] });
}
