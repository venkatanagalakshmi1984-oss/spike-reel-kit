// Ventane lift kinda unna brakelu pakkana inapa pattaalani gattigaa pattukuntaayi: brakes under the lift grip the rails.
import { Wd, flat, jaw, liftB, railP, say, show } from './lift.js';
export async function build({ dur = 4.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8fa0b3', '#4a5a6e'], cam: [3.0, 9.8, 8.6], items: [{ o: railP(7, .3), at: [-1.45, 3.0, .3] }, { o: railP(7, .3), at: [1.45, 3.0, .3] }, { o: liftB(2.35, 'worry'), at: [0, 4.1, .5], mood: [[0, 'worry'], [3.52, 'happy']], mv: [[0.17, 3.47, [0, 3.8, .5], 'lin']] }, { o: jaw(.8, -1), at: [-.72, 2.25, .8], mv: [[2.97, 3.45, [-.98, 2.25, .8], 'in']] }, { o: jaw(.8, 1), at: [.72, 2.25, .8], mv: [[2.97, 3.45, [.98, 2.25, .8], 'in']] }, say('BRAKES', 0, 5.75, 1.35, '#e01b1b', { hide: 3.42 }), say('GRIP!', 0, 5.75, 3.45, '#ffd23c')], shake: [[3.47, .12]] });
}
