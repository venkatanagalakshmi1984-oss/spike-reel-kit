// The answer: steel bolts!
import { Wd, art, at, boltT, boom, faceT, flatT, pk, sayT } from './coal.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.47 pop 1.37 ding 1.67
  return art(stage, dur, { bg: g => flatT(g, '#d8f3ff', '#4b9fd8'), fg: (g, t) => { for (const [i, x] of [[0, 250], [1, 830], [2, 540]]) { const k = pk(t, [1.33, 1.53, 0.33][i]), z = i === 2 ? 1 : .72; at(g, x, i === 2 ? 1110 : 1080, k * z, () => { boltT(g, 0, 0, 700, 1, 84); faceT(g, 0, -330, 62, 'h'); }, [-.16, .16, 0][i]); } }, items: [sayT('జవాబు: ఉక్కు బోల్టులు!', 0, 5.5, 1.17, '#1f9d4d')], shake: [[0.47, .05]] });
}
