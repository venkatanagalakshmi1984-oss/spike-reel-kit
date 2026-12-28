// Okadaanilo okati irukkuni kadalavu: they lock into each other and do not move.
import { Wd, flat, say, show, stoneG } from './rail.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfd8e2', '#6f8296'], cam: [3.0, 9.6, 8.5], items: [...[[-1.05, 3.9, 1], [.05, 4.05, 7], [1.1, 3.85, 3], [-.6, 2.95, 4], [.55, 2.95, 9], [-1.15, 2.05, 5], [0, 1.95, 6], [1.15, 2.05, 11]].map(([x, y, i], k) => ({ o: stoneG(1.45, ['happy', 'smug', 'calm'][k % 3], i), at: [x * 1.9, 2.9 + (y - 2.9) * 1.8, .4 + k * .02], mv: [[0.03, 0.83, [x, y, .4 + k * .02], 'in']] })), say('LOCKED TOGETHER', 0, 5.75, 1.01, '#1f9d4d')], shake: [0.85] });
}
