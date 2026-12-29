// Idi vaanapaamu kaadu, vaanapaamula taata: not an earthworm but the grandfather of earthworms.
import { Wd, beardP, earthS, redX, say, show, wormP } from './metro.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => earthS(st), cam: [3.0, 9.6, 8.5], items: [{ o: wormP(1.6, 'happy'), at: [-1.0, 2.2, .8], pop: 0.33, hop: [.1, 8] }, { o: redX(1.2), at: [-1.0, 2.2, 1.0], pop: 0.83, hide: 1.33 }, { o: wormP(3.6, 'smug', '#aab6c1', { iron: 1 }), at: [.15, 3.55, .5], pop: 1.33 }, { o: beardP(.75), at: [1.42, 2.78, .9], pop: 2.03 }, say('NOT AN EARTHWORM', 0, 5.75, 0.43, '#2f7fd0', { hide: 1.33 }), say('WORMS\' GRANDPA!', 0, 5.75, 1.37, '#e01b1b')], shake: [2.08] });
}
