// Rain begins: the little girl holds her hand out of the window, a drop lands on it
import { Wd, cam2, cir, clamp01, dream, imp, line, pic, rainFall, show, splash, weather, windowWall } from './dd.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    weather(stage, 'mon', 40, 200); windowWall(stage); const rn = rainFall(scene, 300, [0, 3.4], 6); const d = imp(.36, 'happy', 'none'); scene.add(d); const sp = splash(scene, 16, .045); const dr = dream(stage, { c: '214,236,240', a: .25, n: 0 }); const hn = pic(700, 300, .8, g => { line(g, [[30, 60], [300, 200, 560, 190]], '#1c1612', 34); cir(g, 590, 186, 54, '#1c1612', 0); }); hn.position.set(.56, 1.93, .9); scene.add(hn); const T = .76;
    return show(stage, dur, { set: () => dr, keys: cam2(dur, [.2, 3.2, 8.2], [.05, 3.0, 0], [.1, 3.0, 6.4], [.1, 2.75, 0]), who: [['nanna', -.72, 3.3, [[0, 'dot up smile'], [1.1, 'happy up grin']], { y: .85, z: -.8, bob: .02, f: 4.7 }], ['chinni', .2, 2.5, [[0, 'wide up open'], [T, 'happy up grin m:tooth'], [1.9, 'happy up grin m:tooth+blush']], { y: .62, z: -.35, bob: .03, f: 4.7 }]], f: t => { rn(t); const u = clamp01(t / T); d.visible = t < T; d.position.set(.84, 5.2 - 3.05 * u * u, 1.0); sp(t, T, [.84, 2.05, 1.05], .7, .55); hn.rotation.z = t > T ? .05 * Math.sin((t - T) * 20) * Math.exp(-(t - T) * 5) : 0; } });
}
