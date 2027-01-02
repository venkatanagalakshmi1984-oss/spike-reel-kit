// How do they stop those three dangers?
import { Wd, art, dangC, flatT, pk, qT, sayT, workT } from './coal.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.40 pop 1.50
  return art(stage, dur, { bg: g => flatT(g, '#e9dcff', '#8a63d2'), fg: (g, t) => { for (let i = 0; i < 3; i++) dangC(g, i, 200 + i * 340, 500 + Math.sin(t * 5 + i) * 10, 1.02 * pk(t, 0.20 + i * .16)); workT(g, 400, 1215, 520, t > 1.40 ? '-' : 'h', 'hips'); qT(g, 740, 900, 135, pk(t, 1.45) * (1 + .05 * Math.sin(t * 9))); }, items: [sayT('ఎలా ఆపుతారు?', 0, 5.5, 0.80, '#8338ec')] });
}
