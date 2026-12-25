// Pumpulato bayatiki todestaaru: a green pump sucks up the water and shoots it out.
import { Wd, clamp01, flow, ground, pit, pump, say, show, slot, villain } from './park.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const p = pit(3.0, '#c9b190'); scene.add(p); p.userData.set(3.6); const W = slot(3.0, '#58b9f5'); scene.add(W); const H = slot(.24, '#e63946', -.6); scene.add(H); const f = flow(scene, 80, '#58b9f5', .1, .3);
  return show(stage, dur, { set: 'none', cam: [3.3, 10, 9.2], items: [{ o: pump(1.7, 'happy'), at: [0, 5.2, -.4], jit: .02 }, { o: villain(1.3, 'worry'), at: [-.8, 1.9, -.7], mv: [[0, dur, [-.8, 1.2, -.7]]] }, say('OUT!', 1.2, 6.2, 0.60, '#ffd23c', { w: 1.5 })], f: t => { W.userData.fill(0, .8, 2.3 - .8 * clamp01(t / dur)); H.userData.fill(0, 1.0, 4.6); f(t, t > .2 ? 1 : 0, [.5, 5.4, -.2], [2.8, 4.6, -.2], .5, .3, 1.5); } });
}
