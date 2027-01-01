// Pushing from below lifts it hundreds of feet.
import { Wd, art, boreW, ez, lerp, line, look, motT, pk, rulT, sayT, spoutT, tickT } from './bore.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.57 pop 1.17 ding 2.07
  return art(stage, dur, { fg: (g, t) => look(g, 540, lerp(1500, 60, ez((t - 0.47) / 1.5)), 1.0, () => { const k = ez((t - 0.47) / 1.4), y = lerp(1590, -60, k); boreW(g, t, { hole: 1900, cas: 430, hw: 58, fill: 1560 }); line(g, [[540, -60], [540, 1600]], INK, 42); line(g, [[540, -60], [540, 1600]], '#f4f7f9', 28); line(g, [[540, y], [540, 1600]], '#2f8fd6', 24); motT(g, 540, 1590, 1, 'h'); rulT(g, 670); if (k > .97) { spoutT(g, t, 540, -60, 330, '#4aa3dd', .8, 40); } tickT(g, 860, -170, 90, pk(t, 2.07)); }), items: [sayT('కింద నుంచి తోస్తే...', 0, 5.5, 0.07, '#2f7fd0', { hide: 1.15 }), sayT('వందల అడుగులు పైకి!', 0, 5.5, 1.19, '#1f9d4d')] });
}
