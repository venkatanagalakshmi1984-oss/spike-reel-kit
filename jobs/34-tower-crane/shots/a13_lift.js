// Crane tana chettone oka kotta inupa mukka etti: with its own hand it lifts a new iron piece.
import { Wd, craneG, hookP, say, secP, show, siteS } from './crane.js';
export async function build({ dur = 3.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = craneG(4, 3.9, 'happy', .6);
  return show(stage, dur, { set: st => siteS(st), cam: [3.0, 9.8, 8.6], items: [{ o: C, at: [.35, 1.35, .4] }, { o: hookP(.34), at: [-1.15, 1.9, .8], mv: [[1.77, 3.17, [-1.15, 3.95, .8]]] }, { o: secP(.72, '#8dff6a'), at: [-1.15, 1.38, .7], mv: [[1.77, 3.17, [-1.15, 3.43, .7]]] }, say('WITH ITS OWN HAND', 0, 5.85, 0.61, '#2f7fd0', { hide: 1.82 }), say('A NEW PIECE!', 0, 5.85, 1.87, '#1f9d4d')] });
}
