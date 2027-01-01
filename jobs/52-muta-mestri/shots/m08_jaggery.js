// Jaggery hugs her, and the foreman finds the bitterness sweet
import { BT2, Wd, boom, burst, cam2, clamp01, flat, heart, jaggery, market, popIn, show, sign, veg, vy } from './mk.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = market(stage, { sign: false }); const b = veg('bitter', 1.35, 'sad', 'down'); scene.add(b); const jg = jaggery(1.0, 'happy'); scene.add(jg); const yum = boom('YUM!', 1.35, '#ffe14a'); scene.add(yum); const sp = burst(scene, 30, '#ffd23c', .05);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 2.1, 8.2], [-.05, 1.95, 0], [-.05, 2.05, 7.6], [-.05, 1.9, 0]), who: [['mestri', .95, 2.7, [[0, 'dot up flat THINK'], [1.15, 'wide up grin THINK'], [1.6, 'happy up grin UP']], { z: .5, bob: .05, f: 5.25 }]], items: [{ o: heart(.5), at: [-.75, 2.55, 1.2], pop: .75, bob: [.07, 7] }], f: t => { const u = Wd.ease(clamp01(t / .6)); b.position.set(-.55, vy(1.35), .95); b.userData.mood(t < .6 ? 'sad' : 'happy'); b.rotation.z = Math.sin(t / BT2 * Math.PI) * .07; jg.position.set(-2.6 + 1.33 * u, .75 + Math.abs(Math.sin(t / BT2 * Math.PI)) * .16, 1.2); sp(t, .62, [-.9, 1.5, 1.3], 1.6, .8); yum.visible = t > 1.2; yum.scale.setScalar(Math.max(.001, popIn(t, 1.2))); yum.position.set(.35, 3.3, 1.2); } });
}
