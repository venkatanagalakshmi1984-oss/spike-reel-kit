// Kaallu, battalu, pakka sandulo irukkokundaa doorangaa unchadaaniki: to keep feet and clothes away so they do not get stuck in the side gap.
import { Wd, arrow2, clamp01, flat, gapP, say, show } from './esc.js';
export async function build({ dur = 4.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = gapP(3.7);
  return show(stage, dur, { set: ['flat', '#d9dee3', '#98a4ae', false], cam: [3.0, 9.6, 8.2], items: [{ o: G, at: [0, 3.35, .5] }, { o: arrow2(.7, '#e01b1b'), at: [.97, 5.05, .9], rot: -Math.PI / 2, pop: 1.67, hide: 3.07, bob: [.1, 9] }, say('FEET, CLOTHES...', 0, 5.75, 0.21, '#2f7fd0', { hide: 1.63 }), say('GAP AT THE SIDE!', 0, 5.75, 1.67, '#e01b1b', { hide: 3.07 }), say('KEEPS THEM AWAY', 0, 5.75, 3.11, '#1f9d4d')], f: t => G.userData.set(clamp01((t - 0.77) / 1.2)) });
}
