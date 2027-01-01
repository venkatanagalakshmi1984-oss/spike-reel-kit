// He has an idea: a banana leaf
import { Wd, bananaPlant, bulb2, cam2, clamp01, leafP, rainFall, show, splash, wetWorld } from './vj.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 320, [0, 1], 9); const bp = bananaPlant(1.25); bp.position.set(-1.0, 0, -.6); scene.add(bp); const b2 = bananaPlant(1.0); b2.position.set(-2.5, 0, -2); scene.add(b2); const sp = splash(scene, 16, .05); const lf = leafP(2.5); scene.add(lf);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.2, 2.7, 8.2], [0, 2.3, 0], [.1, 2.4, 7.2], [0, 2.1, 0]), who: [['ravi', .55, 2.55, [[0, 'dot up smirk GIVEL'], [.55, 'wide up smile UP'], [1.35, 'happy smug grin LEAF']], { z: 1.1, bob: .05, f: 8 }]], items: [{ o: bulb2(.62), at: [.55, 3.75, 1.1], pop: .12, hide: .85 }], f: (t, { A }) => { rn(t); const u = Wd.ease(clamp01((t - .7) / .6)); lf.visible = t > .6; lf.position.set(-.9 + 1.5 * u, 2.9 + .05 * u + Math.sin(u * Math.PI) * .7, 1.3); lf.rotation.z = 1.2 * (1 - u) + Math.sin(t * 5) * .03; A[0].card.position.x = .55; sp(t, .68, [-.8, 3.2, 1], .9, .5); } });
}
