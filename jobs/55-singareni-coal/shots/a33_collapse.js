// There they let the roof fall on purpose!
import { FY, Wd, arrT, art, boom, clamp01, dustT, faceW, look, pk, sayT } from './coal.js';
export async function build({ dur = 2.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 1.70 boom 2.00
  return art(stage, dur, { fg: (g, t) => { look(g, 440, 800, 1, () => { const k = clamp01((t - 1.40) / .75); faceW(g, t, { fx: 1010, sx: 600, man: t > 1.50 ? 'h' : '-', back: k }); if (k < .2) for (let i = 0; i < 3; i++) arrT(g, 20 + i * 120, 620, 20 + i * 120, 760 + 14 * Math.sin(t * 9 + i), '#e01b1b', 30, pk(t, 0.40 + i * .1)); dustT(g, 130, FY - 40, (t - 1.85) / 1, 360); }, 800); }, items: [sayT('పైకప్పుని...', 0, 5.5, 0.30, '#4a4f57', { hide: 0.90 }), sayT('కావాలనే కూలనిస్తారు!', 0, 5.5, 0.94, '#e01b1b', { w: 3.05 })], shake: [[1.70, .12], [2.00, .1]] });
}
