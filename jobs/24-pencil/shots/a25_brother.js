// Maa tammudiki koodaa ide pettaali: my brother needs the same fix.
import { Wd, say, show, yard } from './pencil.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.9, 9.8, 8.7], who: [['guy', -1.7, 2.6, 'happy up open UP shirt:#ffb703', { z: 1.0, bob: .3, f: 12, mv: [[0.07, 1.57, 1.5, 'lin']] }]], items: [say('HE NEEDS SIDES TOO!', 0, 5.6, 0.12, '#8338ec')] });
}
