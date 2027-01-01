// One more secret is near the chest.
import { Wd, art, ez, landT, lerp, look, pk, qT, sayT, statT, tagT } from './statue.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 1.03 pop 1.33
  return art(stage, dur, { fg: (g, t) => { const k = ez((t - 0.83) / .8); look(g, 540, lerp(690, 600, k), lerp(1, 2, k), () => { landT(g); statT(g, 540, 1190, .88, { core: 1, a: 1 - .8 * k }); }); qT(g, 540, 760, 130, pk(t, 1.43) * (1 + .05 * Math.sin(t * 10))); tagT(g, 'ఛాతీ', 880, 980, null, null, '#fff', pk(t, 1.23), 66); }, items: [sayT('ఇంకో రహస్యం!', 0, 5.5, 0.53, '#8338ec')] });
}
