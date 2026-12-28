// Konnichotla kappu pratyeka gudda telika kaani gattidi: a special cloth, light but strong.
import { Wd, clothP, flat, say, show } from './stadium.js';
export async function build({ dur = 4.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfeeff', '#6fb7e6'], cam: [3.0, 9.8, 8.7], items: [{ o: clothP(3.6, 'happy'), at: [0, 3.5, .5], bob: [.12, 5], sway: [.04, 4] }, say('SPECIAL CLOTH', 0, 5.75, 1.26, '#2f7fd0', { hide: 2.38 }), say('LIGHT...', 0, 5.75, 2.42, '#ffd23c', { hide: 3.40 }), say('BUT STRONG!', 0, 5.75, 3.46, '#e01b1b')], shake: [3.50] });
}
