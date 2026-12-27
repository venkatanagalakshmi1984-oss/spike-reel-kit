// Nuvvu vedekkaavu, nuvvu ekkuva tinnaavu: one cell is red hot, another is round from too much charge.
import { Wd, cell, room, say, show, steam, teacher } from './ev.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const s = steam(scene, 20, '#ffffff', .4);
  return show(stage, dur, { set: 'room', cam: [2.9, 9.8, 8.9], items: [{ o: teacher(2.0, 'angry'), at: [0, 4.75, .3], jit: .012 }, { o: cell(1.05, 'worry', '#e0402a'), at: [-1.05, 2.65, 1.2], jit: .02 }, { o: cell(1.05, 'sleepy', '#1f9d4d'), at: [1.0, 2.65, 1.2], grow: [1.00, 1.40, 1, 1.08] }, say('TOO HOT!', -.95, 5.75, 0.30, '#e01b1b', { w: 1.9, hide: 1.00 }), say('TOO FULL!', .85, 5.75, 1.10, '#e07b30', { w: 2.0 })], shake: [0.30, 1.10], f: (t, { I }) => { s(t, .9, -1.05, 3.7, 1.5, 1.0, .3); if (t > 1.05) I[2].g.scale.x = 1.4; } });
}
