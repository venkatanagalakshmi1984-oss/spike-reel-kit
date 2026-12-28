// Telikaina kappuki satruvu gaali: the light roof has an enemy, the wind.
import { Wd, clothP, flat, gust, say, show, windP } from './stadium.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#a9bccc', '#4a6076'], cam: [3.0, 9.6, 8.7], items: [{ o: clothP(2.3, 'worry'), at: [.75, 2.75, .5], jit: .015 }, { o: windP(2.5, 'angry'), at: [-3.6, 4.35, .8], mv: [[1.17, 1.77, [-.65, 4.35, .8], 'out']], bob: [.07, 9] }, { o: gust(1.4), at: [.95, 3.95, 1.0], pop: 1.87, jit: .04 }, say('THE ENEMY?', 0, 5.85, 1.27, '#1c1612', { hide: 1.82 }), say('WIND!', 0, 5.85, 1.85, '#e01b1b')], shake: [1.87] });
}
