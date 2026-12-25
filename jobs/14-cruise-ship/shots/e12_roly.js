// Meeru kinda baruvunna bomma choosaaraa: a roly-poly toy rocks on a table.
import { Wd, roly, room, say, show } from './cruise.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.6, 8.8], items: [{ o: roly(2.2, 'happy'), at: [0, 1.75, 1.4], sway: [.35, 6] }, say('HEAVY BOTTOM TOY', 0, 5.6, 0.73, '#ffd23c')] });
}
