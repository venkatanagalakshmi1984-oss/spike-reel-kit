// The first god he prayed to: the village temple with Mother
import { Wd, cam2, diya, dots, ganesh, glow, h1, show, temple, village } from './nst.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = village(stage, { k: 'noon', huts: false }); const tm = temple(); tm.position.set(0, 0, -3.6); scene.add(tm); const lf = dots(scene, 40, { r: .05, color: '#ff9a1f', glow: .5 }); const gl = glow(3, '255,190,90', .6); gl.position.set(0, 2.1, -4.2); scene.add(gl); const gn = ganesh(1.25); gn.position.set(0, 1.72, -4.6); scene.add(gn); const D = [-.8, .8].map(x => diya(scene, x, .55, -2.1, .9));
    return show(stage, dur, { set: () => up, keys: cam2(dur, [-.5, 4.3, 11.2], [0, 3.2, -2], [0, 2.3, 8.8], [0, 2.75, -2], 46), who: [['ammaS', 1.1, 3.0, 'happy up smile f:pray', { z: .5, bob: .015, f: 3 }], ['raju', -1.0, 2.2, 'happy up smile f:pray', { z: .8, bob: .02, f: 4 }]], f: t => { tm.userData.bell.rotation.z = Math.sin(t * 7.3) * .5; D.forEach(d => d(t)); for (let i = 0; i < 40; i++) { const u = (h1(i) + t * .28) % 1; lf.put(i, (h1(i + 50) - .5) * 5.4 + Math.sin(t * 2 + i) * .2, 6.4 * (1 - u), -1 + h1(i + 99) * 2.4); } } });
}
