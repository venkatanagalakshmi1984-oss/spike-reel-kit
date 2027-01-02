// Under the ground, three hundred and fifty metres deep...
import { Wd, art, boom, ez, lerp, line, look, sayT, txtT, worldT } from './coal.js';
export async function build({ dur = 3.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.33 rush 0.83 boom 2.43
  return art(stage, dur, { fg: (g, t) => { const k = ez((t - 0.13) / 2.3), y = lerp(-150, 1960, k); look(g, 540, y, .95, () => { worldT(g, t, Math.max(120, y + 150)); for (let i = 1; i <= 7; i++) { line(g, [[186, i * 300], [240, i * 300]], '#fff', 9); txtT(g, i * 50 + ' మీ', 84, i * 300, 46, '#fff'); } }); }, items: [sayT('350 మీటర్ల లోతు!', 0, 5.5, 0.89, '#2f7fd0')], shake: [2.43] });
}
