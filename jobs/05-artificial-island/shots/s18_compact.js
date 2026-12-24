// Isukani gattigaa kudistaaru: the shaking grains squeeze together into one tight hug.
import { THREE, Wd, clamp01, grain, h1, mesh, run, sandMat, sky } from './sea.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  sky(stage); const sm = sandMat(1); sm.map.repeat.set(5, 3); scene.add(mesh(new THREE.BoxGeometry(40, 20, 1), sm, 0, 0, -.6)); const G = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const a = grain('rough', 'worry', .82), b = grain('rough', 'love', .82); scene.add(a, b); G.push([a, b, c, r]); }
  return run(stage, dur, [{ t: 0, pos: [0, 0, 8], look: [0, 0, 0], fov: 46 }, { t: dur, pos: [0, 0, 7.6], look: [0, 0, 0], fov: 46 }], t => { const k = Wd.ease(clamp01((t - 0.30) / .75)); G.forEach(([a, b, c, r], i) => { const s = 1.06 - .33 * k; const m = k > .85; a.visible = !m; b.visible = m; for (const g of [a, b]) { g.position.set((c - 1.5 + (r % 2 ? .25 : -.25) * k) * s, .75 + (r - 2) * s * .95, i * .01); g.position.x += (1 - k * .8) * .035 * Math.sin(t * 60 + i * 2); g.rotation.z = (h1(i) - .5) * 1.4 * (1 - k) + .05 * Math.sin(t * 6 + i); } }); }, { shake: t => t < 1.10 ? .035 : 0 });
}
