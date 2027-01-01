// The rain attacks: an army of drops with spears comes down on parachutes
import { Wd, cam2, flat, h1, imp, rainFall, show, wetWorld } from './vj.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, { huts: false }); const rn = rainFall(scene, 200, [0, 0], 9); const A = Array.from({ length: 9 }, (_, i) => { const o = imp(.52 + h1(i) * .2, ['angry', 'smug', 'shout'][i % 3], i % 2 ? 'spear' : 'chute', i % 4 ? 1 : -1); scene.add(o); return o; });
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 3.2, 8.6], [0, 4.3, 0], [0, 2.9, 7.8], [0, 3.1, 0]), who: [['ravi', 0, 2.3, [[0, 'dot up flat'], [0.83, 'shock up open'], [1.53, 'shock worried open UP']], { z: 1.2, bob: .04, f: 9 }]], f: t => { rn(t); A.forEach((o, i) => { o.position.set(-1.5 + (i % 3) * 1.5 + (h1(i + 4) - .5) * .6 + Math.sin(t * 3 + i) * .08, 6.6 + Math.floor(i / 3) * 1.25 + h1(i) * .5 - t * 1.75, .2 + (i % 2) * .4); o.rotation.z = Math.sin(t * 4 + i) * .1; }); } });
}
