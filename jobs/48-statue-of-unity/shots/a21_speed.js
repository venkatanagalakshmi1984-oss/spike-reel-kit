// So it is designed to stand a wind of 180 kilometres an hour.
import { Wd, art, at, boom, cir, ez, landT, lerp, pk, poly, sayT, statT, tickT, txtT, windT } from './statue.js';
export async function build({ dur = 5.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.93 boom 2.33 ding 4.93
  return art(stage, dur, { bg: g => landT(g), fg: (g, t) => { const d = t > 3.83; statT(g, 760, 1190, .88, { r: d ? 0 : .01 * Math.sin(t * 9) }); if (!d) windT(g, t, 1.2, 900, 1150, 4, -200, 640); const k = ez((t - 0.73) / 1.6), A = lerp(-2.3, 2.02, k); at(g, 300, 690, 1, () => { cir(g, 0, 0, 220, '#fff', 22); g.beginPath(); g.arc(0, 0, 180, .1 * Math.PI, .25 * Math.PI); g.lineWidth = 34; g.strokeStyle = '#e01b1b'; g.stroke(); g.beginPath(); g.arc(0, 0, 180, .75 * Math.PI, 2.1 * Math.PI); g.lineWidth = 34; g.strokeStyle = '#1f9d4d'; g.stroke(); at(g, 0, 0, 1, () => poly(g, [[-15, 0], [0, -160], [15, 0]], '#e01b1b', 8), A); cir(g, 0, 0, 26, INK, 0); txtT(g, String(Math.round(180 * k)), 0, 104, 82, INK); txtT(g, 'కి.మీ', 0, 168, 46, INK); }); tickT(g, 300, 1060, 110, pk(t, 4.83)); }, items: [sayT('గంటకి 180 కి.మీ గాలి!', 0, 5.5, 0.93, '#e01b1b', { hide: 3.33 }), sayT('అయినా తట్టుకుంటుంది!', 0, 5.5, 3.37, '#1f9d4d')], shake: [2.33] });
}
