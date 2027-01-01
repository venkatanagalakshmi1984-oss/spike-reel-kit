// My uncle can't even hit a nail straight at home!
import { Wd, art, at, boom, heartT, line, personD, roomT, rr, sayT } from './utrain.js';
export async function build({ dur = 3.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 1.67 boom 2.27 pop 2.77
  return art(stage, dur, { bg: g => roomT(g, '#ffe3b8', 1180), fg: (g, t) => { const h = Math.abs(Math.sin((t - 1.37) * 5.2)); const hit = t > 1.37; personD(g, 330, 1200, 620, 'babai', t > 2.57 ? 'o' : 'h', 'hold'); at(g, 760, 720, 1, () => { for (let i = 0; i < 5; i++) { const X = -130 + i * 78, Y = [0, -60, 50, -30, 70][i]; if (i < 4 || hit) { line(g, [[X, Y], [X + [30, -40, 52, -56, 44][i], Y + 70]], INK, 22); line(g, [[X, Y], [X + [30, -40, 52, -56, 44][i], Y + 70]], '#c9d2da', 9); } } rr(g, -170, 110, 340, 230, 10, '#8a4a22', INK, 15); rr(g, -140, 140, 280, 170, 4, '#bfe6fa', INK, 6); heartT(g, 0, 224, 52); }, hit ? .25 : .12); at(g, 560, 830, 1, () => { rr(g, -18, -20, 36, 210, 9, '#b5793f', INK, 12); rr(g, -84, -84, 168, 88, 14, '#59636b', INK, 14); }, .2 + (hit ? h : .3) * .9); }, items: [sayT('బాబాయ్ మేకు!', 0, 5.5, 0.97, '#8338ec')], shake: [[1.67, .04], [2.27, .04]] });
}
