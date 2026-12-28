// Paina kotta rabbaru vesi mallee duty ki pampistaaru: they put new rubber on top and send it back to duty.
import { TOP, Wd, flat, say, show, starP, treadS, tyreGuy } from './ptyre.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.6, 8.4], items: [{ o: tyreGuy(2.3, 'smooth', 'happy'), at: [0, 2.7, .5], hide: 0.98 }, { o: treadS(2.8), at: [0, 6.6, .8], mv: [[0.23, 0.93, [0, 3.8, .8], 'in']], hide: 0.98 }, { o: tyreGuy(2.5, 'new', 'happy'), at: [0, 2.7, .5], pop: 0.98, hop: [.08, 9] }, ...[[-1.4, 4.2], [1.4, 4.1]].map(([x, y], i) => ({ o: starP(.6), at: [x, y, .8], pop: 1.08 + i * .1, spin: 1.5 })), say('NEW RUBBER ON TOP', 0, 5.7, 0.39, '#1f9d4d', { z: 1.6, hide: 1.33 }), say('BACK TO DUTY!', 0, 5.7, 1.37, '#e01b1b', { z: 1.6 })], shake: [0.98] });
}
