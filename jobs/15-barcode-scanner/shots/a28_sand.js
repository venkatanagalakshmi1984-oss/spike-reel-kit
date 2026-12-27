// Isukalo vellato geetalu geesaadu: four fingers draw four lines in the sand.
import { SAND, Wd, clamp01, hand2, pic, sandLine, sandS, say, show } from './barcode.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const X = t => 2.0 - 3.6 * clamp01((t - 0.15) / 1.8);
  return show(stage, dur, { set: st => sandS(st), cam: [3.0, 9.4, 8.7], items: [...[0, 1, 2, 3].map(i => ({ o: sandLine(4.8), at: [1.0, 4.33 - i * .4, -.5] })), { o: pic(100, 100, 6, g => { g.fillStyle = '#f0d08c'; g.fillRect(0, 0, 100, 100); }), at: [0, 3.7, -.3] }, { o: hand2(2.4), at: [2.0, 3.55, .8] }, say('4 LINES IN SAND', 0, 5.7, 1.40, '#e01b1b')], f: (t, { I }) => { const x = X(t); I[5].g.position.x = x + .85; I[4].g.position.x = x - 3.0; } });
}
