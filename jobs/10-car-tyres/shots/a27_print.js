// Achulo unna geetalanni tyre meeda padataayi: the stamp comes down and leaves the line pattern on the rubber.
import { Wd, factory, say, show, stamp, treadBlock } from './tyre.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'factory', cam: [3.1, 9.8, 8.8], items: [{ o: treadBlock(3.7, 'plain'), at: [0, 2.4, .2], hide: 1.30 }, { o: treadBlock(3.7, 'lines'), at: [0, 2.4, .2], pop: 1.30 }, { o: stamp(4.0), at: [0, 5.2, .5], mv: [[0.90, 1.30, [0, 3.45, .5], 'in'], [1.60, 2.00, [0, 5.2, .5]]] }, say('LINES!', 0, 3.9, 1.90, '#ffd23c')], shake: [[1.30, .1]] });
}
