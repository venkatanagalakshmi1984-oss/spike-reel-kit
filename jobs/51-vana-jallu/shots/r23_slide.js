// The children slide down the rainbow
import { Wd, cam2, puffC, rainbow, show, splash, village } from './vj.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'after', g: 'grass', huts: false, palms: false, trees: false, d: { a: .25, n: 14 } }); const rb = rainbow(8, .46); rb.position.set(-3.3, -2.2, -.5); scene.add(rb); rb.userData.grow(1); for (const [x, y, w] of [[1.35, 1.0, 2.7], [-2.1, 1.4, 3.0], [.2, .3, 3.4]]) { const c = puffC(w, '#ffffff', x > 1 ? 'happy' : 'none'); c.position.set(x, y, .8); scene.add(c); } const S = [0, 1, 2].map(() => splash(scene, 1, .01));
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.2, 4.4, 9.2], [.3, 3.7, 0], [.4, 3.6, 8.2], [.5, 3.3, 0]), who: [['sita', 0, 1.8, 'happy up grin UP l:sit', { z: .5, bob: .001 }], ['raju', 0, 1.9, 'happy up grin UP l:sit', { z: .4, bob: .001 }], ['gopi', 0, 1.9, 'happy up open UP l:sit', { z: .3, bob: .001 }]], f: (t, { A }) => { A.forEach((a, i) => { const u = .44 - i * .17 + t * .14, an = 1.62 - u * 1.18, R = 8.05; a.card.position.x = -3.3 + Math.cos(an) * R; a.card.position.y = -2.2 + Math.sin(an) * R - .5; a.a.tilt = (an - Math.PI / 2) * .8 || .0001; }); } });
}
