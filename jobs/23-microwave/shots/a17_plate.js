// Anduke lopala plate gundrangaa tirugutundi: so the plate inside turns round.
import { Wd, ovenS, plateT, samosa, say, show } from './micro.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => ovenS(st), cam: [3.0, 9.6, 8.6], items: [{ o: plateT(3.4), at: [0, 2.1, .4] }, { o: samosa(1.5, 'happy'), at: [0, 3.0, .8] }, say('TURNING PLATE', 0, 5.7, 1.15, '#1f9d4d')], f: (t, { I }) => { const a = t * 3; I[1].g.position.set(Math.cos(a) * .95, 2.95 + Math.sin(a) * -.18, .8 + Math.sin(a) * .3); I[1].g.scale.setScalar(1 + .1 * Math.sin(a)); } });
}
