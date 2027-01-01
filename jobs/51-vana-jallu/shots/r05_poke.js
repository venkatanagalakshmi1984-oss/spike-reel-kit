// The spears poke him, he hops
import { Wd, cam2, imp, puddle, rainFall, show, splash, wetWorld } from './vj.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 260, [0, 1], 8); const pd = puddle(scene, 0, 1.5, 2.6); const sp = splash(scene, 18, .05);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 2.2, 7.2], [0, 2.0, 0], [0, 2.1, 6.4], [0, 1.95, 0]), who: [['ravi', 0, 2.5, [[0, 'shock worried open OPEN l:dance1'], [.35, 'wide worried shout UP l:dance2'], [.75, 'shock worried open OPEN l:dance1'], [1.15, 'wide worried shout UP l:dance2'], [1.55, 'shock worried open OPEN l:dance1']], { z: 1.3, bob: .34, f: 9 }]], items: [{ o: imp(.6, 'angry', 'spear', 1), at: [-1.15, 2.9, 1.0], mv: [[0, .2, [-.85, 2.75, 1]], [.4, .55, [-1.15, 2.9, 1]], [.75, .95, [-.85, 2.75, 1]], [1.2, 1.35, [-1.15, 2.9, 1]]] }, { o: imp(.6, 'smug', 'spear', -1), at: [1.15, 2.9, 1.0], mv: [[.2, .4, [.85, 2.75, 1]], [.6, .75, [1.15, 2.9, 1]], [1, 1.2, [.85, 2.75, 1]], [1.5, 1.6, [1.15, 2.9, 1]]] }, { o: imp(.55, 'shout', 'spear', 1), at: [.1, 4.2, .9], mv: [[.3, .5, [-.1, 3.7, .9]], [.7, .9, [.1, 4.2, .9]], [1.1, 1.3, [-.1, 3.7, .9]]] }], f: t => { rn(t); pd(t); const k = Math.floor(t / .35); sp(t, k * .35 + .2, [0, .15, 1.6], .9, .4); } });
}
