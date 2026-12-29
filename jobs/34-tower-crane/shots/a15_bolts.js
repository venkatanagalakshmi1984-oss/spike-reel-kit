// Boltulu bigiste ettu perigindi: tighten the bolts and it is taller.
import { Wd, boltP, craneG, say, show, siteS } from './crane.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = craneG(4, 3.0, 'happy', .6);
  return show(stage, dur, { set: st => siteS(st), cam: [3.0, 9.8, 8.5], items: [...[[-1.35, 4.3], [1.4, 4.4], [-1.35, 2.5], [1.4, 2.5]].map(([x, y], i) => ({ o: boltP(.8), at: [x, y, .9], pop: 0.13 + i * .1, spin: 5, hide: 1.28 })), { o: C, at: [0, 1.1, .4] }, say('BOLTS TIGHT!', 0, 5.8, 0.23, '#2f7fd0', { hide: 1.29 }), say('IT GREW TALLER!', 0, 5.8, 1.33, '#1f9d4d')], f: t => C.userData.set(t > 1.31 ? 5 : 4), shake: [1.35] });
}
