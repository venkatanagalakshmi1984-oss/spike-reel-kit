// About fifty kilometres long; thirty eight of them under the sea!
import { Wd, arrT, art, boom, ez, landsU, line, pk, sayT, tagT, tubeU } from './utrain.js';
export async function build({ dur = 5.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.47 pop 1.37 boom 3.37
  return art(stage, dur, { fg: (g, t) => { landsU(g, t); tubeU(g); const k = ez((t - 0.47) / .9); arrT(g, 540, 560, 540 - 440 * k - 1, 560, '#ffd23c', 34, 1); arrT(g, 540, 560, 540 + 440 * k + 1, 560, '#ffd23c', 34, 1); tagT(g, '50 కి.మీ', 540, 470, null, null, '#e01b1b', pk(t, 1.27), 84); if (t > 3.17) { line(g, [[340, 1060], [740, 1060]], '#e01b1b', 20); tagT(g, 'సముద్రం కింద 38 కి.మీ', 540, 890, 540, 1060, '#1c1612', pk(t, 3.27), 58); } }, items: [sayT('పొడవు ఎంత?', 0, 5.5, 0.17, '#2f7fd0', { hide: 3.31 }), sayT('38 కి.మీ సముద్రం కిందే!', 0, 5.5, 3.35, '#e01b1b')], shake: [3.42] });
}
