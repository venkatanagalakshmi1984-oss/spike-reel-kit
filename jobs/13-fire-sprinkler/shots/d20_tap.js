// Tap, gaaju pagilipotundi: the bulb bursts; glass flies.
import { ROOF, Wd, bang, burst, head, office, say, show } from './sprink.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  office(stage, '#cfe0ea', false); const g1 = burst(scene, 60, '#dff4ff', .09), g2 = burst(scene, 60, '#e01b1b', .08);
  return show(stage, dur, { set: 'none', cam: [3.6, 9, 7.4], items: [{ o: head(2.6, { mood: 'shout' }), at: [0, ROOF + .1, .3], hide: 0.04 }, { o: head(2.6, { broken: true }), at: [0, ROOF + .1, .3], pop: 0.04 }, { o: bang(2.6), at: [0, 4.0, .8], pop: 0.04, hide: 0.90, spin: 1 }, say('TAP!', 1.0, 5.6, 0.05, '#ffd23c', { z: 1.2, w: 1.5 })], shake: [[0.02, .14], [0.30, .06]], f: t => { g1(t, 0.04, [0, 4.0, .9], 2.6, 1); g2(t, 0.08, [0, 4.0, .9], 2.2, 1); } });
}
