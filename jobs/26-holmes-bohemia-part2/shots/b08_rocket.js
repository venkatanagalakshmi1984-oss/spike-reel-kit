// Watson jebulo oka smoke rocket: Watson hides a smoke rocket.
import { REACH, Wd, flat, london, rocketP, say, show } from './holmes.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => london(st), cam: [2.9, 9.6, 8.5], who: [['watson', -.8, 3.2, [[0, 'dot up flat'], [1.25, 'wide worried wavy REACH +sweat']], { z: 1.0 }]], items: [{ o: rocketP(1.05), at: [.2, 1.6, .9], mv: [[1.25, 1.57, [.95, 3.5, 1.4], 'out']], sway: [.08, 9] }, say('SMOKE ROCKET!', 0, 5.55, 1.55, '#e01b1b')] });
}
