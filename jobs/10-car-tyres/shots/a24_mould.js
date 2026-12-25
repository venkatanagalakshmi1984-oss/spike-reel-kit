// Anduke daanni vedi achulo petti nokkutaaru: the two halves of a hot mould slam shut round the tyre.
import { Wd, clamp01, factory, mould, say, show, steam, tyreGuy } from './tyre.js';
export async function build({ dur = 3.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const s = steam(scene, 40, '#ffffff', .6); const m = mould(4.0);
  return show(stage, dur, { set: ['factory', '#d9b9a5'], cam: [3.2, 10.2, 9], items: [{ o: tyreGuy(2.6, 'smooth', 'worry'), at: [0, 3.3, 0], jit: .02 }, { o: m, at: [0, 3.3, .3] }, say('HOT!', 0, 6.0, 1.10, '#e01b1b')], shake: [[2.25, .1]], f: t => { m.userData.close(Math.pow(clamp01((t - 1.60) / (2.20 - 1.60)), 2)); s(t, t > 2.20 ? 1 : .2, 0, 4.9, 1, 1.6, 1.8); } });
}
