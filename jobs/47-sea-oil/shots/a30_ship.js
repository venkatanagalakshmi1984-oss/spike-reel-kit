// Then it goes to the shore in ships.
import { Wd, art, cloudT, ez, lerp, poly, rigS, rr, sayT, shipT, skyT, wavT } from './seaoil.js';
export async function build({ dur = 2.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.43
  return art(stage, dur, { bg: g => { skyT(g, 900, '#58b6f4', '#fff0c8'); cloudT(g, 260, 420, 1.1); cloudT(g, 800, 360, 1); }, fg: (g, t) => { g.save(); g.translate(40, 880); g.scale(.3, .3); rigS(g, t, { deep: 300 }); g.restore(); poly(g, [[860, 900], [930, 780], [1120, 760], [1120, 1200], [820, 1200]], '#d8b06a', 14); for (const X of [960, 1040]) rr(g, X, 660, 66, 110, 8, '#fff', INK, 11); wavT(g, 0, 1080, 900, t, '#2f8fd6', 1100, 16); shipT(g, lerp(330, 620, ez((t - 0.13) / 2)), 900 + Math.sin(t * 3) * 8, .9, '#e63946', { tank: 1 }); wavT(g, 0, 1080, 945, t + 1, '#2380c4', 1100, 14); }, items: [sayT('ఓడల్లో ఒడ్డుకి', 0, 5.5, 0.33, '#2f7fd0')] });
}
