// Do not put plastic or cloth in the toilet.
import { Wd, art, boom, crossT, junkT, line, pk, potyT, rr, sayT } from './drain.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.63 pop 1.43 boom 1.93
  return art(stage, dur, { bg: g => { g.fillStyle = '#ffd9d2'; g.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) rr(g, j * 142 - 10, 150 + i * 92, 134, 84, 6, (i + j) % 2 ? '#ffe6e0' : '#ffdcd4', 'rgba(28,22,18,.10)', 4); g.fillStyle = '#b08a84'; g.fillRect(0, 1180, 1080, 800); line(g, [[0, 1180], [1080, 1180]], INK, 13); }, fg: (g, t) => { potyT(g, 520, 1190, 1.3); junkT(g, 340, 560 + Math.sin(t * 5) * 14, 1.7 * pk(t, 0.53), 0, -.2); junkT(g, 720, 560 + Math.cos(t * 5) * 14, 1.7 * pk(t, 1.33), 1, .1); crossT(g, 340, 560, 105, pk(t, 1.73)); crossT(g, 720, 560, 105, pk(t, 1.88)); }, items: [sayT('ప్లాస్టిక్, గుడ్డలు వేయకండి!', 0, 5.5, 0.63, '#e01b1b')], shake: [1.93] });
}
