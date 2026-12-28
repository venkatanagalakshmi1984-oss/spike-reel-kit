// Pencil sandwich ready sauce maatram ledu: the pencil sandwich is ready, but no sauce.
import { Wd, flat, line, pic, rr, sandE, say, show, txt } from './pencil.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff7a1a'], cam: [3.0, 9.6, 8.5], items: [{ o: sandE(3.7), at: [0, 2.55, .5], hop: [.08, 9] }, { o: pic(400, 700, .85, g => { rr(g, 130, 20, 140, 130, 20, '#ffffff', '#1c1612', 22); rr(g, 50, 140, 300, 530, 60, '#e01b1b', '#1c1612', 26); rr(g, 80, 320, 240, 170, 14, '#fff', '#1c1612', 12); txt(g, 'SAUCE', 200, 408, 80, '#1c1612', 210); }), at: [1.0, 4.35, .8], pop: 1.57 }, { o: pic(400, 400, 1.2, g => { for (const [k, c] of [[100, '#fff'], [62, '#e01b1b']]) for (const p of [[[70, 70], [330, 330]], [[330, 70], [70, 330]]]) line(g, p, c, k); }), at: [1.0, 4.35, 1.1], pop: 1.97 }, say('PENCIL SANDWICH', 0, 5.75, 0.52, '#8338ec', { hide: 1.67 }), say('NO SAUCE!', 0, 5.75, 1.71, '#e01b1b')], shake: [0.57] });
}
