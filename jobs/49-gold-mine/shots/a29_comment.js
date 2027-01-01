// If you had a ton of rock, would you break it? Tell us in the comments.
import { Wd, art, at, boulT, commT, flatT, pk, qT, rr, sayT, txtT } from './mine.js';
export async function build({ dur = 4.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 2.07 pop 2.97
  return art(stage, dur, { bg: g => flatT(g, '#d8f3ff', '#4b9fd8'), fg: (g, t) => { boulT(g, 375, 930, .88, t > 2.07 ? 'o' : 'j', 24); txtT(g, '1 టన్ను', 375, 1180, 76, INK); at(g, 660, 640, t < 2.89 ? 1 : 0, () => { rr(g, -20, -30, 40, 300, 10, '#b5793f', INK, 13); rr(g, -100, -90, 200, 104, 16, '#59636b', INK, 15); }, -.5 + .25 * Math.sin(t * 6)); qT(g, 850, 660, 110, pk(t, 2.02, 2.87) * (1 + .05 * Math.sin(t * 9))); commT(g, 800, 560, pk(t, 2.93) * (1 + .06 * Math.sin(t * 12))); }, items: [sayT('మీ దగ్గర ఉంటే...', 0, 5.5, 0.37, '#2f7fd0', { hide: 2.01 }), sayT('పగలగొడతారా?', 0, 5.5, 2.07, '#8338ec', { hide: 2.89 }), sayT('కామెంట్‌లో చెప్పండి!', 0, 5.5, 2.93, '#e01b1b')] });
}
