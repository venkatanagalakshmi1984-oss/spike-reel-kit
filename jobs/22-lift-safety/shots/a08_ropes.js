// Okka taadu kaadu chaalaa steel taallu untaayi: not one rope, but many steel ropes.
import { Wd, liftB, ropeV, say, shaftS, show } from './lift.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shaftS(st), cam: [3.0, 9.8, 8.7], items: [{ o: liftB(1.9, 'happy'), at: [0, 2.7, .5] }, { o: ropeV(2.4, .17), at: [0, 4.9, .4] }, ...[-.62, -.31, .31, .62].map((x, i) => ({ o: ropeV(2.4, .17), at: [x, 4.9, .4], pop: 1.27 + i * .12 })), say('NOT ONE ROPE', 0, 5.75, 0.39, '#e01b1b', { hide: 1.17 }), say('MANY STEEL ROPES!', 0, 5.75, 1.69, '#1f9d4d')], shake: [1.72] });
}
