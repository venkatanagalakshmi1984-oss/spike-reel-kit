// If you got this job in mid sea, would you go? Tell us in the comments.
import { Wd, art, cloudT, commT, line, pk, qT, rr, sayT, skyT, wavT, workT } from './seaoil.js';
export async function build({ dur = 4.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.23 pop 2.13 pop 3.03
  return art(stage, dur, { bg: g => { skyT(g, 1120, '#58b6f4', '#fff0c8'); cloudT(g, 200, 430, 1); cloudT(g, 880, 390, 1.1); }, fg: (g, t) => { wavT(g, 0, 1080, 1060, t, '#2f8fd6', 900, 16); for (const X of [140, 540, 940]) { line(g, [[X, 1200], [X, 1600]], INK, 60); line(g, [[X, 1200], [X, 1600]], '#ffb703', 36); } rr(g, -40, 1170, 1160, 90, 0, '#59636b', INK, 16); for (let i = 0; i < 7; i++) line(g, [[i * 180, 1170], [i * 180, 1010]], '#ffd23c', 16); line(g, [[0, 1010], [1080, 1010]], '#ffd23c', 16); workT(g, 400, 1180, 640, t > 2.03 ? 'o' : 'h', 'up'); qT(g, 800, 560, 120, pk(t, 2.03, 2.98) * (1 + .05 * Math.sin(t * 9))); commT(g, 790, 560, pk(t, 2.99) * (1 + .06 * Math.sin(t * 12))); }, items: [sayT('ఈ ఉద్యోగం ఇస్తే...', 0, 5.5, 1.03, '#2f7fd0', { hide: 1.95 }), sayT('మీరు వెళ్తారా?', 0, 5.5, 1.99, '#8338ec', { hide: 2.95 }), sayT('కామెంట్‌లో చెప్పండి!', 0, 5.5, 2.99, '#e01b1b')] });
}
