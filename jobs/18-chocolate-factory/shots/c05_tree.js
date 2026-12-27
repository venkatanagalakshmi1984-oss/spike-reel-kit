// Chettu meeda, cocoa kaayalo: orange cocoa pods hang on the trunk of a tree.
import { Wd, cocoaTree, pod, say, show, yard } from './choco.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [3.1, 10, 9], items: [{ o: cocoaTree(3.5), at: [0, 3.0, .2] }, ...[[-.2, 2.6], [.35, 1.95], [.15, 3.0]].map(([x, y], i) => ({ o: pod(.75, false, i ? null : 'happy'), at: [x, y, .8 + i * .05], pop: 0.89 + i * .12, sway: [.1, 6 + i] })), say('COCOA TREE', 0, 5.85, 0.33, '#1f9d4d')] });
}
