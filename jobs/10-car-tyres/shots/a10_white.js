// Asalu sahaja rubber nallagaa undadu, tellagaa untundi: black rubber is crossed out; real rubber is creamy white.
import { Wd, burst, cross, rubber, say, show, tree, yard } from './tyre.js';
export async function build({ dur = 3.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = burst(scene, 50, '#ffe14a', .08);
  return show(stage, dur, { set: ['yard', { houses: false }], cam: [3.0, 10.2, 9.4], items: [{ o: tree(2.9), at: [-1.1, 2.3, -.4] }, { o: rubber(2.0, '#2f3239', 'worry'), at: [.8, 2.9, 1], pop: 0.57, hide: 2.27 }, { o: cross(1.9), at: [.8, 2.9, 1.4], pop: 1.47, hide: 2.27 }, { o: rubber(2.1, '#fffaf0', 'happy'), at: [.8, 2.9, 1], pop: 2.27, hop: [.15, 8] }, say('REAL RUBBER', .1, 5.4, 0.67), say('WHITE!', .8, 4.5, 2.47, '#1f9d4d')], f: t => b(t, 2.32, [.8, 3, 1.4], 2) });
}
