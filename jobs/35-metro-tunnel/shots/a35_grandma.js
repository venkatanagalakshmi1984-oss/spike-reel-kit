// Idi vinna naayanamma taatayyato andi: Grandma heard this and said to Grandpa.
import { Wd, homeS, say, show } from './metro.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.6, 8.5], who: [['amma', -.95, 3.0, 'happy smug smile hips hairc:#c9ccd1 shirt:#8f5bd6', { z: 1.0 }], ['tata', .95, 3.0, 'dot up - hips', { z: 1.0 }]], items: [say('GRANDMA HEARD THIS', 0, 5.65, 0.82, '#8338ec')] });
}
