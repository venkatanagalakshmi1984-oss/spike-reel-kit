// Meeru sofaa nunchi vantinti varaku koodaa raaru: you don't even come from the sofa to the kitchen.
import { HOLD, Wd, homeS, say, show, sofaP } from './metro.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.6, 8.5], who: [['tata', -.75, 2.4, [[0, 'happy smug - hips'], [1.87, 'shock worried - HOLD +sweat']], { z: .8, y: .35, bob: 0 }], ['amma', 1.08, 2.9, 'wide angry shout UP hairc:#c9ccd1 shirt:#8f5bd6', { z: 1.2 }]], items: [{ o: sofaP(2.6), at: [-.75, 1.05, .95] }, say('SOFA TO KITCHEN?', 0, 5.7, 0.42, '#2f7fd0', { hide: 1.62 }), say('NOT EVEN THAT!', 0, 5.7, 1.66, '#e01b1b')], shake: [1.72] });
}
