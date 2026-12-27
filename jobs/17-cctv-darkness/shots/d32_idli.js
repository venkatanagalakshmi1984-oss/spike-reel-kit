// Vedi vedi idli koodaa hero laagaa merustundi: a hot idli shines like a film star.
import { Wd, heat, idli, say, shades, show, starP, steam } from './cctv.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const s = steam(scene, 30, '#ffd27a', .5);
  return show(stage, dur, { set: st => heat(st), cam: [3.0, 9.6, 8.7], items: [{ o: idli(2.9, true), at: [0, 3.0, .6], hop: [.1, 8] }, { o: shades(1.15), at: [0, 8, 1.1], mv: [[1.10, 1.40, [0, 3.2, 1.1], 'in']] }, ...[[-1.5, 4.5], [1.5, 4.6], [-1.2, 2.1], [1.3, 2.0], [0, 4.9]].map(([x, y], i) => ({ o: starP(.6), at: [x, y, 1], pop: 1.80 + i * .08, spin: 1.5 })), say('IDLI: THE HERO', 0, 5.75, 1.25, '#ffd23c')], f: (t, { I }) => { s(t, .8, 0, 3.9, .4, 1.3, .9); I[1].g.position.y += .1 * Math.abs(Math.sin(t * 8)); } });
}
