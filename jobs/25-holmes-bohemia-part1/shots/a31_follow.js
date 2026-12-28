// Holmes inko bandekki aa bandini follow avvu: Holmes jumps into another cab, follow that one.
import { Wd, cab, flat, london, say, show } from './holmes.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const K = cab('#2f8f5a');
  return show(stage, dur, { set: st => london(st, 'row', { scroll: 8 }), cam: [2.7, 10.4, 9.8], who: [['groom', -.9, 2.7, [[0, 'wide angry flat PUSH'], [1.63, 'wide angry shout point']], { z: .8, y: .85, bob: .1, f: 14 }]], items: [{ o: K, at: [.02, .15, 1.0], s: .84 }, say('FOLLOW THAT CAB!', 0, 5.4, 1.67, '#ffd23c')], f: t => K.userData.tick(t), shake: .014 });
}
