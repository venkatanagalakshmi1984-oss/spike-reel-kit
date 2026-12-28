// vaadu nidrapoyaadu: at night the watchman sleeps on his chair; the thief walks past with the mangoes.
import { Wd, man, mask, move, orchard, plastic, sack, show, watch, zzz } from './people.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  const c = plastic(); c.scale.setScalar(.95); c.position.set(-.85, 0, -.1); scene.add(c); return show(stage, dur, { set: s => orchard(s, { night: true, store: [0, -3.8] }), items: [{ o: man('watch', 2.6, 'sleepy tummy/tummy', { sit: true }), at: [-.85, .12, .7], pulse: [.015, 5] }, { o: man('raju', 2.2, 'sly side/up sack -', { mask: true }), at: [3.3, 0, .9], mv: [[0.32, 1.02, [1.25, 0, .9], 'out']], hop: [.12, 12] }, ...[0, 1, 2].map(i => ({ o: zzz(.5 + i * .16), at: [-.1 + i * .42, 3.75 + i * .55, .9], pop: 0.32 + i * .2, bob: [.07, 5] }))], f: move(stage, dur, [0, 2.8, 8.8], [.05, 2.8, 8.4], [0, 2.8, 0]) });
}
