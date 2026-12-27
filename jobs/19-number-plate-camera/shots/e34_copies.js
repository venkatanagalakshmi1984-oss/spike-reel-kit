// Photo baagaa vachindaa, rendu copylu pampandi: he asks for two copies of his photo.
import { Wd, flat, photoT, say, show } from './plate.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd98a', '#ff9d5c'], cam: [2.9, 9.6, 8.7], who: [['tata', -1.0, 2.9, [[0, 'happy up - THINK'], [1.53, 'happy smug - OPEN']], { z: 1.4 }]], items: [{ o: photoT(1.5), at: [.75, 3.2, 1.0], pop: 0.13, rot: .06 }, { o: photoT(1.5), at: [1.05, 3.6, .8], pop: 1.58, rot: -.12 }, say('GOOD PHOTO?', 0, 5.65, 0.13, '#ffd23c', { hide: 1.48 }), say('SEND 2 COPIES!', 0, 5.65, 1.53, '#e01b1b')], shake: [1.58] });
}
