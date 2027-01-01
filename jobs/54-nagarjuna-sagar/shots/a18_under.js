// And if a little water gets under the wall? It tries to lift it!
import { Wd, arrT, art, boom, dam, ez, faceT, lerp, line, look, pk, sayT, sideT, stonesT, tagT } from './sagar.js';
export async function build({ dur = 4.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 1.37 pop 2.57 boom 3.77
  return art(stage, dur, { fg: (g, t) => { const u = ez((t - 3.27) / .4); look(g, 690, 940, 1.35, () => { sideT(g, t, { dam: 0 }); g.save(); g.translate(0, -12 * u + Math.sin(t * 20) * 2 * u); stonesT(g, [[540, 1130], [548, 420], [640, 420], [664, 560], [900, 1130]], 3); faceT(g, 690, 900, 76, u > .3 ? 'o' : '-'); g.restore(); const k = ez((t - 1.17) / 1); line(g, [[500, 1140], [lerp(500, 890, k), 1140]], INK, 42); line(g, [[500, 1140], [lerp(500, 890, k), 1140]], '#3aa0ea', 26); for (let i = 0; i < 4; i++) arrT(g, 585 + i * 84, 1130, 585 + i * 84, 1010 + 14 * Math.sin(t * 9 + i), '#ffd23c', 26, ez((t - 3.07 - i * .07) / .3)); }, 760); tagT(g, 'నీళ్ళు దూరాయి', 300, 1160, 390, 1040, '#2f7fd0', pk(t, 1.67), 56); }, items: [sayT('నీళ్ళు కిందకి దూరితే?', 0, 5.5, 0.97, '#8338ec', { hide: 3.07 }), sayT('పైకి ఎత్తాలని చూస్తాయి!', 0, 5.5, 3.11, '#e01b1b')] });
}
