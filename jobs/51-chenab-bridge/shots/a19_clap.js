// Then everybody clapped!
import { Wd, archT, art, deckT, gorgeT, h1, personD, rr, sayT } from './chenab.js';
export async function build({ dur = 2.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx ding 0.60 pop 0.90 pop 1.20 pop 1.50
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { archT(g); deckT(g); for (let i = 0; i < 40; i++) { const q = (h1(i) + t * .7) % 1; rr(g, 60 + h1(i + 3) * 960, 300 + q * 860, 28, 18, 4, ['#e01b1b', '#ffd23c', '#1f9d4d', '#8338ec'][i % 4], INK, 5); } for (let i = 0; i < 5; i++) { const b = Math.abs(Math.sin(t * 9 + i)) * 30; personD(g, 170 + i * 185, 1230 - b, 400, ['guy', 'pinni', 'guy', 'kid', 'guy'][i], 'h', 'up', { body: ['#ff8a1a', '#8338ec', '#2f7fd0', '#1f9d4d', '#e01b1b'][i] }); } }, items: [sayT('చప్పట్లు!', 0, 5.5, 0.60, '#8338ec')] });
}
