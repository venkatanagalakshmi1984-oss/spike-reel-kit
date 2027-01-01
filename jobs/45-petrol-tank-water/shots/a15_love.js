// Ethanol likes water very much: it mixes at once.
import { Wd, art, dropT, ez, flatT, heartT, lerp, pk, sayT, txtT } from './fuel.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.43 pop 1.53 whoosh 2.03 ding 2.43
  return art(stage, dur, { bg: g => flatT(g, '#ffd3e2', '#ef6f9f'), fg: (g, t) => { const k = ez((t - 1.93) / .5), b = Math.sin(t * 9) * 10; dropT(g, lerp(270, 430, k), 780 + b, 165, '#35b27a', k > .5 ? 'j' : 'h'); txtT(g, 'ఇథనాల్', lerp(270, 400, k), 1090, 64, INK); dropT(g, lerp(810, 650, k), 780 - b, 165, '#3aa0ea', k > .5 ? 'j' : 'h'); txtT(g, 'నీళ్ళు', lerp(810, 680, k), 1090, 64, INK); heartT(g, 540, 470, 110, pk(t, 1.53) * (1 + .08 * Math.sin(t * 12))); }, items: [sayT('నీళ్ళంటే చాలా ఇష్టం!', 0, 5.5, 0.45, '#e01b1b', { hide: 2.03 }), sayT('వెంటనే కలిసిపోతుంది', 0, 5.5, 2.07, '#8338ec')] });
}
