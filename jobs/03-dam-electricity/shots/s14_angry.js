// "Current adigite goda kadataava?": Taatayya leads the shouting, waving his stick.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const v = valley(stage, {}); const stick = `<path d="M150 -60 L150 160" stroke="#7a4a28" stroke-width="15" stroke-linecap="round"/><path d="M150 -60 q0 -36 -34 -30" stroke="#7a4a28" stroke-width="15" fill="none" stroke-linecap="round"/>`; const ar = [[-60, 150, -110, 210, -62, 258], [60, 150, 130, 130, 150, 50]];
  const c = await crowd(stage, 10, { cx: -10, cz: 5.9, w: 7.6, rows: 2, dz: .5 }); const a = await actor(stage, 'tata', { a: { eyes: 'dot', brow: 'angry', mouth: 'open', arms: ar, extra: stick + TATA.replace(/<path d="M-26 32[^>]*>/, '') }, b: { eyes: 'dot', brow: 'angry', mouth: 'shout', arms: ar, extra: stick + TATA.replace(/<path d="M-26 32[^>]*>/, '') } }, [-10.1, 0, 7.6], 2.2);
  return run(stage, dur, [{ t: 0, pos: [-9.6, 1.7, 13.4], look: [-10, 1.6, 5], fov: 46 }, { t: dur, pos: [-10, 1.7, 11.8], look: [-10, 1.5, 5], fov: 46 }], t => { v.tick(t); c.tick(t, .07); a.set(Math.floor(t * 7) % 2 ? 'a' : 'b'); a.bob(t, .08, 10); });
}
