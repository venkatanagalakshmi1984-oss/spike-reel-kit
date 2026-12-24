// Punaadi lekapote adi illu kaadu, ooyala: without a foundation the house swings from ropes with dizzy Baabai on board.
import { THREE, Wd, actor, box, clamp01, cyl, layers, roof, run, yard } from './ninety.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage, { houses: false }); const P = new THREE.Group(); scene.add(P); for (const x of [-2.3, 2.3]) P.add(cyl(.12, 6.6, '#8a4a22', x, 3.3, -.4)); P.add(box(4.9, .7, .3, '#8a4a22', 0, 6.7, .05)); const S = new THREE.Group(); S.position.set(0, 6.6, -.2); scene.add(S); for (const x of [-1.3, 1.3]) S.add(cyl(.05, 4.6, '#f4e3b5', x, -2.3, 0)); S.add(box(3.4, .2, 2, '#c98b3c', 0, -4.7, 0)); const w = layers(2.6, 1.5, 7, .2); w.position.y = -4.6; S.add(w); const rf = roof(3.1, .95, 2.1); rf.position.y = -3.2; S.add(rf); const a = await actor(stage, 'babai', { a: { eyes: 'shock', brow: 'up', mouth: 'shout', pose: 'shrug' } }, [0, -4.6, 1.05], 1.7, .36, S);
  return run(stage, dur, [{ t: 0, pos: [0, 3.6, 11.6], look: [0, 3.5, 0], fov: 46 }, { t: dur, pos: [0, 3.5, 10.8], look: [0, 3.5, 0], fov: 46 }], t => { const k = .05 + .16 * clamp01((t - 1.27) / .8); S.rotation.z = k * Math.sin(t * 5); });
}
