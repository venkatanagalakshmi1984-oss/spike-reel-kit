// Deenni elaa chestaaru: how is it made?
import { Wd, flat, pack, say, show } from './ev.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe08a', '#ff9d5c'], cam: [3.0, 9.6, 8.8], items: [{ o: pack(3.2, 'happy'), at: [0, 3.2, .4], sway: [.08, 6] }, say('HOW IS IT MADE?', 0, 5.2, 0.15, '#e01b1b')] });
}
