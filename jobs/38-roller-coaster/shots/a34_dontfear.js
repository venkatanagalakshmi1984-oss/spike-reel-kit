// Pakka seat aayana maa baabai cheyyi pattukuni, bhayapadakandi annaadu: the man in the next seat held Baabai's hand and said, don't be afraid.
import { T, Wd, bigCar, heart, parkS, say, show } from './coaster.js';
export async function build({ dur = 3.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => parkS(st), cam: [2.9, 9.5, 8.3], items: [{ o: bigCar(3.3, [['babai', 'w', 0], ['man', 'h', 0]]), at: [0, 2.85, .5] }, { o: heart(.6), at: [.05, 3.35, .9], pop: 1.80, pulse: [.1, 8] }, say('THE MAN BESIDE HIM', 0, 5.75, 0.40, '#2f7fd0', { hide: 2.45 }), say('"DON\'T BE AFRAID!"', 0, 5.75, 2.54, '#1f9d4d')] });
}
