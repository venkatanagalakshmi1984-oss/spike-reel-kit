// Okati alisipote migataavi pattukuntaayi: if one gets tired, the others hold on.
import { HOLD, Wd, flat, ropeG, say, show, zzz } from './lift.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.8, 8.8], items: [...[-1.35, -.45, .45, 1.35].map((x, i) => ({ o: ropeG(.85, 3.4, 'happy'), at: [x, 3.1, .5], hop: i === 1 ? undefined : [.06, 9], rot: i === 1 ? .1 : 0, mood: i === 1 ? [[0, 'happy'], [0.33, 'sleepy']] : [[0, 'calm'], [1.33, 'happy']] })), { o: zzz(.8), at: [-.1, 4.7, 1.0], pop: 0.53 }, say('ONE IS TIRED', 0, 5.75, 0.23, '#2f7fd0', { hide: 1.03 }), say('OTHERS HOLD ON!', 0, 5.75, 1.07, '#1f9d4d')] });
}
