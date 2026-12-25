// Chalikaalamlo sweater meeda sweater vesukunnattu: Taatayya gets rounder with every sweater.
import { Wd, dots, h1, say, show, yard } from './tyre.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const D = dots(scene, 60, { r: .06, color: '#ffffff', glow: .2 });
  return show(stage, dur, { set: 'yard', cam: [2.7, 9.6, 8.8], who: [['tata', 0, 3.3, [[0, 'half worried - hips shirt:#f6f1e2'], [0.67, 'dot up - hips shirt:#e63946'], [1.27, 'dot up - shrug shirt:#2f7fd0'], [1.72, 'happy up - shrug shirt:#ffb703']], { bob: .05 }]], items: [say('+1 SWEATER', 0, 5.2, 0.72)], f: (t, { A }) => { const k = t > 1.72 ? 1.75 : t > 1.27 ? 1.45 : t > 0.67 ? 1.2 : 1; A[0].card.scale.x = k; for (let i = 0; i < 60; i++) { const u = (h1(i) + t * .3) % 1; D.put(i, (h1(i + 3) - .5) * 5.4, 7 - u * 7, 1.9 + h1(i + 7), 1); } } });
}
