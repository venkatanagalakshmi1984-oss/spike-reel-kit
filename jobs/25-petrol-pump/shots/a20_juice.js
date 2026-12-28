// Juice taagetappudu straw chivara velito moosi peelchandi: when you drink juice, close the straw with a finger and suck.
import { REACH, Wd, finger2, homeS, juiceG, say, show } from './pump.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.7, 8.6], who: [['guy', -.95, 3.0, [[0, 'happy up smile REACH'], [2.17, 'wide up o REACH']], { z: 1.1 }]], items: [{ o: juiceG(1.5), at: [.85, 2.4, .8] }, { o: finger2(.75), at: [.92, 6.6, 1.1], mv: [[1.47, 1.87, [.92, 4.02, 1.1], 'in']] }, say('TRY THIS', 0, 5.7, 0.27, '#2f7fd0', { hide: 1.67 }), say('CLOSE THE STRAW', 0, 5.7, 1.72, '#e01b1b')], shake: [1.89] });
}
