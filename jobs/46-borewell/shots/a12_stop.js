// It goes down to the hard rock and stops the soil.
import { Wd, arrT, art, boom, boreW, crossT, ez, look, pk, sayT, tagT } from './bore.js';
export async function build({ dur = 3.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.63 boom 2.23
  return art(stage, dur, { fg: (g, t) => look(g, 540, 250, 1.45, () => { boreW(g, t, { hole: 420, hw: 62, cas: 430 }); const j = t > 2.13 ? Math.abs(Math.sin((t - 2.13) * 7)) * 14 : 0; for (const q of [-1, 1]) arrT(g, 540 + q * 290, 210, 540 + q * (92 + j), 210, '#e01b1b', 26, ez((t - 1.83) / .4)); tagT(g, 'గట్టి రాయి', 540, 515, null, null, '#4a4f57', pk(t, 0.33), 52); tagT(g, 'మట్టి', 790, 90, null, null, '#8a6a44', pk(t, 1.83), 48); crossT(g, 660, 300, 34, pk(t, 2.23)); crossT(g, 420, 300, 34, pk(t, 2.23)); }), items: [sayT('మట్టిని ఆపేస్తుంది', 0, 5.5, 1.83, '#e01b1b')], shake: [2.23] });
}
