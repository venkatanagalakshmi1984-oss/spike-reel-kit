// When they hit oil, its own pressure pushes it up in many places.
import { Wd, arrT, art, boom, ez, lerp, look, pk, rig, sayT, seaW, tickT } from './seaoil.js';
export async function build({ dur = 4.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.63 rush 2.33 ding 3.83
  return art(stage, dur, { fg: (g, t) => look(g, 540, lerp(1900, 40, ez((t - 2.23) / 1.5)), lerp(1.1, .9, ez((t - 2.23) / 1.5)), () => { seaW(g, t, { rig: 1, riser: 905, hole: 2120, cas: 1800, cem: 1, up: lerp(2060, -190, ez((t - 2.03) / 1.6)), rod: t < 0.93 ? lerp(2000, 2110, ez((t - 0.13) / .5)) : 0, bop: 1 }); if (t < 2.53) for (const s of [-1, 1]) for (const j of [0, 1]) arrT(g, 540 + s * (380 - j * 110), 2110 + j * 80, 540 + s * (150 - j * 20), 2090 + j * 60, '#e01b1b', 30, ez((t - 1.63) / .5)); tickT(g, 830, 190, 100, pk(t, 3.73)); }), items: [sayT('ఆయిల్ తగిలింది!', 0, 5.5, 0.23, '#e01b1b', { hide: 2.13 }), sayT('లోపలి ఒత్తిడే తోస్తుంది', 0, 5.5, 2.17, '#2f7fd0')], shake: [0.68] });
}
