// Kaani idi pagaloo raatree pani chestundi: but it works day and night.
import { Wd, grad, moonP, say, show, sunP, tbmS, wallD } from './metro.js';
export async function build({ dur = 3.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const M = tbmS(3.5, 'happy');
  return show(stage, dur, { set: st => { wallD(st, (g, W, H) => { grad(g, W, 1000, '#5cb8f5', '#fff0d2'); g.fillStyle = '#1a2350'; g.fillRect(450, 0, 450, H); g.fillStyle = '#a87a4c'; g.fillRect(0, 960, 450, 700); g.fillStyle = '#54402f'; g.fillRect(450, 960, 450, 700); g.fillStyle = '#1c1612'; g.fillRect(443, 0, 14, 960); }); }, cam: [3.0, 9.6, 8.5], items: [{ o: sunP(1.3), at: [-1.0, 4.45, .5], pop: 1.20, sway: [.15, 4] }, { o: moonP(1.2), at: [1.0, 4.45, .5], pop: 1.90 }, { o: M, at: [0, 2.75, .7], jit: .02 }, say('BUT IT WORKS...', 0, 5.8, 0.40, '#2f7fd0', { hide: 1.28 }), say('DAY AND NIGHT!', 0, 5.8, 1.33, '#e01b1b')], f: t => M.userData.turn(t * 5) });
}
