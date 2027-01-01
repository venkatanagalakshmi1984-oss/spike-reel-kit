// In danger it shuts the hole tight.
import { SB, Wd, art, boom, bopT, ez, faceT, lerp, look, pk, sayT, seaW, tickT } from './seaoil.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.17 boom 1.67 ding 2.27
  return art(stage, dur, { fg: (g, t) => look(g, 540, 830, 1.75, () => { const s = t > 1.47 ? ez((t - 1.47) / .2) : 0; seaW(g, t, { riser: 905, hole: 1700, cas: 1690, cem: 1, up: s ? 905 : lerp(1000, 300, ez((t - 0.27) / 1)) }); bopT(g, 540, SB, .95, s); if (!s) { g.fillStyle = '#2a1d14'; g.fillRect(506, 585, 68, 316); } else { g.fillStyle = '#2a1d14'; g.fillRect(506, 792, 68, 110); faceT(g, 540, 940, 22, 's'); } tickT(g, 760, 960, 60, pk(t, 2.07)); }), items: [sayT('ప్రమాదం!', 0, 5.5, 0.17, '#e01b1b', { hide: 1.39 }), sayT('గట్టిగా మూసేస్తుంది!', 0, 5.5, 1.43, '#1f9d4d')], shake: [[0.27, .05], [1.67, .1]] });
}
