// They look at the moon, then at each other
import { Wd, cam2, clouds, cot, dots, glow, h1, heart, moon, moonP, show, sitY, village } from './vj.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'moon', g: 'grass', clouds: false, d: { c: '40,56,120', a: .4, n: 22, dust: '#fff2b0' } }); const ct = cot(3.3, 1.3); ct.position.set(0, 0, .3); scene.add(ct); const mn = moonP(1.25, 'happy'); mn.position.set(1.05, 4.55, -2); scene.add(mn); const st = dots(scene, 60, { r: .04, color: '#ffffff', glow: 2 }); for (let i = 0; i < 60; i++) st.put(i, (h1(i) - .5) * 9, 3.6 + h1(i + 200) * 5, -5, .4 + h1(i + 400));
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 2.7, 7.6], [0, 2.5, 0], [0, 2.5, 6.5], [0, 2.3, 0]), who: [['ravi', -.68, 2.5, [[0, 'wide up smile l:hang'], [.9, 'dot up smile l:hang m:blush'], [1.5, 'happy up smile l:hang m:blush']], { z: .95, y: sitY(2.5, .92, 345), bob: .012, f: 3 }], ['malli', .7, 2.35, [[0, 'wide up smile'], [1.0, 'dot up smile m:blush'], [1.45, 'happy up smile m:blush']], { z: .95, y: sitY(2.35, .92, 345), bob: .012, f: 3 }]], items: [{ o: heart(.4), at: [0, 3.35, 1], pop: 1.3, bob: [.07, 5] }] });
}
