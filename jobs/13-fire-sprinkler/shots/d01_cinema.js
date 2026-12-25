// Cinemaallo choose untaaru: a cinema hall; a hero in dark glasses on the big screen.
import { Wd, cinema, flat, say, show } from './sprink.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  cinema(stage);
  return show(stage, dur, { set: 'none', cam: [2.8, 9.6, 8.8], who: [['guy', 0, 2.5, 'shades flat smirk hips', { z: -1.6, y: .7 }]], items: [say('CINEMA', 0, 5.6, 0.12, '#ffd23c')] });
}
