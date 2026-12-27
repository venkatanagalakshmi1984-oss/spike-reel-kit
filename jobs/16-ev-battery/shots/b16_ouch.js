// Paste arustundi, ammo naa nadum: the squeezed paste cries about its back.
import { Wd, faced, flat, pic, poly, say, show } from './ev.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const F = faced(pic(1000, 420, 3.5, g => { poly(g, [[60, 210], [40, 60, 260, 90], [500, 40, 760, 90], [980, 60, 940, 210], [970, 370, 740, 330], [500, 390, 250, 330], [30, 370, 60, 210]], '#23262c', 24); }), 'worry', 1.4);
  F.children.forEach(m => { if (m.userData.mood) { const w = pic(400, 300, 1.75, g => { g.beginPath(); g.ellipse(200, 150, 180, 120, 0, 0, 7); g.fillStyle = '#e9edf0'; g.fill(); }); w.position.z = .02; F.add(w); } });
  return show(stage, dur, { set: ['flat', '#ffd1c2', '#ff8a6b'], cam: [3.0, 9.4, 8.6], items: [{ o: F, at: [0, 3.0, .4], mood: [[0, 'worry'], [0.90, 'shout']], jit: .02 }, say('MY BACK!', 0, 5.2, 1.40, '#e01b1b')], shake: [0.90] });
}
