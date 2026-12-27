// Lightlu levu, evaroo leru: total darkness, only his eyes; empty chairs.
import { Wd, eyes, flat, say, show } from './cctv.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#0a0d1c', '#141a33', false], cam: [3.0, 9.4, 8.6], items: [{ o: eyes(1.5), at: [0, 3.6, .5], sway: [.03, 5], mv: [[0.80, 1.10, [-.35, 3.6, .5]], [1.30, 1.60, [.35, 3.6, .5]]] }, say('NO LIGHTS', 0, 5.6, 0.10, '#4a4f57', { hide: 0.90 }), say('NOBODY HERE', 0, 5.6, 0.95, '#4a4f57')] });
}
