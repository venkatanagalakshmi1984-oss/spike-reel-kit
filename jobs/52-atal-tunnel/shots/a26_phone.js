// And a phone every hundred and fifty metres!
import { Wd, arrT, art, ez, line, phonB, pk, rr, sayT, tagT } from './atal.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.57 ding 1.87
  return art(stage, dur, { bg: g => { g.fillStyle = '#d6dde3'; g.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) rr(g, j * 300 - 150 + (i % 2) * 150, 180 + i * 250, 292, 242, 6, i % 2 ? '#c9d2da' : '#d9e0e6', 'rgba(28,22,18,.25)', 6); g.fillStyle = '#4a4f57'; g.fillRect(0, 1180, 1080, 800); line(g, [[0, 1180], [1080, 1180]], INK, 14); }, fg: (g, t) => { for (const [x, a] of [[250, 0.27], [830, 1.67]]) phonB(g, x, 740, .8 * pk(t, a)); arrT(g, 540, 1060, 540 - 270 * ez((t - 0.67) / .4) - 1, 1060, '#ffd23c', 34); arrT(g, 540, 1060, 540 + 270 * ez((t - 0.67) / .4) + 1, 1060, '#ffd23c', 34); tagT(g, '150 మీ', 540, 970, null, null, '#e01b1b', pk(t, 0.77), 76); }, items: [sayT('ఒక ఫోన్ కూడా!', 0, 5.5, 1.67, '#2f7fd0')] });
}
