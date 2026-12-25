// Cinema vaallu manalni tadipesaaru: the viewer on the sofa is soaked by a bucket of film water.
import { HOLD, Wd, flow, pic, poly, room, rr, say, show, txt } from './sprink.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const f = flow(scene, 90, '#58b9f5', .1, .3); const clap = pic(560, 480, 1.8, g => { rr(g, 20, 160, 520, 300, 20, '#2f3239', '#1c1612', 16); txt(g, 'CINEMA', 280, 320, 110, '#fff', 460); g.save(); g.translate(20, 150); g.rotate(-.14); rr(g, 0, -80, 520, 80, 10, '#fff', '#1c1612', 14); for (let i = 0; i < 5; i++) poly(g, [[30 + i * 104, -6], [80 + i * 104, -74], [124 + i * 104, -74], [74 + i * 104, -6]], '#1c1612', 0); g.restore(); });
  return show(stage, dur, { set: 'room', cam: [2.9, 9.8, 9], who: [['babai', .3, 2.8, [[0, 'dot up smile hips'], [1.47, 'shock worried wavy HOLD +sweat']], { z: 1.4 }]], items: [{ o: clap, at: [-.7, 4.7, 1], pop: 0.07, sway: [.08, 9] }, say('SPLASH!', .6, 3.95, 1.57, '#2f7fd0', { w: 2.1, z: 1.9 })], shake: [1.52], f: t => f(t, t > 1.27 ? 1 : 0, [-.2, 4.4, 1.5], [.4, 2.75, 1.6], .3, .7, 2) });
}
