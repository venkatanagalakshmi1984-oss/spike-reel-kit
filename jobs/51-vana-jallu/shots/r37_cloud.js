// Up in the sky a cloud sends one more drop
import { Wd, cam2, clamp01, imp, puffC, show, wetWorld } from './vj.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
    const up = wetWorld(stage, { huts: false, palms: false }); const d = imp(.62, 'happy', 'chute'); scene.add(d); const c2 = puffC(2.3, '#dfe9ef', 'none'); c2.position.set(-1.5, 6.2, -1.5); scene.add(c2);
    return show(stage, dur, { set: () => up, keys: cam2(dur, [0, 4.2, 8.0], [0, 4.9, 0], [0, 3.7, 7.4], [0, 4.0, 0]), items: [{ o: puffC(3.5, '#ffffff', 'happy'), at: [.15, 5.35, 0], mood: [[0, 'smug'], [.75, 'happy']], pulse: [.03, 8] }], f: t => { const u = clamp01((t - .5) / 1.4); d.visible = t > .5; d.position.set(.15 + Math.sin(t * 4) * .2, 4.5 - u * 2.2, .5); d.scale.setScalar(.4 + .6 * clamp01((t - .5) / .3)); d.rotation.z = Math.sin(t * 4) * .16; } });
}
