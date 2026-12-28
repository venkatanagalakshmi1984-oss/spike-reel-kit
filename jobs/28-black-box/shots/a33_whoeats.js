// Jantikalu evaru tintunnaaro telustaa: I will find out who eats the jantikalu.
import { WHO, Wd, flat, jantP, say, show } from './bbox.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const B = [5, 3, 1].map(n => jantP(2.6, n));
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.6, 8.5], who: [['tata', -1.05, 2.9, 'dot angry - THINK', { z: 1.0 }]], items: [...B.map((o, i) => ({ o, at: [.6, 2.6, .8] })), say('WHO EATS THEM?', 0, 5.65, 0.83, '#e01b1b')], f: (t, { I }) => { const k = t > 2.03 ? 2 : t > 1.13 ? 1 : 0; [0, 1, 2].forEach(i => { I[i].g.visible = i === k; }); } });
}
