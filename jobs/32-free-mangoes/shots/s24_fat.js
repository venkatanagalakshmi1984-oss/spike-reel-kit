// Kaani Tiger ki chadavadam raadu: but Tiger cannot read, he ate every mango.
import { T, Wd, fatTiger, freeBoard, h1, orchard, play, say, seed, tree } from './mango.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const tr = tree(scene, { x: .1, s: .9, z: -2.4, n: 0 }), d = fatTiger(3.5); const S = Array.from({ length: 16 }, (_, i) => ({ o: seed(.42), at: [-1.9 + (i % 8) * .54 + h1(i) * .2, .16 + (i > 7 ? .22 : 0), 2.0 + h1(i + 5) * .5], rot: h1(i + 9) * 3 }));
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [.4, 2.6, 6.2], [.45, 2.1, 0]], [0.50, [.4, 2.7, 6.6], [.4, 2.2, 0]], [1.30, [0, 3.3, 10.4], [0, 3.0, 0]], [dur, [0, 3.2, 9.9], [0, 2.9, 0]]],
    items: [{ o: freeBoard(2.1, 3.6), at: [-.85, 0, -.2] }, { o: d, at: [.1, 1.42, 1.4] }, ...S, { ... say("CAN'T READ!", .1, 5.55, 1.60, '#e01b1b'), fit: 0 }],
    f: (t, { I }) => { tr.sway(t); d.userData.wag(t); const k = .035 * Math.sin(t * 6); I[1].g.scale.set(1 + k * .4, 1 + k, 1); I[1].g.position.y = 1.42 + k * 1.2; } });
}
