// Tarvaata, aa isukani: the ship is full to the top; the engineer pulls the lever.
import { M, THREE, Wd, actor, box, clamp01, cyl, mesh, run, sea, ship } from './sea.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const wv = sea(stage); const s = ship({ load: 1.5 }); s.scale.setScalar(1.25); s.position.set(-.9, 0, -2.6); scene.add(s); scene.add(box(3.4, .25, 2, '#59636b', 0, .55, 2.2)); const lv = new THREE.Group(); lv.position.set(.55, .65, 2.5); scene.add(lv); lv.add(cyl(.05, 1.2, '#c9ced3', 0, .6, 0)); lv.add(mesh(new THREE.SphereGeometry(.15, 20, 14), M('#e01b1b'), 0, 1.25, 0));
  const a = await actor(stage, 'engineer', { a: { eyes: 'dot', brow: 'smug', mouth: 'smirk', arms: [[-60, 150, -110, 210, -62, 258], [60, 150, 130, 170, 205, 140]] }, b: { eyes: 'happy', brow: 'up', mouth: 'grin', arms: [[-60, 150, -110, 210, -62, 258], [60, 150, 140, 230, 250, 230]] } }, [-.55, .67, 2.3], 2.1);
  return run(stage, dur, [{ t: 0, pos: [0, 2.9, 11.2], look: [0, 2.2, 0], fov: 46 }, { t: dur, pos: [0, 2.6, 9.8], look: [0, 2.15, 0], fov: 46 }], t => { wv(t); const k = Wd.ease(clamp01((t - 1.10) / .25)); lv.rotation.z = .35 - 1.1 * k; a.set(k > .5 ? 'b' : 'a'); s.position.y = -.25 + .05 * Math.sin(t * 3); });
}
