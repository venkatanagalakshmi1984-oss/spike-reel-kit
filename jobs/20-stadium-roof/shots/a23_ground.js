// Konnichotla cables kinde kalipi: cables are joined low down first.
import { REACH, Wd, pic, say, show, yard } from './stadium.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.8, 9.8, 8.8], who: [['engineer', -1.15, 2.7, 'happy up smile REACH', { z: .9 }], ['worker', 1.15, 2.7, 'happy up grin hips', { z: .9 }]], items: [{ o: pic(1200, 420, 3.2, g => { g.save(); g.translate(600, 210); g.scale(1, .32); for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10; g.beginPath(); g.moveTo(Math.cos(a) * 200, Math.sin(a) * 200); g.lineTo(Math.cos(a) * 520, Math.sin(a) * 520); g.lineWidth = 26; g.strokeStyle = '#1c1612'; g.stroke(); g.lineWidth = 12; g.strokeStyle = '#cfd8e0'; g.stroke(); } for (const [r, c] of [[520, '#e63946'], [200, '#ffd23c']]) { g.beginPath(); g.arc(0, 0, r, 0, 7); g.lineWidth = 76; g.strokeStyle = '#1c1612'; g.stroke(); g.lineWidth = 44; g.strokeStyle = c; g.stroke(); } g.restore(); }), at: [0, .95, 1.4], pop: 0.50 }, say('JOINED LOW DOWN', 0, 5.6, 0.60, '#2f7fd0')] });
}
