// But now ethanol is mixed into petrol.
import { Wd, art, at, clamp01, ez, faceT, flatT, pk, poly, rr, sayT, txtT } from './fuel.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.93 pop 1.73 rush 2.13
  return art(stage, dur, { bg: g => flatT(g, '#d9c8ff', '#7a4fd0'), fg: (g, t) => { const k = ez((t - 2.03) / .5); at(g, 540, 1180, 1, () => { poly(g, [[-230, -420], [230, -420], [200, 0], [-200, 0]], 'rgba(255,255,255,.85)', 18); const h = 220 + 100 * clamp01((t - 2.08) / .8); poly(g, [[-204 - h * .03, -h], [204 + h * .03, -h], [190, -12], [-190, -12]], '#ffb31a', 0); txtT(g, 'పెట్రోల్', 0, -110, 84, '#fff'); }); if (k > .5) { g.fillStyle = '#4fd0a8'; g.fillRect(560, 560, 34, 360); } at(g, 690, 520, pk(t, 1.71), () => { rr(g, -90, -170, 180, 300, 40, '#1f9d4d', INK, 15); rr(g, -40, -220, 80, 60, 12, '#fff', INK, 12); faceT(g, 0, -60, 54, 'h'); txtT(g, 'ఇథనాల్', 0, 70, 52, '#fff', 160); }, -1.0 * k); }, items: [sayT('పెట్రోల్ + ఇథనాల్', 0, 5.5, 0.83, '#1f9d4d')] });
}
