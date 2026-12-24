// Anduke oka ratri, neella tank peekesi: night, engineer drags the water tank away on a cart.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage; airport(stage, { night: true });
  stage.hemi.intensity = 1.1; for (const [x, z] of [[-2.2, 3], [3.4, 2.4]]) { const l = new THREE.PointLight('#ffc98a', 26, 16, 2); l.position.set(x, 4.2, z); scene.add(l); }
  const c = new THREE.Group(); const tk = waterTank(.85, 2.3); tk.position.set(0, 1.45, 0); c.add(tk); c.add(box(2.5, .12, 1.3, '#8a5a34', 0, .52, 0)); for (const x of [-.8, .8]) for (const z of [-.6, .6]) { const w = cyl(.26, .12, '#17181a', x, .26, z); w.rotation.x = Math.PI / 2; c.add(w); } scene.add(c);
  const rope = cyl(.025, 1.1, '#d9c39a', 0, 0, 0); scene.add(rope);
  const pull = m => ({ eyes: 'half', brow: 'angry', mouth: m, sweat: true, arms: [[-60, 150, 30, 210, 118, 240], [60, 150, 110, 200, 130, 260]] });
  const a = await actor(stage, 'engineer', { a: pull('grin'), b: pull('wavy') }, [0, 0, .4]); a.tilt = .13;
  return run(stage, dur, [{ t: 0, pos: [1.0, 3.4, 10], look: [.9, 1.9, -2], fov: 48 }, { t: dur, pos: [.35, 1.7, 8.6], look: [.3, 1.6, -2], fov: 48 }], t => { const x = 1.55 - .45 * t; c.position.set(x + .55, 0, 0); a.card.position.x = x - 1.6; a.set(Math.floor(t * 4) % 2 ? 'a' : 'b'); a.bob(t, .06, 9); rope.position.set(x - .9, 1.0, .3); rope.rotation.z = 1.15; });
}
