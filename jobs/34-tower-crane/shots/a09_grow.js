// Building perige koddee crane koodaa peragaali: as the building grows the crane must grow too.
import { Wd, bldP, clamp01, craneG, say, show, siteS } from './crane.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = craneG(2, 2.4, 'worry', .5), B = bldP(1.5, 3.8);
  return show(stage, dur, { set: st => siteS(st), cam: [3.0, 9.8, 8.7], items: [{ o: B, at: [-1.0, 0, .4], mv: [[0.27, 1.57, [-1.0, 2.0, .4]]] }, { o: C, at: [.8, 1.2, .6] }, say('THE BUILDING GROWS', 0, 5.8, 0.62, '#2f7fd0', { hide: 1.47 }), say('SO MUST THE CRANE!', 0, 5.8, 1.51, '#e01b1b')], f: t => { const k = 2 + 3 * clamp01((t - 1.67) / .9); C.userData.set(Math.floor(k), (k % 1) * .48); if (t > 2.57) C.userData.mood('happy'); } });
}
