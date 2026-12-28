// Chinna rabbaru chakraalu okko notune bayatiki laagutaayi: rubber wheels pull one note at a time.
import { Wd, flat, noteS, rollG, say, show, stackN } from './cash.js';
export async function build({ dur = 3.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.8, 8.7], items: [{ o: stackN(1.8), at: [-.95, 2.5, .4] }, { o: rollG(1.3, 'happy'), at: [.15, 3.55, .8] }, { o: noteS(1.3), at: [-.7, 2.95, .6], mv: [[1.30, 2.60, [1.1, 2.95, .6]]] }, { o: rollG(1.1, 'happy', '#5a4252'), at: [.45, 2.3, .8] }, say('RUBBER WHEELS', 0, 5.6, 0.60, '#e01b1b', { hide: 1.25 }), say('ONE BY ONE', 0, 5.6, 1.30, '#1f9d4d')], f: (t, { I }) => { I[1].g.rotation.z = .12 * Math.sin(t * 9); I[3].g.rotation.z = -.12 * Math.sin(t * 9); } });
}
