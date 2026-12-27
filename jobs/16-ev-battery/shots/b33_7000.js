// Konni carlalo edu velaki paigaa cells untaayi: the counter runs past seven thousand cells.
import { Wd, cir, clamp01, counter, flat, pic, say, show } from './ev.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(3.2, 1.2, '#14181c', '#8dff6a');
  return show(stage, dur, { set: ['flat', '#2b3a67', '#0f1630'], cam: [3.2, 10, 9], items: [...Array.from({ length: 40 }, (_, i) => ({ o: pic(200, 200, .42, g => { cir(g, 100, 100, 88, '#3ddc84', 16); cir(g, 100, 100, 34, '#ffb703', 9); }), at: [(i % 8 - 3.5) * .46, 3.6 - Math.floor(i / 8) * .46, .3], pop: 0.05 + i * .025 })), { o: C, at: [0, 4.85, .8] }, say('CELLS IN SOME CARS', 0, 5.95, 0.20, '#ffd23c', { w: 3.6 })], shake: [1.80], f: t => C.userData.set(String(t > 1.70 ? '7000+' : Math.round(7000 * Math.pow(clamp01((t - 0.10) / 1.6), 1.4)))) });
}
