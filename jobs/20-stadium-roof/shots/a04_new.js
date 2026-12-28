// Anduke kotta stadiyaallo chaalaa chotla avi addu undavu: new stadiums have no pillar in front of the seats.
import { Wd, cutP, flat, say, show, tick } from './stadium.js';
export async function build({ dur = 4.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfeeff', '#6fb7e6'], cam: [3.0, 9.8, 8.9], items: [{ o: cutP(3.9), at: [0, 3.3, .3], pop: 0.23 }, say('NEW STADIUM', 0, 5.6, 0.78, '#2f7fd0', { hide: 3.03 }), say('NO PILLAR IN FRONT!', 0, 5.6, 3.08, '#1f9d4d'), { o: tick(1.0), at: [0, 4.75, 1], pop: 3.58 }], shake: [3.58] });
}
