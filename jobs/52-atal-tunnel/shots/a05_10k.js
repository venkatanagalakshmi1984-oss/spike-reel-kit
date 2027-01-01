// It is ten thousand feet up!
import { Wd, art, at, boom, ez, lerp, line, mountT, pk, rr, sayT, snowT, tagT, txtT } from './atal.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.20 boom 1.10
  return art(stage, dur, { bg: g => mountT(g), fg: (g, t) => { const k = ez((t - 0.10) / .9), y = lerp(1560, 1090, k); g.fillStyle = 'rgba(0,0,0,.001)'; line(g, [[150, 1560], [150, y]], INK, 32); line(g, [[150, 1560], [150, y]], '#ffd23c', 16); for (const Y of [1560, y]) line(g, [[100, Y], [200, Y]], INK, 20); at(g, 560, 780, pk(t, 0.40), () => { rr(g, -330, -120, 660, 230, 44, '#fff', INK, 16); txtT(g, '10,000', 0, -34, 150, '#e01b1b'); txtT(g, 'అడుగుల ఎత్తు', 0, 64, 66, INK); }); tagT(g, 'సముద్ర మట్టం', 420, 1560, 160, 1560, '#2f7fd0', pk(t, 0.30), 54); snowT(g, t, 26); }, items: [sayT('ఎంత ఎత్తు?', 0, 5.5, 0.10, '#8338ec')], shake: [1.15] });
}
