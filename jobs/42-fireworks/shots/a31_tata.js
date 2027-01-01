// Grandpa heard this, lit a sparkler and began to explain the science.
import { Wd, art, at, nightT, personD, pk, rr, sayT, sparT, txtT } from './fire.js';
export async function build({ dur = 4.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx zap 2.13 pop 2.83
  return art(stage, dur, { bg: g => nightT(g), fg: (g, t) => { const on = t > 2.03; personD(g, 340, 1240, 680, 'tata', on ? 'o' : 'h', 'hold'); sparT(g, 560, 840, .95, t, on ? 1 : 0); for (const [x, k] of [[790, 'kid'], [940, 'nani']]) personD(g, x, 1240, k === 'kid' ? 320 : 400, k, 'h', 'down'); at(g, 760, 560, pk(t, 2.73), () => { rr(g, -220, -90, 440, 180, 60, '#fff', INK, 15); txtT(g, 'సైన్స్...', 0, 8, 96, INK); }); }, items: [sayT('కాకరపువ్వొత్తి!', 0, 5.5, 1.33, '#e01b1b')] });
}
