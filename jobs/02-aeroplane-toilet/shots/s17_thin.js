// Choodandi, paina aakasam-lo gaali palchaga untundi: cruising high, only a few air dots drift outside.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 3.45 } = {}) {
  const stage = Wd.makeStage(); const { scene } = stage; const p = airliner({ gear: false }); scene.add(p); p.position.y = -3.3; p.rotation.y = -.55; clouds(stage, 10);
  const cl = T.cloudTex(); const C = []; for (let i = 0; i < 26; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: cl, transparent: true, depthWrite: false, fog: false })); s.userData.billboard = true; s.scale.set(40, 20, 1); scene.add(s); C.push(s); }
  const d = dots(scene, 16, { r: .3, color: '#4fd2ff', glow: .7 });
  const lab = sign('THIN AIR', 9, 2.1, { bg: '#1d6fd1', px: 170 }); lab.position.set(1, 9.2, -2); scene.add(lab);
  return run(stage, dur, [{ t: 0, pos: [20, 7, 40], look: [1.5, 1, 0], fov: 50 }, { t: dur, pos: [10, 5, 38], look: [1, 1.2, 0], fov: 50 }], t => { p.position.y = -3.3 + Math.sin(t * 1.5) * .25; const k = popIn(t, 1.2); lab.scale.setScalar(k); lab.lookAt(stage.camera.position);
    C.forEach((s, i) => s.position.set(((h1(i) * 160 - t * 9 + 160) % 160) - 80, -17 - h1(i + 30) * 12, -50 + h1(i + 60) * 60)); for (let i = 0; i < 16; i++) d.put(i, ((h1(i) * 22 - t * 3 + 44) % 22) - 11, -7 + h1(i + 80) * 15, 3 + h1(i + 120) * 8); });
}
