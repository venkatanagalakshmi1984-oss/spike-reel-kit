// bayata aakasaniki connect chesadu: crane up along the pipe into the starry sky.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 2 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage; airport(stage, { night: true, plane: false }); stage.hemi.intensity = 1.2; scene.fog.far = 900;
  const p = airliner({ night: true }); p.position.set(-1, 0, -16); p.rotation.y = -2.2; scene.add(p);
  scene.add(tube([[-1, 4.4, -14], [0, 7, -13], [1.6, 11, -14], [.4, 17, -16], [1.6, 24, -20], [1.2, 34, -26]], .42, '#e4ebf1', { metalness: .8, roughness: .2, emissive: '#5b7088', emissiveIntensity: .5 }));
  const st = dots(scene, 260, { r: .38, color: '#ffffff', glow: 3 }); for (let i = 0; i < 260; i++) st.put(i, (h1(i) - .5) * 220, 18 + h1(i + 300) * 130, -120 - h1(i + 600) * 30, .4 + h1(i + 900) * .8);
  const moon = mesh(new THREE.SphereGeometry(5, 32, 24), new THREE.MeshBasicMaterial({ color: '#fff3cf', fog: false }), -14, 58, -105); moon.castShadow = false; scene.add(moon);
  const fl = dots(scene, 40, { r: .16, color: '#8fe3ff', glow: 2 });
  return run(stage, dur, [{ t: 0, pos: [3, 3.2, 8], look: [0, 6, -14], fov: 52 }, { t: dur, pos: [2, 8, 9], look: [.4, 22, -20], fov: 56 }], t => { for (let i = 0; i < 40; i++) { const k = (h1(i) + t * .8) % 1; fl.put(i, 1.2 + (h1(i + 70) - .5) * 5 * k, 30 + k * 9, -24 - k * 4, 1 - k); } });
}
