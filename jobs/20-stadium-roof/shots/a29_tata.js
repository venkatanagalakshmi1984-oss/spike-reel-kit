// Idi vinna taatayya cycle chakramto pandiri vesaadu: Taatayya builds a shed roof with a wheel.
import { TATA, Wd, say, shed, show, wheelP, yard } from './stadium.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.8, 9.8, 8.8], who: [['tata', -1.0, 2.9, [[0, 'happy smug - THINK'], [2.27, 'happy up - OPEN']], { z: 1.3 }]], items: [{ o: wheelP(1.3, 'none'), at: [.75, 3.2, .8], pop: 1.37, hide: 2.22, spin: 3 }, { o: shed(2.6), at: [.65, 1.75, .5], pop: 2.27 }, say('ENGINEER TATA', 0, 5.6, 1.47, '#8338ec')], shake: [2.37] });
}
