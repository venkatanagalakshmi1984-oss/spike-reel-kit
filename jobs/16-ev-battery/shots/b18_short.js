// Kaani okadaaniki okati tagilite short circuit: they touch and sparks explode.
import { Wd, boom, burst, flat, flow, plateGuy, say, show } from './ev.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = burst(scene, 80, '#ffe14a', .1); const fl = flow(scene, 40, '#ffe14a', .08, 1);
  return show(stage, dur, { set: ['flat', '#5a4fb0', '#1c1740'], cam: [3.0, 9.6, 8.8], items: [{ o: plateGuy(1.6, '#e08a4a', 'worry', 'Cu'), at: [-1.15, 2.7, .4], mv: [[1.00, 1.40, [-.76, 2.7, .4], 'in']], mood: [[1.40, 'angry']], jit: .015 }, { o: plateGuy(1.6, '#cdd6de', 'worry', 'Al'), at: [1.15, 2.7, .4], mv: [[1.00, 1.40, [.76, 2.7, .4], 'in']], mood: [[1.40, 'angry']], jit: .015 }, { o: boom('ZAP!', 1.7), at: [0, 4.3, 1.3], pop: 1.42 }, say('SHORT CIRCUIT', 0, 5.75, 1.85, '#e01b1b')], shake: [[1.40, .13], [1.90, .08]], f: t => { b(t, 1.40, [0, 3.6, 1.4], 3); fl(t, t > 1.45 ? 1 : 0, [-.6, 3.6, 1.2], [.6, 3.0, 1.2], .3, .6, 3); } });
}
