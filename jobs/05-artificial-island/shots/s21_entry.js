// "Idi naa island, entry padi roopaayalu": Taatayya in shades rules a tiny sand heap with an ENTRY 10 rupees board.
import { M, TATA, Wd, actor, cyl, isle, popIn, run, sign, valley } from './sea.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const v = valley(stage, {}); const I = isle(1.5, .55, { palms: 0 }); I.position.set(-10, -.3, 3.6); scene.add(I); const s = sign('ENTRY\n\u20B910', 1.35, 1.05, { bg: '#c8202a', px: 270 }); s.position.set(-9.25, 1.95, 3.9); scene.add(s); scene.add(cyl(.05, 1.6, '#7a4a28', -9.25, .8, 3.84));
  const TW = TATA.slice(TATA.indexOf('<path d="M-26 32')); const a = await actor(stage, 'tata', { a: { eyes: 'shades', brow: 'none', pose: 'hips', extra: TW }, b: { eyes: 'shades', brow: 'none', pose: 'wave', extra: TW } }, [-10.25, .2, 4.0], 1.95); const b = await actor(stage, 'guy', { a: { eyes: 'half', brow: 'flat', mouth: 'flat' }, b: { eyes: 'wide', brow: 'up', mouth: 'open', pose: 'shrug' } }, [-10.95, -.6, 6.9], 1.9); const c = await actor(stage, 'lady', { a: { eyes: 'dot', brow: 'flat', mouth: 'flat' }, b: { eyes: 'happy', brow: 'up', mouth: 'grin', pose: 'point' } }, [-9.05, -.6, 6.9], 1.9);
  return run(stage, dur, [{ t: 0, pos: [-10, 2.2, 13], look: [-10, 1.75, 4], fov: 46 }, { t: dur, pos: [-10, 2.1, 12.6], look: [-10, 1.75, 4], fov: 46 }], t => { v.tick(t, .02); s.scale.setScalar(popIn(t, 1.14)); a.set(t > 1.14 ? 'b' : 'a'); a.bob(t, .04, 6); b.set(t > 1.40 ? 'b' : 'a'); c.set(t > 1.70 ? 'b' : 'a'); b.bob(t, .04, 9); c.bob(t, .04, 8); });
}
