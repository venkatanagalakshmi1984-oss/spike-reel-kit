// And the empty space behind?
import { Wd, art, ez, faceW, lerp, look, pk, qT, rr, sayT } from './coal.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.73 pop 1.43
  return art(stage, dur, { fg: (g, t) => { look(g, lerp(560, 440, ez((t - 0.23) / .7)), 800, 1, () => { faceW(g, t, { fx: 1010, sx: 600, man: '-' }); g.setLineDash([36, 26]); rr(g, 10, 640, 300, 480, 30, 'rgba(255,210,60,.12)', '#ffd23c', 16); g.setLineDash([]); qT(g, 160, 860, 110, pk(t, 0.93) * (1 + .05 * Math.sin(t * 9))); }, 800); }, items: [sayT('వెనక ఖాళీ చోటు?', 0, 5.5, 0.63, '#8338ec')] });
}
