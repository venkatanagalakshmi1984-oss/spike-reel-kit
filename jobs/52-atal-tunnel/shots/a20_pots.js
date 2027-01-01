// That is six water pots every second!
import { Wd, art, pk, potT, roomT, rr, sayT } from './atal.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.57 pop 1.72 pop 1.87 pop 2.02 pop 2.17 pop 2.32
  return art(stage, dur, { bg: g => roomT(g, '#ffe3b8', 1180), fg: (g, t) => { rr(g, 70, 796, 940, 34, 6, '#8a5a2e', INK, 13); for (let i = 0; i < 6; i++) potT(g, 240 + (i % 3) * 300, 700 + Math.floor(i / 3) * 370, 1.15 * pk(t, 1.52 + i * .14), i % 2 ? '#d99a5a' : '#c9d2da'); }, items: [sayT('ప్రతి సెకనుకీ 6 బిందెలు!', 0, 5.5, 0.77, '#e01b1b')] });
}
