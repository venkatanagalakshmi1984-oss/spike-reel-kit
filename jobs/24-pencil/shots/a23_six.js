// Chaalaa pencillaki aaru vaipulu enduku: why do many pencils have six sides.
import { Wd, cir, flat, hexE, pic, say, show, txt } from './pencil.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.6, 8.5], items: [{ o: hexE(2.5), at: [0, 3.4, .5], pop: 0.27, sway: [.08, 5] }, ...[0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3 + Math.PI / 6; return { o: pic(200, 200, .5, g => { cir(g, 100, 100, 84, '#e01b1b', 16); txt(g, String(i + 1), 100, 108, 120, '#fff'); }), at: [Math.cos(a) * 1.5, 3.4 + Math.sin(a) * 1.45, .8], pop: 1.27 + i * .08 }; }), say('WHY SIX SIDES?', 0, 5.75, 1.36, '#2f7fd0')] });
}
