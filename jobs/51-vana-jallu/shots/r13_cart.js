// A bullock cart splashes mud over him
import { Wd, cam2, cart, flat, puddle, rainFall, show, splash, wetWorld } from './vj.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 380, [0, 1], 9); const ct = cart(); scene.add(ct); const pd = puddle(scene, .2, .9, 3.6, '#b08a5a'); const sp = splash(scene, 60, .09); sp(-1, 0, [0, 0, 0]); scene.children.forEach(o => { if (o.renderOrder === 7) o.material.color.set('#8a5e36'); });
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-.2, 2.4, 8.4], [0, 1.9, 0], [.2, 2.2, 7.0], [.2, 1.85, 0]), who: [['ravi', .75, 2.5, [[0, 'happy up grin wave'], [.95, 'shock up open UP'], [1.35, 'half flat flat m:mud'], [2.0, 'dot flat flat m:mud']], { z: 1.5, bob: .03, f: 7 }]], f: t => { rn(t); pd(t); const x = -8.5 + t * 6.2; ct.position.set(x, 0, -.7); ct.userData.roll(t * 8); sp(t, .95, [.2, .2, 1.7], 2.3, .9); } });
}
