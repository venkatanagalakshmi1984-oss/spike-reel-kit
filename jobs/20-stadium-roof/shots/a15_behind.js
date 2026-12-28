// Daani stambhaalu seetla venakaala untaayi: its columns stand behind the seats.
import { Wd, arrow2, cutP, flat, say, show } from './stadium.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe9b8', '#f0a04a'], cam: [3.0, 9.4, 8.5], items: [{ o: cutP(3.8), at: [0, 3.0, .3], hide: 0.32 }, { o: cutP(3.8, { col: '#e01b1b' }), at: [0, 3.0, .32], pop: 0.07 }, ...[-1, 1].map(s => ({ o: arrow2(.8, '#ffd23c'), at: [s * 1.2, 4.75, .9], rot: -Math.PI / 2 - s * .5, pop: 0.37, bob: [.08, 9] })), say('BEHIND THE SEATS', 0, 5.6, 0.93, '#1f9d4d')], f: (t, { I }) => { I[1].g.scale.setScalar(I[0].g.scale.x); I[0].g.visible = t < 0.27; I[1].g.visible = t >= 0.27; } });
}
