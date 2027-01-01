// The sparkler went out. Grandpa did not stop!
import { Wd, art, nightT, personD, pk, sayT, sparT, tagT } from './fire.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 1.03 pop 2.63
  return art(stage, dur, { bg: g => nightT(g), fg: (g, t) => { const on = t < 1.03; personD(g, 340, 1240, 680, 'tata', Math.sin(t * 16) > 0 ? 'o' : 'h', 'hold'); sparT(g, 560, 840, .95, t, on ? 1 : 0); for (const [x, k] of [[790, 'kid'], [940, 'nani']]) personD(g, x, 1240, k === 'kid' ? 320 : 400, k, on ? 'h' : 'z', 'down'); for (let i = 0; i < 3; i++) if (t > 1.13) tagT(g, ['సైన్స్...', 'ఇంకా...', 'తర్వాత...'][i], 620 + (i % 2) * 200, 720 - i * 130, null, null, '#fff', pk(t, 1.23 + i * .5), 60); }, items: [sayT('ఒత్తి ఆరిపోయింది!', 0, 5.5, 0.33, '#4a4f57', { hide: 2.03 }), sayT('తాతయ్య ఆగలేదు!', 0, 5.5, 2.07, '#e01b1b')] });
}
