// Lopali dravam vedekki ubbadam modalavutundi: the red liquid climbs and the bulb swells with worry.
import { Wd, bulb3, clamp01, flame, flat, say, show, steam } from './sprink.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = bulb3(1.5, '#e01b1b', 'worry'); const s = steam(scene, 20, '#ffffff', .4);
  return show(stage, dur, { set: ['flat', '#ffd9a8', '#ff7a4a'], cam: [3.2, 9.6, 8.8], items: [{ o: b, at: [0, 3.2, .3], grow: [0.83, 2.93, .92, 1.16], jit: .015, mood: [[2.23, 'shout']] }, { o: flame(1.1, 'smug'), at: [-1.4, 1.5, .5], hop: [.08, 13] }, { o: flame(1.1, 'smug'), at: [1.4, 1.5, .5], hop: [.08, 15] }, say('SWELLING!', 0, 5.8, 1.83, '#e01b1b')], f: t => { b.userData.lv(clamp01(.15 + (t - 0.63) / 2.4)); s(t, .6, 0, 4.7, .5, 1, .5); } });
}
