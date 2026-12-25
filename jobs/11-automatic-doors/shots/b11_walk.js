// Manam door vaipu nadiste aa tarangaalu konchem maaripotaayi: walking closer squeezes the waves tight.
import { Wd, mall, pic, rr, say, show } from './doors.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const g1 = pic(900, 300, 3.4, g => { rr(g, 10, 10, 880, 280, 30, '#0b2a4a', '#1c1612', 16); g.beginPath(); for (let x = 40; x < 860; x += 4) g.lineTo(x, 150 + 80 * Math.sin(x / 34)); g.lineWidth = 16; g.strokeStyle = '#7dff9a'; g.stroke(); }), g2 = pic(900, 300, 3.4, g => { rr(g, 10, 10, 880, 280, 30, '#4a0b16', '#1c1612', 16); g.beginPath(); for (let x = 40; x < 860; x += 3) g.lineTo(x, 150 + 100 * Math.sin(x / 13)); g.lineWidth = 14; g.strokeStyle = '#ffd23c'; g.stroke(); }); const d = mall(stage, '');
  return show(stage, dur, { set: 'none', cam: [3.1, 9.8, 9], who: [['tata', -1.5, 2.6, 'happy up - ONE', { z: 1.7, mv: [[0, dur, .7]], bob: .12, f: 13 }]], items: [{ o: g1, at: [0, 5.1, 1.2], hide: 2.15 }, { o: g2, at: [0, 5.1, 1.2], pop: 2.15, jit: .03 }, say('CHANGED!', 0, 3.9, 2.25, '#ffd23c', { w: 2.4 })], shake: [2.15] });
}
