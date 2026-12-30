// Anduke paina vaallaki kolukovadaaniki mandu koodaa ichchaarata: so at the top they were given medicine to recover.
import { REACH, TOP, Wd, flat, medP, say, shop98, show } from './esc.js';
export async function build({ dur = 3.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shop98(st), cam: [2.9, 9.4, 8.2], who: [['pinni', -.95, 2.8, [[0, 'shock worried flat PRAY +sweat'], [2.30, 'happy up smile REACH']], { z: 1.0 }]], items: [{ o: medP(1.3), at: [.85, 3.3, .9], pop: 2.30, hop: [.06, 7] }, say('AT THE TOP...', 0, 5.65, 0.60, '#2f7fd0', { hide: 2.26 }), say('MEDICINE TO CALM DOWN', 0, 5.65, 2.30, '#1f9d4d')] });
}
