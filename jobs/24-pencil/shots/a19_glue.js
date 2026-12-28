// Jiguru poosi paina inkoka palaka petti nokkutaaru: glue, another slat on top, and press.
import { TOP, Wd, flat, glueP, say, show, slat } from './pencil.js';
export async function build({ dur = 3.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe0ef', '#e889b4'], cam: [3.0, 9.8, 8.6], items: [{ o: slat(3.3, 8, 8), at: [0, 2.45, .3] }, { o: glueP(1.1, 'happy'), at: [-1.2, 4.4, .8], rot: Math.PI * .8, mv: [[0.17, 1.17, [1.2, 4.4, .8]]], hide: 1.32 }, { o: slat(3.3, 0, 0, '#d69c50'), at: [0, 7.4, .6], mv: [[1.32, 1.97, [0, 4.0, .6]], [2.47, 2.79, [0, 2.5, .6], 'in']] }, say('GLUE', 0, 5.75, 0.27, '#2f7fd0', { hide: 1.32 }), say('ONE MORE ON TOP', 0, 5.98, 1.39, '#8a6a44', { hide: 2.75, z: 1.6 }), say('PRESS!', 0, 5.75, 2.79, '#e01b1b')], shake: [[2.79, .12]] });
}
