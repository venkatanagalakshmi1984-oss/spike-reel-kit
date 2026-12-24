// Raatripoota ice kalipi posaaru: at night, ice cubes rain into the concrete mixer.
import { THREE, Wd, actor, bubble, h1, ice, mixer, nightSand, popIn, run } from './dubai.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  /* night: true */ nightSand(stage); const m = mixer(); m.scale.setScalar(.95); m.position.set(-.05, 0, 0); scene.add(m); const I = Array.from({ length: 22 }, () => { const c = ice(.34); scene.add(c); return c; }); const a = await actor(stage, 'worker', { a: { eyes: 'happy', brow: 'up', mouth: 'grin', arms: [[-60, 150, -130, 100, -140, 0], [60, 150, 130, 100, 140, 0]] } }, [1.3, 0, 1.6], 1.9, .7); const lb = bubble('ICE', 1.6, .75, { px: 420, bg: '#c8f0ff' }); lb.position.set(1.2, 4.3, .5); scene.add(lb); const L = new THREE.PointLight('#ffe0a8', 40, 18); L.position.set(1, 5, 5); scene.add(L);
  return run(stage, dur, [{ t: 0, pos: [0, 2.9, 10.6], look: [0, 2.4, 0], fov: 46 }, { t: dur, pos: [0, 2.7, 9.6], look: [0, 2.3, 0], fov: 46 }], t => { m.userData.drum.rotation.y = t * 5; lb.scale.setScalar(popIn(t, 0.95)); a.bob(t, .09, 9); I.forEach((c, i) => { const u = (h1(i) + t * 1.1) % 1; c.position.set(-1.75 + (h1(i + 20) - .5) * .7 * (1 - u), 6 - 3.6 * u * u, .1); c.rotation.set(t * 4 + i, t * 3 + i, 0); c.visible = u < .97; }); });
}
