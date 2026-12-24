// Kaani edaari isuka panikiraadu: Guy proudly offers a bucket of desert sand; a red cross slams on it.
import { M, Wd, actor, clamp01, cross, cyl, desert, run, sign } from './sea.js';
export async function build({ dur = 2.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  desert(stage); const s = sign('DESERT\nSAND', 2.5, 1.3, { bg: '#d98b2b', px: 230 }); s.position.set(.0, 3.75, -.6); scene.add(s); for (const x of [-1, 1]) scene.add(cyl(.07, 3.2, '#7a4a28', x, 1.6, -.72)); const x = cross(2.0); x.position.set(0, 3.75, .1); scene.add(x);
  const bk = `<path d="M-70 210 L-52 330 H52 L70 210Z" fill="#e63946" stroke="#1c1612" stroke-width="9"/><path d="M-66 212 Q0 130 66 212Z" fill="#e9c67c" stroke="#1c1612" stroke-width="9"/>`; const ar = [[-60, 150, -120, 210, -66, 262], [60, 150, 120, 210, 66, 262]]; const a = await actor(stage, 'guy', { a: { eyes: 'happy', brow: 'up', mouth: 'grin', arms: ar, extra: bk }, b: { eyes: 'shock', brow: 'worried', mouth: 'open', arms: ar, extra: bk, sweat: true } }, [0, 0, 1], 2.3);
  return run(stage, dur, [{ t: 0, pos: [0, 2.7, 9.4], look: [0, 2.35, 0], fov: 46 }, { t: dur, pos: [0, 2.6, 8.4], look: [0, 2.35, 0], fov: 46 }], t => { const k = clamp01((t - 1.52) / .12); x.visible = k > 0; x.scale.setScalar(2.2 - 1.2 * k); a.set(k ? 'b' : 'a'); a.bob(t, .05); }, { shake: t => t > 1.62 && t < 1.85 ? .05 : 0 });
}
