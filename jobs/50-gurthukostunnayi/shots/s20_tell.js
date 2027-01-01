// At school: he tells on his friend to the teacher
import { Wd, cam2, flat, guava, school, show, village, whisper } from './nst.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'noon', huts: false }); const sc = school(); sc.position.set(1.0, 0, -3); scene.add(sc);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-.3, 2.6, 8.6], [0, 2.05, 0], [0, 2.3, 7.0], [.1, 1.95, 0]), who: [['gopi', -1.2, 2.15, 'happy up grin f:mouth', { z: .1, bob: .03, f: 9 }], ['master', .98, 3.1, [[0, 'dot flat flat'], [1.07, 'wide angry flat hips']], { z: .5, bob: .012, f: 3 }], ['raju', -.05, 2.35, [[0, 'dot smug smirk f:tell'], [0.87, 'half smug open f:tell'], [1.27, 'dot smug smirk point']], { z: 1.3, bob: .03, f: 7 }]], items: [{ o: guava(.34), at: [-1.09, 1.3, .25] }, { o: whisper(.55), at: [.44, 1.95, 1.4], hide: 1.27, pulse: [.12, 16] }] });
}
