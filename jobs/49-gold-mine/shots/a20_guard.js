// It is used only in factories with strict safety.
import { Wd, art, boom, cloudT, dangT, ez, lerp, line, pk, rr, sayT, skyT, workT } from './mine.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.57 pop 1.07
  return art(stage, dur, { bg: g => { skyT(g, 1180, '#8fb4cc', '#e6eef3'); cloudT(g, 200, 420, 1); g.fillStyle = '#9aa3ab'; g.fillRect(0, 1180, 1080, 800); line(g, [[0, 1180], [1080, 1180]], INK, 13); rr(g, 200, 640, 680, 540, 8, '#c9d2da', INK, 17); for (const X of [290, 430]) { rr(g, X, 440, 76, 210, 6, '#e0592a', INK, 14); } for (let i = 0; i < 4; i++) rr(g, 250 + i * 155, 700, 100, 90, 6, '#8fd6fb', INK, 11); }, fg: (g, t) => { const k = ez((t - 0.27) / .35); for (const s of [-1, 1]) { const X = 540 + s * lerp(560, 270, k); g.save(); g.translate(X, 0); rr(g, -262, 860, 524, 330, 6, null, INK, 24); rr(g, -262, 860, 524, 330, 6, null, '#e01b1b', 11); for (let i = 0; i < 8; i++) { line(g, [[-230 + i * 66, 860], [-230 + i * 66, 1190]], INK, 18); line(g, [[-230 + i * 66, 860], [-230 + i * 66, 1190]], '#ffd23c', 7); } g.restore(); } dangT(g, 540, 1010, .5 * pk(t, 0.67)); workT(g, 170, 1230, 460, 'a', 'hold', '#2f7fd0'); workT(g, 920, 1230, 460, 'a', 'down', '#2f7fd0'); }, items: [sayT('గట్టి భద్రతలోనే!', 0, 5.5, 0.27, '#1f9d4d')], shake: [0.62] });
}
