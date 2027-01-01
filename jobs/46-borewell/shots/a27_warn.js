// An important word: an unused borewell...
import { Wd, art, at, boom, boreW, cir, kidT, line, look, pk, poly, rr, sayT, tagT } from './bore.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.37 pop 1.57
  return art(stage, dur, { fg: (g, t) => look(g, 540, 40, 1.15, () => { boreW(g, t, { hole: 900, hw: 56 }); kidT(g, 850, 10, 250, 'o', 'down'); cir(g, 740, -34, 36, '#e01b1b', 10); line(g, [[706, -34], [774, -34]], '#fff', 9); tagT(g, 'తెరిచిన బోరు', 315, 200, 486, 30, '#e01b1b', pk(t, 1.60), 52); for (let i = 0; i < 2; i++) { const a = [[300, -150], [420, -150]][i]; } at(g, 300, -130, pk(t, 0.37) * (1 + .05 * Math.sin(t * 12)), () => { poly(g, [[0, -110], [120, 90], [-120, 90]], '#ffd23c', 16); rr(g, -11, -44, 22, 72, 10, INK); cir(g, 0, 56, 13, INK, 0); }); }), items: [sayT('ముఖ్యమైన మాట!', 0, 5.5, 0.34, '#e01b1b')], shake: [0.37] });
}
