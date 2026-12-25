// Lorreelu matti mostaayi: a line of lorries climbs up a ramp out of the hole with soil.
import { Wd, ground, line, pic, poly, show, truck2 } from './park.js';
export async function build({ dur = 1.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const rp = pic(1400, 1400, 9, g => { poly(g, [[-40, 900], [1440, 280], [1440, 1440], [-40, 1440]], '#744523', 18); line(g, [[0, 940], [1400, 354]], 'rgba(255,255,255,.35)', 12); }); rp.position.set(0, 1.0, -.6); scene.add(rp);
  return show(stage, dur, { set: 'none', cam: [3.0, 10.2, 9.4], items: [0, 1, 2].map(i => ({ o: truck2(1.9, ['#e63946', '#2f7fd0', '#1f9d4d'][i], 'happy'), at: [-3.0 + i * 1.75, 1.45 + i * .735, .2 + i * .02], rot: .397, mv: [[0, dur, [-1.5 + i * 1.75, 2.08 + i * .735, .2 + i * .02], 'lin']], hop: [.05, 16] })) });
}
