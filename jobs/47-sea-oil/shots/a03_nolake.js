// First one truth: there is no oil lake under the sea.
import { Wd, art, boom, crossT, ez, lerp, look, pk, sayT, seaW } from './seaoil.js';
export async function build({ dur = 3.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.23 pop 1.23 boom 2.83
  return art(stage, dur, { fg: (g, t) => { look(g, 540, lerp(1500, 2060, ez((t - 0.83) / 1.2)), .82, () => seaW(g, t, { lake: 1 })); crossT(g, 540, 830, 190, pk(t, 2.83)); }, items: [sayT('ఒక నిజం!', 0, 5.5, 0.23, '#8338ec', { hide: 2.18 }), sayT('ఆయిల్ చెరువు ఉండదు!', 0, 5.5, 2.23, '#e01b1b')], shake: [2.88] });
}
