// Choostoo undu: Taatayya, very calm, slides on his sunglasses.
import { TATA0, Wd, breathe, flat, line, pic, play, poly } from './mango.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const sh = pic(700, 240, 1.35, g => { line(g, [[20, 70], [680, 70]], '#14100d', 24); poly(g, [[70, 60], [330, 60], [320, 200, 200, 206], [80, 200, 70, 60]], '#14100d', 12); poly(g, [[370, 60], [630, 60], [620, 200, 500, 206], [380, 200, 370, 60]], '#14100d', 12); line(g, [[120, 100], [190, 96]], '#fff', 16); line(g, [[420, 100], [490, 96]], '#fff', 16); });
  return play(stage, dur, { set: ['flat', '#bff0e4', '#1fa58c'], keys: [[0, [0, 3.5, 7.8], [0, 3.25, 0]], [dur, [0, 3.45, 6.6], [0, 3.25, 0]]],
    toons: [{ who: 'tata', h: 4.6, z: .3, base: TATA0, looks: { a: 'half smug smirk FOLD' }, pos: t => [0, 0, .02 * Math.sin(t * 4), 1, breathe(t, .01, 4)] }],
    items: [{ o: sh, at: [0, 6.2, .5], mv: [[0.20, 0.65, [0, 3.52, .5], 'in']] }], shake: [[0.66, .03]] });
}
