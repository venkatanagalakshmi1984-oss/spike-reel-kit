// Photo kosam velli pelli chesi vachchaadu: he went for a photo and helped with a wedding.
import { Wd, burst, church, flat, say, show } from './holmes.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const B = burst(stage.scene, 60, '#ffd23c', .06);
  return show(stage, dur, { set: st => church(st), cam: [2.9, 9.8, 8.7], who: [['bride', -1.25, 2.8, 'happy up grin', { z: 1.0 }], ['groom', 0, 3.0, [[0, 'wide worried flat'], [1.97, 'half worried smirk shrug']], { z: 1.4 }], ['norton', 1.25, 2.9, 'happy up grin wave', { z: 1.0 }]], items: [say('WEDDING DONE!', 0, 5.6, 1.61, '#1f9d4d')], f: t => B(t, 1.61, [0, 4.4, 1.6], 2.4, 1.2) });
}
