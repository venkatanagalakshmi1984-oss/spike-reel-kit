// What about the wind? It is built for 266 km an hour.
import { Wd, art, at, boom, bridgeT, ez, gorgeT, gustT, lerp, pk, railT, rr, sayT, tickT, txtT, windT } from './chenab.js';
export async function build({ dur = 6.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.63 rush 1.93 boom 3.23 ding 4.93
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { bridgeT(g); railT(g, 610, 546, .5, { n: 2, m: 'h' }); gustT(g, 190, 780, .8 * pk(t, 0.23), 'a'); windT(g, t, 1, 640, 1120, 9, 250, 1280); at(g, 640, 850, pk(t, 1.93), () => { rr(g, -270, -130, 540, 250, 44, '#fff', INK, 16); txtT(g, String(Math.round(lerp(50, 266, ez((t - 1.93) / 1.3)))), 0, -34, 160, '#e01b1b'); txtT(g, 'కి.మీ / గంట', 0, 72, 66, INK); }); tickT(g, 880, 1080, 90, pk(t, 4.93)); }, items: [sayT('గాలి సంగతి?', 0, 5.5, 0.33, '#2f7fd0', { hide: 4.73 }), sayT('తట్టుకుంటుంది!', 0, 5.5, 4.77, '#1f9d4d')] });
}
