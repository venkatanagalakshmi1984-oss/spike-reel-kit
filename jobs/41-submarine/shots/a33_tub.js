// Idi vinna baabai neella tub lo koorchuni, nenu submarine: Baabai sits in the tub and says I am a submarine.
import { Wd, homeS, say, show, tubP } from './sub.js';
export async function build({ dur = 4.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const T = tubP(3.7, 'h');
  return show(stage, dur, { set: st => homeS(st, '#d8f0fa'), cam: [2.9, 9.6, 8.3], items: [{ o: T, at: [0, 3.0, .7] }, say('BABAI IN THE TUB...', 0, 5.75, 0.41, '#2f7fd0', { hide: 2.63 }), say('"I AM A SUBMARINE!"', 0, 5.75, 2.69, '#e01b1b')], shake: [3.13], f: t => T.userData.set((t - 0.03) * .5) });
}
