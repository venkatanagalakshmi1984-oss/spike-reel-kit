// Cinema ki veldaamante maa chelli naa cheyyi pattukunnattu: like my sister holding my hand for a movie.
import { REACH, Wd, say, show, yard } from './lift.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.8, 9.8, 8.7], who: [['guy', -.65, 3.1, [[0, 'happy up smile hips'], [1.63, 'wide worried wavy PUSH +sweat']], { z: 1.1 }], ['pinni', .75, 2.4, 'wide up grin REACH shirt:#ffb703', { z: 1.3, tilt: .12, jit: .012 }]], items: [say('GOING TO A MOVIE', 0, 5.5, 0.08, '#2f7fd0', { hide: 1.08 }), say('TAKE ME TOO!', 0, 5.5, 1.13, '#e01b1b')] });
}
