// Aravai ella kritam Dubai ante: sixty years ago, nothing but sand and a tiny DUBAI board.
import { M, THREE, Wd, actor, bubble, cyl, desert, h1, mesh, popIn, run, sign } from './dubai.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  desert(stage); const s = sign('DUBAI', 2.6, 1.0, { bg: '#0f7f8f', px: 300 }); s.position.set(.1, 3.7, 0); s.rotation.z = -.06; scene.add(s); scene.add(cyl(.08, 3.3, '#7a4a28', .1, 1.6, -.1)); const y = bubble('60 YEARS AGO', 2.5, .62, { px: 180, bg: '#ffbe0b' }); y.position.set(.1, 4.9, .1); scene.add(y);
  const tw = new THREE.Group(); scene.add(tw); for (let i = 0; i < 9; i++) { const r = mesh(new THREE.TorusGeometry(.36, .025, 6, 24), M('#8a6a35')); r.rotation.set(h1(i) * 6, h1(i + 9) * 6, 0); tw.add(r); }
  const a = await actor(stage, 'guy', { a: { eyes: 'dot', brow: 'flat', mouth: 'flat' }, b: { eyes: 'wide', brow: 'up', mouth: 'wavy', pose: 'shrug' } }, [-.95, 0, 1], 2.2);
  return run(stage, dur, [{ t: 0, pos: [0, 2.9, 10.4], look: [0, 2.7, 0], fov: 46 }, { t: dur, pos: [0, 2.7, 8.8], look: [0, 2.65, 0], fov: 46 }], t => { y.scale.setScalar(popIn(t, 0.30)); a.set(t > 1.05 ? 'b' : 'a'); a.bob(t, .03); tw.position.set(3 - t * 2.6, .4 + Math.abs(Math.sin(t * 5)) * .3, 1.8); tw.rotation.z = t * 7; });
}
