// Step three: making flour!
import { Wd, arrT, art, at, boulT, ez, flatT, pk, powT, sayT, txtT } from './mine.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.23 pop 1.23
  return art(stage, dur, { bg: g => flatT(g, '#fff3d6', '#d9a35c'), fg: (g, t) => { boulT(g, 260, 840, .6, 'o', 20); arrT(g, 480, 840, 620, 840, '#e01b1b', 42, ez((t - 0.63) / .4)); at(g, 820, 960, pk(t, 0.93), () => powT(g, 0, 0, 380, 220, '#c3c9ce', 14)); txtT(g, 'రాయి', 260, 1060, 70, INK); if (t > 1.03) txtT(g, 'పిండి', 820, 1060, 70, INK); }, items: [sayT('3. పిండి చేయడం!', 0, 5.5, 0.23, '#e01b1b')] });
}
