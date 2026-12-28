// Kaani seetu mundu pedda stambham: a big pillar lands in front of his seat.
import { HOLD, Wd, pillar, say, show, stadS } from './stadium.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => stadS(st, true), cam: [2.9, 9.6, 8.8], who: [['babai', .75, 3.0, [[0, 'happy up smile hips'], [1.42, 'shock up open HOLD +sweat']], { z: .8 }]], items: [{ o: pillar(1.25, 5.2, 'smug'), at: [-.65, 9.5, 1.3], mv: [[1.02, 1.42, [-.65, 2.7, 1.3], 'in']] }, say('BIG PILLAR!', 0, 5.8, 1.95, '#1c1612')], shake: [[1.42, .1]] });
}
