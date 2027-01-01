// The pit there is more than 900 metres deep!
import { Wd, art, boom, ez, lerp, line, look, mineW, sayT, txtT } from './mine.js';
export async function build({ dur = 3.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.47 rush 1.17 boom 2.47
  return art(stage, dur, { fg: (g, t) => { const k = ez((t - 0.27) / 2.2), y = lerp(-150, 2560, k); look(g, 540, y, .95, () => { mineW(g, t, { lift: Math.max(120, y + 90) }); for (let i = 1; i <= 9; i++) { line(g, [[170, i * 300], [236, i * 300]], '#fff', 9); txtT(g, i * 100 + ' మీ', 104, i * 300, 54, '#fff'); } }); }, items: [sayT('900 మీటర్ల లోతు!', 0, 5.5, 0.97, '#e01b1b')], shake: [2.52] });
}
