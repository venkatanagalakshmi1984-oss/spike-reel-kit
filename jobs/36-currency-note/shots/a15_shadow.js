// Gandhi gaari needa bomma, merise daaram lopala pettestaaru: the shadow picture and the shiny thread are put inside.
import { Wd, blankN, flat, say, show } from './note.js';
export async function build({ dur = 4.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const B = blankN(3.5);
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.5, 8.3], items: [{ o: B, at: [0, 3.1, .5] }, say('SHADOW PICTURE', 0, 5.7, 0.13, '#8338ec', { hide: 1.68 }), say('SHINY THREAD', 0, 5.7, 1.73, '#e01b1b', { hide: 2.93 }), say('BOTH INSIDE!', 0, 5.7, 2.97, '#1f9d4d')], f: t => B.userData.set((t - 0.33) / .5, (t - 1.73) / .6) });
}
