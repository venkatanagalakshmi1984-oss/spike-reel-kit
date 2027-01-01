// How do they meet in the middle?
import { Wd, art, flatT, pk, qT, sayT, tbmT } from './utrain.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.60
  return art(stage, dur, { bg: g => flatT(g, '#e9dcff', '#8a63d2'), fg: (g, t) => { const d = Math.sin(t * 2.4) * 90; tbmT(g, 400, 800 - d, .68, t, { spin: 1, m: 'o', s: '1' }); tbmT(g, 680, 800 + d, .68, t, { spin: 1, m: 'o', f: -1, s: '2', c: '#8fd6fb' }); qT(g, 540, 520, 110, pk(t, 0.50) * (1 + .05 * Math.sin(t * 9))); }, items: [sayT('ఎలా కలుస్తారు?', 0, 5.5, 0.50, '#8338ec')] });
}
