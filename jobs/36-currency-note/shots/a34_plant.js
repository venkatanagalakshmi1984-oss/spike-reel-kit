// Idi vinna baabai peratlo patti mokka naataadu: Baabai planted a cotton plant in the backyard.
import { REACH, Wd, cottonP, potP2, say, show, yardS } from './note.js';
export async function build({ dur = 3.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => yardS(st), cam: [2.9, 9.7, 8.5], who: [['babai', -1.0, 2.9, [[0, 'dot smug smile THINK'], [1.97, 'happy up grin REACH']], { z: 1.1 }]], items: [{ o: potP2(1.5), at: [.8, 1.6, 1.0], pop: 1.47 }, { o: cottonP(1.7, 'happy'), at: [.8, 2.8, .8], pop: 2.09 }, say('BABAI HEARD THIS', 0, 5.7, 0.37, '#8338ec', { hide: 1.97 }), say('PLANTS COTTON!', 0, 5.7, 2.09, '#1f9d4d')] });
}
