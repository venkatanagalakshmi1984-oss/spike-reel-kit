// Ippudu lopaliki gudda poralu, steel teegalu vastaayi: a cloth layer and a bright steel coil arrive.
import { Wd, burst, cloth, factory, say, show, tyreGuy, wire } from './tyre.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = burst(scene, 40, '#ffffff', .07);
  return show(stage, dur, { set: 'factory', cam: [3.1, 10, 9.2], items: [{ o: tyreGuy(2.2, 'smooth', 'happy'), at: [0, 2.35, .4], sway: [.05, 6] }, { o: cloth(2.0), at: [-4, 4.1, 1], mv: [[0.77, 1.17, [-.75, 4.1, 1], 'out']], bob: [.08, 5] }, { o: wire(1.8), at: [4, 4.0, 1.1], mv: [[1.67, 2.02, [1.05, 4.0, 1.1], 'out']], bob: [.08, 6] }, say('CLOTH', -.9, 5.95, 1.17), say('STEEL WIRE', .6, 5.1, 2.07, '#2f7fd0', { w: 2.3 })], f: t => b(t, 2.07, [1.05, 4, 1.5], 1.4) });
}
