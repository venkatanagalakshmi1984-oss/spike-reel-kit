// No other road tunnel this long is this high!
import { Wd, art, at, cir, faceT, flatT, pk, poly, sayT, txtT } from './atal.js';
export async function build({ dur = 3.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.53 ding 2.83
  return art(stage, dur, { bg: g => flatT(g, '#ffe9a8', '#e08a3c'), fg: (g, t) => { const q = pk(t, 0.13); at(g, 540, 800, q, () => { g.beginPath(); g.moveTo(-320, 330); g.lineTo(-320, 0); g.arc(0, 0, 320, Math.PI, 0); g.lineTo(320, 330); g.closePath(); g.fillStyle = '#b9c2ca'; g.fill(); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.moveTo(-250, 330); g.lineTo(-250, 0); g.arc(0, 0, 250, Math.PI, 0); g.lineTo(250, 330); g.closePath(); g.fillStyle = '#26221f'; g.fill(); g.stroke(); poly(g, [[-200, 326], [-24, 40], [24, 40], [200, 326]], '#4a4f57', 9); for (let i = 0; i < 3; i++) poly(g, [[-5 - i * 3, 100 + i * 70], [5 + i * 3, 100 + i * 70], [9 + i * 4, 140 + i * 76], [-9 - i * 4, 140 + i * 76]], '#fff', 0); faceT(g, 0, -90, 100, 'h'); }); at(g, 830, 560, pk(t, 2.73), () => { for (const s of [-1, 1]) poly(g, [[s * 20, 60], [s * 90, 60], [s * 110, 250], [s * 60, 210], [s * 24, 250]], '#e01b1b', 12); cir(g, 0, 0, 130, '#ffd23c', 20); txtT(g, '1', 0, 10, 170, INK); }); }, items: [sayT('ఎత్తులో పొడవైన సొరంగం!', 0, 5.5, 1.03, '#e01b1b')] });
}
