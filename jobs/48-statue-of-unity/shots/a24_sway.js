// If the statue sways right they pull left, and the sway dies down.
import { Wd, arrT, art, ez, landT, pk, sayT, statT, tickT, wgtT } from './statue.js';
export async function build({ dur = 4.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.63 rush 2.13 ding 3.63
  return art(stage, dur, { bg: g => landT(g), fg: (g, t) => { const d = t > 0.63 ? 1 - ez((t - 2.63) / 1) : 0, a = t < 1.53 ? ez((t - 0.63) / .4) : Math.cos((t - 1.53) * 4.6), r = .085 * d * a; statT(g, 540, 1190, .86, { core: 1, a: .22, r, in: () => { for (const s of [-1, 1]) wgtT(g, s * 84 - a * d * 62 * (t > 1.43 ? 1 : .2), -690, .95, s < 0 ? '#e01b1b' : '#2f7fd0'); } }); arrT(g, 740, 380, 960, 380, '#ffd23c', 44, t > 0.63 && t < 1.83 ? ez((t - 0.63) / .3) : 0); arrT(g, 320, 590, 110, 590, '#e01b1b', 44, t > 1.93 && t < 3.13 ? ez((t - 1.93) / .3) : 0); tickT(g, 860, 760, 110, pk(t, 3.63)); }, items: [sayT('కుడికి ఊగితే...', 0, 5.5, 0.53, '#c2410c', { hide: 1.93 }), sayT('ఎడమకి లాగుతాయి!', 0, 5.5, 1.97, '#e01b1b', { hide: 3.19 }), sayT('ఊగడం తగ్గింది!', 0, 5.5, 3.23, '#1f9d4d')] });
}
