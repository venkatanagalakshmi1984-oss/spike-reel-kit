// Neella baruvuki vimanam levalekapoyindi: plane with a giant tank on its back wheelies down the runway and cannot lift.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage(); const { scene } = stage; airport(stage, { plane: false });
  const p = airliner(); scene.add(p); p.rotation.order = 'YXZ'; const tk = waterTank(2.1, 7.5); tk.position.set(-1, 4.3, 0); p.userData.body.add(tk); for (const x of [-3.5, 0, 2]) { const s = mesh(new THREE.TorusGeometry(2.25, .1, 8, 40), M('#3a3f44'), x, 4.2, 0); s.rotation.y = Math.PI / 2; p.userData.body.add(s); }
  for (let x = -80; x < 80; x += 7) { const m = mesh(new THREE.PlaneGeometry(3.6, .5), M('#fff'), x, .035, 0); m.rotation.x = -Math.PI / 2; scene.add(m); }
  const sm = puffs(scene, 16, '#d9dde0', 2);
  return run(stage, dur, [{ t: 0, pos: [22, 4.5, 21], look: [0, 4.2, 0], fov: 50 }, { t: dur, pos: [24, 3.4, 17], look: [3, 4.2, 0], fov: 50 }], t => {
    const x = -6 + 3.4 * t; const k = Math.max(0, Math.sin(t * 3.3 - .8)); p.position.set(x, k * .35, 0); p.rotation.z = k * .13; p.userData.body.scale.y = 1 - .05 * Math.abs(Math.sin(t * 9)) * (1 - k);
    p.rotation.y = -.35; sm.forEach((s, i) => { const q = (h1(i) + t * 1.3) % 1; s.position.set(x - 1.4 - q * 5, .5 + q * 1.6, (i % 2 ? 1.8 : -1.8) + 1 * q); s.material.opacity = (1 - q) * .7; s.scale.setScalar(1 + q * 2.4); });
  }, { shake: t => .02 });
}
