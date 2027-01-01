// Going by train on this bridge, would you look down? Tell us in the comments!
import { Wd, arrT, art, bridgeT, commT, ez, gorgeT, lerp, pk, qT, railT, sayT } from './chenab.js';
export async function build({ dur = 4.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 2.67 pop 3.47
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { bridgeT(g); railT(g, lerp(-100, 800, t / 4), 546, .5, { n: 3, m: t > 2.37 ? 'o' : 'h' }); arrT(g, 540, 640, 540, 880, '#ffd23c', 40, t < 3.37 ? ez((t - 2.27) / .4) : 0); qT(g, 540, 1020, 120, pk(t, 2.57, 3.39) * (1 + .05 * Math.sin(t * 9))); commT(g, 540, 930, pk(t, 3.43) * 1.3 * (1 + .06 * Math.sin(t * 12))); }, items: [sayT('కిందకి చూస్తారా?', 0, 5.5, 2.27, '#8338ec', { hide: 3.37 }), sayT('కామెంట్‌లో చెప్పండి!', 0, 5.5, 3.41, '#e01b1b')] });
}
