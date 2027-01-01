// The wheel in front turns and scrapes the rock.
import { Wd, art, h1, pk, rr, sayT, tagT, wheelT } from './utrain.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.60 pop 1.10 rush 2.00
  return art(stage, dur, { bg: g => { g.fillStyle = '#f1ecd9'; g.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 90; i++) rr(g, h1(i) * 1080 - 50, h1(i + 9) * 1900, 50 + h1(i + 3) * 90, 14, 7, i % 2 ? '#dcd2b0' : '#fffdf4'); }, fg: (g, t) => { wheelT(g, 540, 790, 400, t * 1.6); for (let i = 0; i < 26; i++) { const q = (h1(i) + t * 1.3) % 1, a = h1(i + 7) * 6.28; rr(g, 540 + Math.cos(a) * 410 * (1 + q * .12), 790 + Math.sin(a) * 410 * (1 + q * .12) + q * q * 330, 30, 24, 8, '#d8cfb2', INK, 6); } tagT(g, 'తిరిగే చక్రం', 820, 1180, 700, 1000, '#fff', pk(t, 1.00), 62); }, items: [sayT('రాయిని గీకేస్తుంది!', 0, 5.5, 1.90, '#e01b1b')], shake: [[0.50, .03], [1.50, .03]] });
}
