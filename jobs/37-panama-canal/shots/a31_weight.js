// Endukante appudu ticket baruvuni batti: because the ticket then went by weight.
import { Wd, flat, plateW, say, show } from './canal.js';
export async function build({ dur = 3.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.6, 8.4], who: [['guy', 0, 2.4, 'happy up grin UP shirt:#e01b1b', { z: .8, y: 1.75, bob: .04 }]], items: [{ o: plateW(1.9), at: [0, 1.6, 1.0] }, say('WHY SO CHEAP?', 0, 5.75, 0.27, '#2f7fd0', { hide: 1.37 }), say('TICKET BY WEIGHT!', 0, 5.75, 1.44, '#e01b1b')] });
}
