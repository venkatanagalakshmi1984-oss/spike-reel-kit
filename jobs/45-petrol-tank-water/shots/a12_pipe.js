// The pipe that draws petrol ends a little above the bottom.
import { Wd, arrT, art, bunkW, ez, lerp, line, look, pk, sayT, tagT } from './fuel.js';
export async function build({ dur = 3.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.93 pop 2.13
  return art(stage, dur, { fg: (g, t) => look(g, lerp(420, 370, ez((t - 1.03) / 1)), lerp(880, 1050, ez((t - 1.03) / 1)), lerp(1.2, 1.9, ez((t - 1.03) / 1)), () => { bunkW(g, t, { lv: .8, wt: 40, suck: '#ffb31a' }); tagT(g, 'లాగే పైపు', 500, 960, 322, 960, '#fff', pk(t, 0.93), 40); if (t > 2.13) { const k = ez((t - 2.13) / .4); line(g, [[250, 1072], [420, 1072]], '#e01b1b', 7); arrT(g, 390, 1100, 390, 1074, '#e01b1b', 11, k); arrT(g, 390, 1112, 390, 1144, '#e01b1b', 11, k); tagT(g, 'కొంచెం ఖాళీ', 518, 1110, 404, 1110, '#e01b1b', pk(t, 2.23), 36); } }), items: [sayT('పైపు కొంచెం పైన ఉంటుంది', 0, 5.5, 1.43, '#1f9d4d')] });
}
