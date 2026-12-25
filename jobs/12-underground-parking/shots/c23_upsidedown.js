// Ante building talakindulugaa perugutundi: a building hangs upside down from the ground and grows down.
import { HOLD, Wd, ground, house2, say, show } from './park.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const h = house2(2.0, 'happy', '#ffb3d1');
  return show(stage, dur, { set: 'none', cam: [3.3, 10, 9], items: [{ o: h, at: [0, 2.9, -.6], rot: Math.PI, grow: [0, 1.53, .4, 1.1] }, say('UPSIDE DOWN!', 0, 6.0, 0.88, '#ffd23c')], who: [['babai', -1.4, 1.5, 'shock up open HOLD', { y: 4.4, z: -.4 }]], f: (t, { I }) => { I[0].g.position.y = 4.4 - 1.52 * I[0].g.scale.y; I[0].g.rotation.z = Math.PI + .06 * Math.sin(t * 8); } });
}
