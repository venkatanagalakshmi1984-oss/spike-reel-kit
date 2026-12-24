// Kaani maa taatayya maatram: Taatayya inspects a glass of water with deep suspicion.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const v = valley(stage, {}); const gl = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-26 -44 L-20 36 L20 36 L26 -44Z" fill="#e6f6ff" stroke="#1c1612" stroke-width="7"/><path d="M-23 -16 L-19 32 L19 32 L23 -16Z" fill="#49b0f5"/></g>`; const ar = [[-60, 150, -90, 230, -92, 300], [60, 150, 140, 150, 150, 70]];
  const a = await actor(stage, 'tata', { a: { eyes: 'half', brow: 'smug', arms: ar, extra: TATA + gl(150, 38) }, b: { eyes: 'dot', brow: 'angry', arms: ar, extra: TATA + gl(150, 38) } }, [-10.1, 0, 7.4], 2.25);
  return run(stage, dur, [{ t: 0, pos: [-10.9, 1.7, 13.6], look: [-10, 1.6, 5], fov: 46 }, { t: dur, pos: [-9.9, 1.75, 11.7], look: [-9.95, 1.5, 5], fov: 44 }], t => { v.tick(t); a.set(t > 1.00 ? 'b' : 'a'); a.bob(t, .015, 4); });
}
