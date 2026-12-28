// Andulo kaddeelni padukobedataaru: the rods are laid to sleep in them.
import { Wd, flat, say, show, slat, zzz } from './pencil.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const N = [0, 1, 2, 3, 4, 5, 6, 7].map(i => slat(3.5, 8, i + 1));
  return show(stage, dur, { set: ['flat', '#5a6bb8', '#1a2142'], cam: [3.0, 9.6, 8.5], items: [...N.map(o => ({ o, at: [0, 3.0, .4] })), { o: zzz(.9), at: [1.2, 4.7, .9], pop: 1.37, sway: [.08, 5] }, say('GOOD NIGHT, RODS!', 0, 5.7, 1.62, '#ffd23c')], f: (t, { I }) => { const k = Math.min(7, Math.max(0, Math.floor((t - 0.07) / .16))); for (let i = 0; i < 8; i++) I[i].g.visible = i === k; } });
}
