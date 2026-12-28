// security chief ni chesaadu: Raju gets a uniform, a cap and a badge.
import { Wd, burst, chief, man, move, orchard, say, show } from './people.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const bz = burst(scene, 34, '#ffd23c', .08); return show(stage, dur, { set: s => orchard(s, { store: [0, -4.2] }), items: [{ o: man('raju', 2.9, 'worry shrug/shrug'), at: [0, 0, .4], hide: 0.68 }, { o: man('chief', 2.9, 'shock down/down'), at: [0, 0, .4], pop: 0.68, mood: [[1.02, 'happy salute/hips']] }, say('SECURITY\nCHIEF', 0, 5.35, 0.72, '#2f7fd0', { z: 1.1 })], shake: [[0.70, .07]], f: (m => t => { m(t); bz(t, 0.68, [0, 3, -.2], 3.4, .9); })(move(stage, dur, [0, 2.9, 9.2], [0, 3.1, 8.7], [0, 3.05, 0], [0, 3.2, 0])) });
}
