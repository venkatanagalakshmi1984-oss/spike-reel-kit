// Pump tanantata taane aagipoyindi: the pump stopped all by itself.
import { HOLD, Wd, dispP, flat, say, show, stationS } from './pump.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => stationS(st), cam: [2.9, 9.4, 8.4], who: [['babai', -1.0, 3.1, [[0, 'dot up flat hips'], [0.63, 'wide up open HOLD']], { z: 1.2 }]], items: [{ o: dispP(1.7, 'smug', 'FULL'), at: [.8, 2.6, .6], jit: .008 }, say('STOPPED BY ITSELF!', 0, 5.65, 0.73, '#e01b1b')], shake: [0.13] });
}
