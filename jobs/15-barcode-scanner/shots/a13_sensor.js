// Venakki vachina velugu ni lopala oka chinna sensor choostundi: a small sensor inside looks at the returning light.
import { Wd, bigCode, flat, radio, say, sensor, show } from './barcode.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const r = radio(scene, 5, '#ffb703');
  return show(stage, dur, { set: ['flat', '#cfe0ea', '#6f8fa8'], cam: [3.0, 9.8, 8.8], items: [{ o: bigCode(1.5), at: [-1.2, 3.3, .3] }, { o: sensor(1.8, 'happy'), at: [1.0, 3.3, .5], pop: 1.23, pulse: [.02, 10] }, say('LIGHT COMES BACK', 0, 5.75, 0.23, '#ffd23c', { hide: 1.73 }), say('SMALL SENSOR', 0, 5.75, 1.78, '#1f9d4d')], f: t => r(t, 1, [-.8, 3.3, 1], [.35, 3.3, 1], .4, .8, 1.2) });
}
