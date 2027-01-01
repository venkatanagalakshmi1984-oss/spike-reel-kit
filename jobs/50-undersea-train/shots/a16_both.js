// The real difficulty: two countries dug at the same time.
import { Wd, arrT, art, boom, ez, flagsT, landsU, lerp, line, sayT, tbmT } from './utrain.js';
export async function build({ dur = 4.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 1.03 pop 1.83 rush 3.13
  return art(stage, dur, { fg: (g, t) => { landsU(g, t); const k = ez((t - 2.43) / 1.9) * .7; const L = lerp(250, 500, k), R = lerp(830, 580, k); for (const [a, b] of [[-20, L - 60], [R + 60, 1100]]) { line(g, [[a, 1170], [b, 1170]], INK, 124); line(g, [[a, 1170], [b, 1170]], '#b9c2ca', 104); line(g, [[a, 1170], [b, 1170]], '#2b2622', 76); } tbmT(g, L, 1170, .44, t, { spin: 1, m: 'h', s: '1' }); tbmT(g, R, 1170, .44, t, { spin: 1, m: 'h', f: -1, s: '2', c: '#8fd6fb' }); flagsT(g, 235, 572, .88, 'uk'); flagsT(g, 850, 572, .88, 'fr'); arrT(g, 330, 880, 480, 880, '#e01b1b', 34, ez((t - 3.03) / .4)); arrT(g, 750, 880, 600, 880, '#e01b1b', 34, ez((t - 3.03) / .4)); }, items: [sayT('అసలు కష్టం!', 0, 5.5, 0.63, '#e01b1b', { hide: 1.73 }), sayT('రెండు వైపుల నుంచి!', 0, 5.5, 1.77, '#2f7fd0')] });
}
