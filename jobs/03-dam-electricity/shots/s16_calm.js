// Aayana cool-ga annadu, "okka varshaakaalam aagandi": shades, tea, one finger up in front of the finished wall.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 4.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const v = valley(stage, {}); dam(stage, { X: 14 }); const mug = `<g transform="translate(-118 205)"><rect x="-26" y="-34" width="52" height="58" rx="8" fill="#e63946" stroke="#1c1612" stroke-width="7"/><path d="M-28 -20 q-26 4 -20 24 q6 14 22 10" fill="none" stroke="#1c1612" stroke-width="8"/></g>`; const L = [-60, 150, -80, 250, -100, 215], up = [60, 150, 130, 150, 140, 40];
  const a = await actor(stage, 'engineer', { sip: { eyes: 'shades', brow: 'none', mouth: 'smirk', arms: [L, [60, 150, 90, 230, 92, 300]], extra: mug }, say: { eyes: 'shades', brow: 'none', mouth: 'open', arms: [L, up], extra: mug }, say2: { eyes: 'shades', brow: 'none', mouth: 'smile', arms: [L, up], extra: mug } }, [-5, 0, 6.6], 2.2);
  return run(stage, dur, [{ t: 0, pos: [-11.2, 1.6, 9.4], look: [-3, 2.2, 5.6], fov: 48 }, { t: dur, pos: [-9.4, 1.6, 8.6], look: [-3, 1.75, 5.7], fov: 46 }], t => { v.tick(t); a.set(t < 2.13 ? 'sip' : t < 3.48 && Math.floor(t * 8) % 2 ? 'say' : 'say2'); a.bob(t, .012); });
}
