// Kallu kanipinchani vaallu velito tadimi gurtupattadaaniki: so blind people can feel it with a finger and know the note.
import { Wd, bumpP, fingP, flat, say, show } from './note.js';
export async function build({ dur = 3.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.6, 8.4], items: [{ o: bumpP(3.5), at: [0, 2.35, .5] }, { o: fingP(1.05), at: [-1.15, 3.99, .8], mv: [[0.93, 2.13, [1.1, 3.99, .8]], [2.23, 3.23, [-.6, 3.99, .8]]] }, say('FOR BLIND PEOPLE', 0, 5.75, 0.33, '#8338ec', { hide: 1.39 }), say('KNOW IT BY TOUCH!', 0, 5.75, 1.43, '#1f9d4d')] });
}
