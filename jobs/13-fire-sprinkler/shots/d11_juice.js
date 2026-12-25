// Juice kaadu baabai: Baabai comes with a straw; juice is crossed out.
import { REACH, Wd, cross, flat, juice, say, show } from './sprink.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe3e3', '#ff9a9a'], cam: [3.0, 9.6, 8.8], who: [['babai', -1.0, 2.9, [[0, 'happy up open REACH'], [0.53, 'shock worried flat shrug']]]], items: [{ o: juice(1.4), at: [.85, 3.0, 1], pop: 0.03 }, { o: cross(1.9), at: [.85, 3.0, 1.4], pop: 0.40 }, say('NOT JUICE!', 0, 5.5, 0.42, '#ffd23c')], shake: [0.40] });
}
