// security chief ni chesaadu: the monkey gets a cap, a uniform and a badge.
import { Wd, burst, chief, jungle, monkey, move, say, show } from './sheru.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const bz = burst(scene, 34, '#ffd23c', .08); return show(stage, dur, { set: s => jungle(s, { store: [0, -4.2] }), items: [{ o: monkey(2.7, 'worry shrug/shrug'), at: [0, 0, .4], hide: 0.95 }, { o: chief(2.7, 'shock down/down'), at: [0, 0, .4], pop: 0.95, mood: [[1.32, 'happy salute/hips']] }, say('SECURITY\nCHIEF', 0, 5.3, 0.99, '#2f7fd0', { z: 1.1 })], shake: [[0.97, .07]], f: (m => t => { m(t); bz(t, 0.95, [0, 3, 1.2], 2.6, .9); })(move(stage, dur, [0, 2.9, 9.2], [0, 3.1, 8.6], [0, 3.0, 0], [0, 3.15, 0])) });
}
