// Today: a tear falls on the photo of the two friends
import { Wd, box, burst, cam2, cir, clamp01, drop, flatRoom, glow, line, photoCard, photoTex, pic, show } from './nst.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
    // night: true
    const ph = photoCard(await photoTex(false), 1.95); flatRoom(stage); ph.position.set(0, 3.05, 1.2); ph.rotation.z = .03; scene.add(ph); scene.add(box(6, .2, 3, '#7a4a2c', 0, .9, 0)); for (const s of [-1, 1]) { const a = pic(300, 900, .9, g => { line(g, [[s > 0 ? 250 : 50, 890], [150, 120]], '#1c1612', 44); cir(g, 150, 110, 62, '#1c1612', 0); }); a.position.set(s * 1.06, .98, 1.3); scene.add(a); } const td = drop(.24, 'none'); scene.add(td); const wet = glow(.1, '150,200,255', .9); wet.position.set(.34, 2.55, 1.25); scene.add(wet); const sp = burst(scene, 12, '#bfe6ff', .03); const T = 1.08;
    return show(stage, dur, { set: 'none', keys: cam2(dur, [0, 3.1, 6.9], [0, 2.95, 0], [.08, 3.05, 5.9], [.06, 2.95, 0]), f: t => { const u = clamp01((t - T + .5) / .5); td.visible = t > T - .5 && t < T; td.position.set(.34, 5.2 - 2.65 * u * u, 1.3); wet.visible = t > T; wet.scale.setScalar(.2 + .35 * clamp01((t - T) / .5)); wet.material.opacity = .8 - .4 * clamp01((t - T) / .6); sp(t, T, [.34, 2.55, 1.3], .6, .5); } });
}
