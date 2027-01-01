// Petrol is light, water is heavy.
import { Wd, art, boom, canT, ez, flatT, pk, sayT, scaleT, tagT } from './fuel.js';
export async function build({ dur = 3.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.17 whoosh 2.87 boom 3.37
  return art(stage, dur, { bg: g => flatT(g, '#ffe9a8', '#f2994a'), fg: (g, t) => { const a = .26 * ez((t - 2.87) / .6) + .02 * Math.sin(t * 9) * (t > 3.47 ? Math.max(0, 1 - (t - 3.47)) : 0); scaleT(g, 540, 620, a, (x, y) => canT(g, x, y, pk(t, 1.61) * .95, '#e08a00', 'పెట్రోల్', 'j'), (x, y) => canT(g, x, y, pk(t, 2.85) * .95, '#2f7fd0', 'నీళ్ళు', 'a')); tagT(g, 'తేలిక', 240, 1060, null, null, '#1f9d4d', pk(t, 2.21), 72); tagT(g, 'బరువు', 840, 1150, null, null, '#e01b1b', pk(t, 3.29), 72); }, items: [sayT('అసలు విషయం ఇదే!', 0, 5.5, 0.57, '#8338ec')], shake: [3.37] });
}
