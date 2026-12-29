// Baagaa ettu perigaaka building ke gattigaa kattestaaru: when it is very tall they tie it to the building.
import { Wd, bldP, craneG, line, pic, say, show, siteS } from './crane.js';
export async function build({ dur = 4.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = craneG(6, 2.5, 'happy', .55);
  const tie = () => pic(700, 160, 1.3, g => { line(g, [[30, 80], [670, 80]], '#1c1612', 80); line(g, [[30, 80], [670, 80]], '#e01b1b', 44); });
  return show(stage, dur, { set: st => siteS(st), cam: [3.0, 9.8, 8.6], items: [{ o: bldP(1.7, 4.0), at: [-1.05, 2.3, .4] }, { o: C, at: [.85, .7, .5] }, { o: tie(), at: [.25, 2.25, .9], pop: 2.33 }, { o: tie(), at: [.25, 3.35, .9], pop: 2.63 }, say('VERY TALL NOW...', 0, 5.8, 0.75, '#2f7fd0', { hide: 2.29 }), say('TIED TO THE BUILDING!', 0, 5.8, 2.33, '#1f9d4d')], shake: [2.68] });
}
