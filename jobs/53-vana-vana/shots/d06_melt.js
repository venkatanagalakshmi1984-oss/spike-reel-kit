// His heart melts, and so does he
import { Wd, cam2, clamp01, h1, heart, puddle, rainFall, show, wetWorld } from './dd.js';
export async function build({ dur = 1.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, {}); const rn = rainFall(scene, 260, [0, -1], 9); const pd = puddle(scene, -.35, 1.3, 2.6, '#8fc4ea'); const H = Array.from({ length: 7 }, (_, i) => { const h = heart(.24 + h1(i) * .14); scene.add(h); return h; });
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.1, 2.1, 7.0], [.05, 1.75, 0], [0, 1.9, 6.2], [.05, 1.5, 0]), who: [['nanna', -.4, 2.7, [[0, 'happy up smile m:blush'], [.45, 'half up smile m:blush']], { z: 1.1, bob: .001 }], ['chinni', .72, 1.85, [[0, 'happy up grin HUGS m:tooth'], [.75, 'wide up open m:blush'], [1.05, 'happy up grin m:tooth+blush']], { z: 1.25, bob: .04, f: 9.4 }]], f: (t, { A }) => { rn(t); pd(t); const u = Wd.ease(clamp01((t - .35) / .75)); A[0].card.scale.set(1 + u * .55 + Math.sin(t * 12) * .03 * u, 1 - u * .52, 1); A[0].a.tilt = Math.sin(t * 9) * .05 * (.3 + u) || .0001; H.forEach((h, i) => { const v = (t * .9 + i / 7) % 1; h.position.set(-.4 + (h1(i) - .5) * 1.5, 1.2 + v * 2.4, 1.4); h.material.opacity = Math.sin(v * Math.PI); }); } });
}
