// The bus pulls to one side, we bend to the other.
import { Wd, arrT, art, busIn, ez, sayT, tagT } from './statue.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.63 whoosh 1.93
  return art(stage, dur, { fg: (g, t) => { const k = ez((t - 1.53) / .4), j = ez((t - 0.53) / .3); busIn(g, t, .2 * j - .42 * k, 1.5, k > .5 ? 'h' : 'o'); arrT(g, 620, 1070, 960, 1070, '#ffd23c', 40, j); arrT(g, 430, 480, 130, 480, '#e01b1b', 40, k); tagT(g, 'బస్సు', 850, 980, null, null, '#fff', j, 54); tagT(g, 'మనం', 200, 590, null, null, '#fff', k, 54); }, items: [sayT('బస్సు ఒక వైపు...', 0, 5.5, 0.23, '#c2410c', { hide: 1.49 }), sayT('మనం రెండో వైపు!', 0, 5.5, 1.53, '#1f9d4d')], shake: [0.58] });
}
