// Ippudu asalu villain vastaadu bhoomi lopali neellu: dark music; the water villain rises from the soil.
import { Wd, ground, pit, say, show, villain } from './park.js';
export async function build({ dur = 3.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const p = pit(3.2, '#3a4252'); scene.add(p); p.userData.set(5);
  return show(stage, dur, { set: 'none', cam: [3.1, 10, 8.6], items: [{ o: villain(2.7), at: [0, -1.5, -.4], mv: [[0.90, 1.70, [0, 2.7, -.4], 'out']], sway: [.05, 7] }, say('VILLAIN!', 0, 5.9, 1.20, '#e01b1b', { hide: 2.60 }), say('GROUND WATER', 0, 5.9, 2.65, '#2f7fd0', { w: 2.8 })], shake: [[1.30, .08]] });
}
