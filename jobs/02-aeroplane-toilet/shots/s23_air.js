// ikkada tosedi gaali: plane toilet, air spiralling in.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage(); lav(stage); const { scene } = stage; const s = sign('PLANE = AIR', 1.6, .38, { bg: '#e07b00', px: 122 }); s.position.set(.1, 2.5, -.6); scene.add(s); const d = dots(scene, 200, { r: .035, color: '#ffb52e', glow: .7 });
  return run(stage, dur, [{ t: 0, pos: [-.7, 2.4, 3.9], look: [.02, 1.2, -.4], fov: 46 }, { t: dur, pos: [-.2, 2.2, 3.4], look: [.02, 1.2, -.4], fov: 46 }], t => { s.scale.setScalar(popIn(t, .12)); for (let i = 0; i < 200; i++) { const k = (h1(i) + t * 1.5) % 1; const r = 1.0 * Math.pow(1 - k, 1.3) + .03, an = h1(i + 9) * 6.28 + k * 7; d.put(i, Math.cos(an) * r, .38 + 1.5 * Math.pow(1 - k, 1.6), -.4 + Math.sin(an) * r * .75, 1); } }, { shake: () => .006 });
}
