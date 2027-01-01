// When there is too much water, ethanol and water join, leave the petrol and go down.
import { Wd, art, bunkW, clamp01, dropT, ez, lerp, look, pk, sayT, tagT } from './fuel.js';
export async function build({ dur = 6.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.40 pop 2.80 whoosh 4.80
  return art(stage, dur, { fg: (g, t) => look(g, 540, 940, 1.28, () => { const k = clamp01((t - 4.30) / 1.6); bunkW(g, t, { lv: .88, mx: 40 + 50 * k, no: 1, in: () => { for (let i = 0; i < 6; i++) { const j = ez((t - 2.30 - i * .08) / .5), q = clamp01((t - 4.30 - i * .15) / 1.0), x = 250 + i * 116, y = lerp(890 + (i % 2) * 70, 1110, q * q); if (q < 1) { dropT(g, x - lerp(36, 15, j), y, 24, '#35b27a', null, 5); dropT(g, x + lerp(36, 15, j), y, 24, '#3aa0ea', null, 5); } } } }); tagT(g, 'ఇథనాల్ + నీళ్ళు', 540, 1240, 540, 1110, '#1f9d4d', pk(t, 2.80), 58); }), items: [sayT('నీళ్ళు ఎక్కువైతే...', 0, 5.5, 0.10, '#2f7fd0', { hide: 3.66 }), sayT('పెట్రోల్‌ని వదిలేస్తాయి!', 0, 5.5, 3.70, '#e01b1b')] });
}
