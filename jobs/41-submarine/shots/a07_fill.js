// Munagaalante gaali vadilesi samudram neellu nimpukuntundi: to sink it lets the air out and fills with sea water.
import { Wd, clamp01, deepS, say, show, subX } from './sub.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const X = subX(3.8, { air: true });
  return show(stage, dur, { set: st => deepS(st), cam: [3.0, 9.6, 8.2], items: [{ o: X, at: [0, 3.35, .5] }, say('TO SINK:', 0, 5.75, 0.10, '#2f7fd0', { hide: 0.84 }), say('AIR GOES OUT', 0, 5.75, 0.88, '#8338ec', { hide: 1.62 }), say('WATER COMES IN', 0, 5.75, 1.66, '#e01b1b')], f: t => X.userData.set(clamp01((t - 0.90) / 1.9)) });
}
