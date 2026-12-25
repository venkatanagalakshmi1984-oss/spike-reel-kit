// Pakka building adugutundi nannu koodaa lopaliki pilustunnaaraa: the neighbour building tilts over the hole and asks.
import { Wd, clamp01, ground, house2, pit, say, show } from './park.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const p = pit(2.0); p.position.x = .9; scene.add(p); p.userData.set(2.6);
  return show(stage, dur, { set: 'none', cam: [3.5, 10.2, 9.4], items: [{ o: house2(1.7, 'worry'), at: [-1.0, 5.6, -.6], rot: 0, mv: [[0.50, 1.30, [-.65, 5.45, -.6]]], mood: [[1.30, 'shout']] }, say('CALLING ME IN?', 0, 3.4, 1.35, '#ffffff', { z: .4 })], f: (t, { I }) => { I[0].g.rotation.z = -.3 * Wd.ease(clamp01((t - 0.50) / .8)) + .03 * Math.sin(t * 12); } });
}
