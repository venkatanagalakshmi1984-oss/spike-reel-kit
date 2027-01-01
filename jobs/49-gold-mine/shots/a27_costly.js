// Because it is so hard, gold is so costly.
import { Wd, art, at, boom, cir, flatT, pk, poly, ringT, sayT, txtT } from './mine.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.47 boom 2.27
  return art(stage, dur, { bg: g => flatT(g, '#ffe0ec', '#e0709c'), fg: (g, t) => { ringT(g, 540, 800, 1.5 * (1 + .02 * Math.sin(t * 7))); at(g, 830, 560, pk(t, 2.17), () => { poly(g, [[-120, -110], [150, -110], [150, 110], [-120, 110], [-210, 0]], '#1f9d4d', 17); cir(g, -140, 0, 17, '#fff', 8); txtT(g, '₹₹₹', 20, 6, 110, '#fff'); }, .1); }, items: [sayT('ఇంత కష్టం!', 0, 5.5, 0.27, '#8a6a44', { hide: 1.57 }), sayT('అందుకే అంత ఖరీదు!', 0, 5.5, 1.63, '#e01b1b')] });
}
