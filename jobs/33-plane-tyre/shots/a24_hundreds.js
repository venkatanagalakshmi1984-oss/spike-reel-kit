// Okko tyre konni vandala saarlu digutundi: each tyre lands some hundreds of times.
import { Wd, clamp01, counter, runS, say, show, tyreGuy } from './ptyre.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(2.0, .9, '#14181c', '#8dff6a');
  return show(stage, dur, { set: st => runS(st), cam: [3.0, 9.6, 8.5], items: [{ o: tyreGuy(2.1, 'new', 'happy'), at: [0, 2.7, .5], hop: [.35, 6] }, { o: C, at: [0, 4.75, .9], pop: 0.97 }, say('HUNDREDS OF LANDINGS', 0, 5.8, 1.35, '#e01b1b', { z: 1.6 })], f: t => C.userData.set(Math.round(300 * clamp01((t - 0.97) / 1.4)) + '') });
}
