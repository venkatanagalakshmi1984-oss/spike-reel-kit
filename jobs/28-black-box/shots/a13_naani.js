// Maa naayanamma pakkinti vishayaalu gurtu pettukunnattu: like Naayanamma remembers all the neighbours' news.
import { Wd, cloudy, say, show, yard } from './bbox.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.9, 9.7, 8.6], who: [['amma', -.75, 3.1, [[0, 'dot up smile THINK hairc:#c9ccd1 shirt:#8f5bd6'], [1.47, 'happy up grin ONE hairc:#c9ccd1 shirt:#8f5bd6']], { z: 1.1 }]], items: [{ o: cloudy('NEWS!', 1.7), at: [.95, 3.9, .7], pop: 0.77, bob: [.06, 6] }, say('LIKE GRANDMA WITH', 0, 5.75, 0.21, '#8338ec', { hide: 0.72 }), say('NEIGHBOUR NEWS!', 0, 5.75, 0.77, '#e01b1b')] });
}
