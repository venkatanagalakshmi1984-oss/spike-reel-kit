// Kiraanaa kotlo takkeda sarichesinattu: the shop scale is balanced with one more weight.
import { Wd, balance, clamp01, room, say, show, weight } from './cruise.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const B = balance(3.6);
  return show(stage, dur, { set: 'room', cam: [3.0, 9.8, 9], who: [['mama', -1.35, 1.9, 'dot up tache THINK', { z: 2.1 }]], items: [{ o: B, at: [.05, 3.2, 1.0] }, { o: weight(.8, '1'), at: [-1.5, 3.9, 1.15] }, { o: weight(.8, '1'), at: [1.65, 7, 1.15] }, say('BALANCE!', 0, 6.0, 1.73, '#ffd23c')], shake: [1.48], f: (t, { I }) => { const u = clamp01((t - 1.18) / .3), a = t < 1.48 ? .28 : .28 * Math.exp(-(t - 1.48) * 5) * Math.cos((t - 1.48) * 14); B.userData.tip(a); const [L, R] = B.userData.pans; I[1].g.position.set(L.position.x + .05, L.position.y + 3.2 - .02, 1.15); I[2].g.position.set(R.position.x + .05, R.position.y + 3.2 - .02 + (1 - u * u) * 3.4, 1.15); } });
}
