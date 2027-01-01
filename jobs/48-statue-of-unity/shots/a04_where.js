// It is the Sardar Patel statue in Gujarat.
import { Wd, art, at, landT, line, pk, rr, sayT, statT, txtT } from './statue.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.67 pop 1.57
  return art(stage, dur, { bg: g => landT(g), fg: (g, t) => { statT(g, 400, 1190, .88); at(g, 840, 1190, pk(t, 0.62), () => { line(g, [[0, 0], [0, -330]], INK, 40); line(g, [[0, 0], [0, -330]], '#8a4a22', 22); rr(g, -190, -430, 380, 150, 20, '#1f9d4d', INK, 16); txtT(g, 'గుజరాత్', 0, -350, 84, '#fff'); }); }, items: [sayT('సర్దార్ పటేల్ విగ్రహం', 0, 5.5, 1.52, '#2f7fd0')] });
}
