// Taatayya ki kopam tarvaata idea: steam from Taatayya's ears, then a light bulb.
import { Wd, bulb2, flat, jumpY, play, squash, steam } from './mango.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const s1 = steam(scene, 16, '#ffffff', .5), s2 = steam(scene, 16, '#ffffff', .5);
  return play(stage, dur, { set: ['flat', '#ffd6a0', '#e8603a'], keys: [[0, [0, 3.0, 8.8], [0, 2.75, 0]], [1.30, [0, 2.95, 7.6], [0, 2.75, 0]], [1.50, [0, 3.2, 8.8], [0, 3.05, 0]], [dur, [0, 3.2, 8.2], [0, 3.05, 0]]],
    toons: [{ who: 'tata', h: 3.6, z: .9, looks: { a: 'wide angry shout hips', b: 'dot angry frown hips', c: 'wide up open ONE' }, seq: [[0, 'b'], [0.40, 'a/b'], [1.45, 'c']], pos: t => [t > 0.20 && t < 1.30 ? .04 * Math.sin(t * 70) : 0, jumpY(t, 1.45, 1.75, .4), 0, ... squash(t, 1.75)] }],
    items: [{ o: bulb2(1.35), at: [0, 4.75, 1.0], pop: 1.50, pulse: [.05, 10] }],
    shake: [[0.45, .05], [0.80, .06], [1.10, .06]], f: (t, { P }) => { const k = t > 0.20 && t < 1.40 ? 1 : 0; s1(t * 2, k, -.95, 2.8, .8, .9, .3); s2(t * 2 + .3, k, .95, 2.8, .8, .9, .3); } });
}
