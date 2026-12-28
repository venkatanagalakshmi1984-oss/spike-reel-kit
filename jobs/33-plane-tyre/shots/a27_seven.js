// Alaa edu saarla varaku: like that up to seven times.
import { Wd, clamp01, counter, flat, say, show, tyreGuy } from './ptyre.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(1.4, 1.1, '#14181c', '#ffd23c');
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.5, 8.5], items: [{ o: tyreGuy(2.2, 'new', 'smug'), at: [0, 2.5, .5], spin: -2 }, { o: C, at: [0, 4.5, .8] }, say('UP TO 7 TIMES!', 0, 5.75, 0.59, '#e01b1b')], f: t => C.userData.set(String(Math.max(1, Math.ceil(7 * clamp01((t - 0.03) / 1.1))))) });
}
