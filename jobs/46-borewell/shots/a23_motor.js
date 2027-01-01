// Step three: the motor goes into the water, not on top.
import { Wd, art, boom, boreW, crossT, ez, lerp, line, look, motT, pk, sayT, tagT } from './bore.js';
export async function build({ dur = 5.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.20 boom 2.40 whoosh 2.90
  return art(stage, dur, { fg: (g, t) => look(g, 540, lerp(-20, 1560, ez((t - 2.80) / .9)), 1.1, () => { boreW(g, t, { hole: 1900, cas: 430, hw: 58, fill: 1560 }); const y = lerp(-310, 1590, ez((t - 2.80) / 1.0)); line(g, [[540, Math.min(y, -60)], [540, y + 10]], INK, 30); line(g, [[540, Math.min(y, -60)], [540, y + 10]], '#e9eef2', 16); motT(g, 540, y, 1, 'h'); crossT(g, 700, -170, 90, pk(t, 2.30)); tagT(g, 'మోటార్', 790, 1660, 572, 1690, '#1f9d4d', pk(t, 3.80), 60); tagT(g, 'నీళ్ళ లోపల', 270, 1600, 516, 1620, '#2f7fd0', pk(t, 3.80), 54); }), items: [sayT('3. మోటార్ దింపడం', 0, 5.5, 0.20, '#e01b1b', { hide: 4.40 }), sayT('కిందే ఎందుకు?', 0, 5.5, 4.44, '#8338ec')] });
}
