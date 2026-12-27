// Maavayyaa, dorikipoyaav: Maavayya in a bright spotlight with hands up.
import { Wd, flat, pic, say, show } from './plate.js';
export async function build({ dur = 1.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#5a4fb0', '#1c1740'], cam: [2.9, 9.2, 8.3], who: [['mama', 0, 3.1, [[0, 'wide worried wavy hips +sweat'], [0.95, 'shock worried shout UP +sweat']], { z: 1.3 }]], items: [{ o: pic(900, 1300, 4.4, g => { const q = g.createLinearGradient(0, 0, 0, 1300); q.addColorStop(0, 'rgba(255,245,170,.75)'); q.addColorStop(1, 'rgba(255,245,170,.15)'); g.beginPath(); g.moveTo(400, 0); g.lineTo(500, 0); g.lineTo(880, 1300); g.lineTo(20, 1300); g.fillStyle = q; g.fill(); }), at: [0, 3.7, .4] }, say('CAUGHT!', 0, 5.4, 0.98, '#e01b1b')], shake: [[0.98, .1]] });
}
