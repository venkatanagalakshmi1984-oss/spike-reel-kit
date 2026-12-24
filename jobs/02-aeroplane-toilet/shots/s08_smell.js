// Kampu... cockpit daaka vellindi: green stink rolls into the cockpit, both pilots react.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 2 } = {}) {
  const stage = Wd.makeStage(); const { scene } = stage; const ns = m => { m.castShadow = false; scene.add(m); return m; };
  ns(box(5, 4, .1, '#5d6b78', 0, 2, -2.2, { emissive: '#5d6b78', emissiveIntensity: .15 })); ns(box(1.05, 2.5, .06, '#1b2229', 0, 1.6, -2.12)); const door = ns(box(1, 2.5, .08, '#a9b8c4', .85, 1.6, -1.8)); door.rotation.y = -1.0;
  for (const s of [-1, 1]) { ns(box(.1, 4, 5, '#6b7a88', s * 1.75, 2, 0, { emissive: '#6b7a88', emissiveIntensity: .1 })); }
  const pn = canvasTex(1024, 512, (c, W, H) => { c.fillStyle = '#20262d'; c.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { c.fillStyle = ['#e63946', '#ffd35c', '#53d86a', '#9fb3c4', '#4aa8ff'][Math.floor(h1(i) * 5)]; c.beginPath(); c.arc(40 + (i % 15) * 67, 60 + Math.floor(i / 15) * 120, 15, 0, 7); c.fill(); } });
  const bk = ns(mesh(new THREE.PlaneGeometry(3.4, 1.6), new THREE.MeshStandardMaterial({ map: pn, emissive: '#fff', emissiveMap: pn, emissiveIntensity: .5 }), 0, 3.5, -2.1));
  for (const s of [-.56, .56]) { ns(box(.95, 1.3, .16, '#27303a', s, 1.05, -.5)); }
  ns(box(3.6, .55, .7, '#2a3138', 0, .55, .75)); const pn2 = ns(mesh(new THREE.PlaneGeometry(3.4, .5), new THREE.MeshStandardMaterial({ map: pn, emissive: '#fff', emissiveMap: pn, emissiveIntensity: .4 }), 0, .56, 1.11));
  ns(box(5, 3, .1, '#1b2229', 0, -1.2, 1.12)); ns(box(6, 2, .1, '#20262d', 0, 5.2, -2.05)); blueSky(stage); const A = []; const pinch = [[-60, 150, -90, 230, -60, 260], [60, 150, 110, 120, 14, 24]];
  for (const s of [-.56, .56]) A.push(await actor(stage, 'pilot', { ok: { eyes: 'dot', mouth: 'smile', pose: 'wheel', seated: true }, ew: { eyes: 'shock', brow: 'worried', mouth: 'wavy', arms: pinch, seated: true, sweat: true }, ew2: { eyes: 'half', brow: 'angry', mouth: 'frown', arms: pinch, seated: true } }, [s, -.05, -.15], 2.2));
  const p = puffs(scene, 30, '#8fd41f', 1.0);
  return run(stage, dur, [{ t: 0, pos: [0, 1.75, 5.6], look: [0, 1.45, -.5], fov: 46 }, { t: dur, pos: [0, 1.65, 4.8], look: [0, 1.45, -.5], fov: 46 }], t => {
    A.forEach((a, i) => { a.set(t < .5 + i * .12 ? 'ok' : Math.floor(t * 4 + i) % 3 ? 'ew' : 'ew2'); a.bob(t, .025, 9); });
    p.forEach((s, i) => { const k = clamp01(t * 1.0 - h1(i) * .7 + .15); s.position.set((h1(i + 40) - .5) * 3.2 * k + Math.sin(t * 2 + i) * .08, 1 + h1(i + 20) * 2.2, -2 + k * 2.6 * h1(i + 60)); s.material.opacity = k * .2; s.scale.setScalar(.5 + k * .9); }); });
}
