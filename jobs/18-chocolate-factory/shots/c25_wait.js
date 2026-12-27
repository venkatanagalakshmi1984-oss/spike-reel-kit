// Aagu, inkaa avvaledu: the chocolate holds up a stop sign.
import { Wd, bar, flat, pic, poly, say, show, txt } from './choco.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd1c2', '#ff8a6b'], cam: [3.0, 9.6, 8.7], items: [{ o: bar(2.1, 'angry'), at: [-.75, 3.0, .5] }, { o: pic(600, 600, 1.7, g => { poly(g, [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4 + Math.PI / 8; return [300 + Math.cos(a) * 270, 300 + Math.sin(a) * 270]; }), '#e01b1b', 26); txt(g, 'WAIT', 300, 300, 150, '#fff', 440); }), at: [1.1, 3.8, .9], pop: 0.03, sway: [.1, 8] }, say('NOT READY YET', 0, 5.6, 0.88, '#8a6a44')], shake: [0.03] });
}
