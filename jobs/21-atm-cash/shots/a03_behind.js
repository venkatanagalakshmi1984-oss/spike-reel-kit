// Machine venakki velli arichindi lopala evaru naayanaa: she goes behind the machine and shouts, who is inside.
import { WHO, Wd, atmP, atmS, flat, say, show } from './cash.js';
export async function build({ dur = 3.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => atmS(st), cam: [2.9, 9.8, 8.8], who: [['amma', -1.3, 2.9, [[0, 'dot smug flat THINK hairc:#c9ccd1 shirt:#8f5bd6'], [1.55, 'wide up shout PUSH hairc:#c9ccd1 shirt:#8f5bd6']], { z: .9, mv: [[0.20, 0.90, -.75]] }]], items: [{ o: atmP(2.1, '. . .', 'worry'), at: [.95, 2.5, .5], mood: [[0, 'happy'], [1.60, 'worry']] }, say('WHO IS INSIDE?', 0, 5.75, 1.62, '#e01b1b')], shake: [1.65] });
}
