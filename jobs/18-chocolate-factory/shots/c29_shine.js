// Anduke adi merustundi: the chocolate shines like a mirror.
import { Wd, bar, flat, pic, say, show, star4 } from './choco.js';
export async function build({ dur = 1.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ff9d3c'], cam: [3.0, 9.6, 8.7], items: [{ o: bar(2.5, 'smug'), at: [0, 3.0, .4], sway: [.06, 5] }, { o: pic(300, 1000, .5, g => { const q = g.createLinearGradient(0, 0, 300, 0); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(.5, 'rgba(255,255,255,.8)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 300, 1000); }), at: [-1, 3.3, .8], rot: -.25, mv: [[0.60, 1.40, [1, 3.3, .8], 'lin']], hide: 1.40 }, ...[[-1.3, 4.7], [1.3, 4.5], [1.4, 2.6], [-1.4, 2.5]].map(([x, y], i) => ({ o: star4(.6), at: [x, y, 1], pop: 0.95 + i * .09, spin: 1.2 })), say('SHINY!', 0, 5.75, 1.00, '#e01b1b')] });
}
