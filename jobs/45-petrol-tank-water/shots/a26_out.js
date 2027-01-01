// If water is found it is pumped out from the bottom.
import { Wd, art, at, bunkW, clamp01, curvT, fallT, look, rr, sayT, txtT } from './fuel.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.53 rush 1.23
  return art(stage, dur, { fg: (g, t) => look(g, 560, 830, 1.02, () => { const k = clamp01((t - 1.23) / 1.7); bunkW(g, t, { lv: .8 - .12 * k, wt: 100 - 88 * k, open: 1 }); curvT(g, [[800, 1136], [800, 480], [800, 400, 900, 400], [960, 400, 960, 470]], '#1f9d4d', 26, 14); for (let i = 0; i < 10; i++) { const q = (i / 10 + t * .8) % 1; rr(g, 789, 1130 - q * 640, 22, 34, 11, '#8fd6fb', null); } at(g, 790, 470, .8, () => { rr(g, -90, -70, 180, 130, 24, '#ffb703', INK, 14); txtT(g, 'పంపు', 0, 0, 62, INK); }); rr(g, 890, 470, 150, 84, 10, '#8b939b', INK, 12); fallT(g, t, 962, 480, 520, 2, 14); }), items: [sayT('పంపుతో తోడేస్తారు', 0, 5.5, 1.23, '#2f7fd0')] });
}
