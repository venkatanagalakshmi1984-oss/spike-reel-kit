// Jack lato laagutaaru mellagaa lift laagaa lestundi: jacks pull and it rises like a lift.
import { Wd, arrow2, flat, jack, pic, say, show } from './stadium.js';
export async function build({ dur = 3.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = pic(1200, 420, 3.0, g => { g.save(); g.translate(600, 210); g.scale(1, .32); for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10; g.beginPath(); g.moveTo(Math.cos(a) * 200, Math.sin(a) * 200); g.lineTo(Math.cos(a) * 520, Math.sin(a) * 520); g.lineWidth = 26; g.strokeStyle = '#1c1612'; g.stroke(); g.lineWidth = 12; g.strokeStyle = '#cfd8e0'; g.stroke(); } for (const [r, c] of [[520, '#e63946'], [200, '#ffd23c']]) { g.beginPath(); g.arc(0, 0, r, 0, 7); g.lineWidth = 76; g.strokeStyle = '#1c1612'; g.stroke(); g.lineWidth = 44; g.strokeStyle = c; g.stroke(); } g.restore(); });
  return show(stage, dur, { set: ['flat', '#cfeeff', '#6fb7e6'], cam: [3.0, 9.8, 8.8], items: [{ o: G, at: [0, 2.3, .8], mv: [[0.53, 2.93, [0, 4.4, .8]]] }, { o: jack(1.15, 'happy'), at: [-1.25, 2.55, 1.0], hop: [.06, 12] }, { o: jack(1.15, 'happy'), at: [1.25, 2.55, 1.0], hop: [.06, 12] }, { o: arrow2(1.1, '#1f9d4d'), at: [0, 2.7, .9], rot: Math.PI / 2, pop: 1.63, bob: [.12, 9] }, say('JACKS PULL', 0, 5.75, 0.05, '#e01b1b', { hide: 1.98 }), say('LIKE A LIFT!', 0, 5.75, 2.01, '#1f9d4d')] });
}
