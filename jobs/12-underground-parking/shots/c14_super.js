// Chooddaaniki burada, pani maatram super: looks: mud; work: super.
import { Wd, burst, cir, faced, flat, line, pic, say, show } from './park.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = burst(scene, 70, '#ffe14a', .09);
  return show(stage, dur, { set: ['flat', '#ffe3ef', '#ff9dc0'], cam: [3.1, 9.6, 8.8], items: [{ o: faced(pic(900, 640, 3.4, g => { g.beginPath(); g.ellipse(450, 420, 420, 180, 0, 0, 7); g.fillStyle = '#8a6a44'; g.fill(); g.lineWidth = 20; g.strokeStyle = '#1c1612'; g.stroke(); g.beginPath(); g.ellipse(450, 400, 340, 128, 0, 0, 7); g.fillStyle = '#a5835a'; g.fill(); for (const [x, y, q] of [[120, 130, 40], [250, 70, 26], [640, 90, 44], [790, 170, 28], [430, 130, 22]]) cir(g, x, y, q, '#8a6a44', 14); line(g, [[180, 400], [230, 330, 330, 316]], 'rgba(255,255,255,.4)', 14); }), 'happy', 1.5, 0, -.2), at: [0, 2.8, .4], hop: [.12, 9] }, say('LOOK: MUD', 0, 5.8, 0.07, '#8a6a44', { w: 2.8 }), say('WORK: SUPER!', 0, 4.8, 1.42, '#1f9d4d', { w: 3 })], f: t => b(t, 1.92, [0, 4, 1], 3) });
}
