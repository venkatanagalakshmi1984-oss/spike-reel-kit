// Smoke behind the haystack, and Grandfather on tiptoe
import { Wd, cam2, flat, hay, show, steam, stick, village } from './nst.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'gold' }); const hy = hay(1.75, 3.5); hy.position.set(.75, 0, -.7); scene.add(hy); const sm = steam(scene, 40, '#e9e7e6', .9); const st = stick(1.7);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.1, 2.7, 9.0], [.1, 2.4, 0], [0, 2.3, 7.4], [0, 2.15, 0]), who: [['tataD', -2.0, 2.9, [[0, 'dot angry flat THINK'], [1.07, 'wide up flat THINK']], { z: 1.2, mv: [[-.3, dur, -.85]], bob: .09, f: 8 }]], items: [], f: (t, { A }) => { sm(t * .75, .85, 1.45, 2.1, -1.5, 2.9, .5); st.visible = true; const c = A[0].card.position; st.position.set(c.x - .5, c.y + .85, 1.15); st.rotation.z = 1.2; if (!st.parent) scene.add(st); } });
}
