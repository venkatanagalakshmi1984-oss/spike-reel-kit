// Ante, intlo tosedi neellu: home toilet, blue water pouring from the cistern.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 2 } = {}) {
  const stage = Wd.makeStage(); const { scene } = stage; const ns = m => { m.castShadow = false; scene.add(m); return m; };
  const tile = canvasTex(512, 512, (c, W, H) => { c.fillStyle = '#c7dce6'; c.fillRect(0, 0, W, H); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) rr(c, i * 128 + 4, j * 128 + 4, 120, 120, 8, (i + j) % 2 ? '#eaf6fb' : '#d8edf5'); });
  ns(mesh(new THREE.BoxGeometry(6, 5, .1), new THREE.MeshStandardMaterial({ map: tile, emissive: '#fff', emissiveMap: tile, emissiveIntensity: .1, roughness: .3 }), 0, 2.5, -1.2)); ns(box(6, .1, 6, '#b98a5a', 0, -.05, 1.5));
  const tl = toilet('home'); tl.scale.setScalar(1.25); scene.add(tl); const s = sign('HOME = WATER', 2.0, .46, { bg: '#1d7fe0', px: 118 }); s.position.set(-.22, 2.75, -1); scene.add(s);
  const d = dots(scene, 170, { r: .06, color: '#2f9bff', glow: .5 });
  return run(stage, dur, [{ t: 0, pos: [1.3, 2.7, 4.9], look: [0, 1.35, -.3], fov: 46 }, { t: dur, pos: [.5, 2.5, 4.4], look: [0, 1.35, -.3], fov: 46 }], t => { s.scale.setScalar(popIn(t, .25)); for (let i = 0; i < 170; i++) { const k = (h1(i) + t * 1.2) % 1; const an = h1(i + 9) * 6.28 + k * 8; if (k < .4) { const q = k / .4; d.put(i, (h1(i + 3) - .5) * .5, 1.55 - q * .7, -.72 + q * .35, .9); } else { const q = (k - .4) / .6, r = .42 * (1 - q) + .03; d.put(i, Math.cos(an) * r, .8 - q * .35, Math.sin(an) * r * 1.15, .9 - q * .3); } } });
}
