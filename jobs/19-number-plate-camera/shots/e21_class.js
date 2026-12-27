// Okato class pillaadi laagaa A P tommidi: the computer reads aloud like a first class child at the board.
import { Wd, board2, pcP, room, say, show, tile } from './plate.js';
export async function build({ dur = 3.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [3.0, 9.8, 8.9], items: [{ o: board2(3.7), at: [0, 4.4, -.5] }, ...[['A', 1.43], ['P', 1.91], ['9', 2.51]].map(([c, at], i) => ({ o: tile(c, .95), at: [-1.1 + i * 1.1, 4.5, .3], pop: at })), { o: pcP(1.7, 'shout'), at: [0, 2.6, 1.3], hop: [.12, 10], mood: [[0, 'happy'], [1.43, 'shout']] }, say('CLASS 1', 0, 6.0, 0.33, '#ffd23c', { w: 2 })], shake: [1.48, 1.93, 2.53] });
}
