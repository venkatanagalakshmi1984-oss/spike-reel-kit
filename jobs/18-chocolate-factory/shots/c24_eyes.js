// Maa chelli kallu lightla laagaa veligaayi: her eyes shine like two lamps.
import { Wd, flat, lightEyes, pic, say, show } from './choco.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#5a4fb0', '#1c1740'], cam: [3.0, 9.2, 8.2], who: [['lady', 0, 3.4, [[0, 'happy up smirk hips'], [2.08, 'shock up grin UP']], { z: 1.2 }]], items: [{ o: lightEyes(1.0), at: [0, 2.6, 1.8], pop: 2.13, pulse: [.08, 9] }, ...[-1, 1].map(s => ({ o: pic(600, 500, 1.6, g => { const q = g.createLinearGradient(s > 0 ? 0 : 600, 0, s > 0 ? 600 : 0, 0); q.addColorStop(0, 'rgba(255,245,150,.85)'); q.addColorStop(1, 'rgba(255,245,150,0)'); g.beginPath(); g.moveTo(s > 0 ? 0 : 600, 220); g.lineTo(s > 0 ? 600 : 0, 20); g.lineTo(s > 0 ? 600 : 0, 480); g.lineTo(s > 0 ? 0 : 600, 280); g.fillStyle = q; g.fill(); }), at: [s * 1.1, 2.6, 1.7], pop: 2.63 })), say('EYES LIKE LAMPS', 0, 5.45, 2.43, '#ffd23c')], shake: [2.13] });
}
