// One hour, half an hour: he is frozen in an ice block
import { GB, Wd, cam2, clockP, coldP, dots, glow, h1, iceP, show, winter } from './gg.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = winter(stage, { fogN: 22, d: { c: '190,220,255', a: .6 } }); stage.hemi.color.set('#b8d4ff'); const ck = clockP(1.35); ck.position.set(1.0, 3.9, .3); scene.add(ck); const ic = iceP(1.9, 2.9); scene.add(ic); const cg = coldP(1.35, 'smug'); scene.add(cg); const sf = dots(scene, 70, { r: .035, color: '#ffffff', glow: .8 });
    return show(stage, dur, { set: () => up, keys: cam2(dur, [.2, 2.5, 8.6], [.1, 2.4, 0], [.1, 2.4, 7.9], [.15, 2.35, 0]), who: [['ravi', -.45, 2.45, 'wide worried wavy f:belly m:cold', { z: .7, bob: .001, jit: .02 }]], f: t => { ck.userData.h[0].rotation.z = -t * 9; ck.userData.h[1].rotation.z = -t * .9; ck.rotation.z = Math.sin(t * 30) * .05; ic.position.set(-.45 + Math.sin(t * 42) * .012, 1.42, .95); cg.position.set(1.14, 1.5 + Math.sin(t * 4) * .12, .9); cg.rotation.z = Math.sin(t * 5) * .1; cg.userData.mood(Math.floor(t / GB) % 2 ? 'happy' : 'smug'); for (let i = 0; i < 70; i++) { const u = (h1(i) + t * .35) % 1; sf.put(i, (h1(i + 80) - .5) * 6 + Math.sin(t + i) * .3, 6 * (1 - u), -1 + h1(i + 160) * 3); } } });
}
