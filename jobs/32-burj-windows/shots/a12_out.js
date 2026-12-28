// Pani modalavvagaane bayatiki vachi manushulu unna tottini mellagaa kindaki dimputaayi: when work starts they come out and slowly lower the people in a cradle.
import { Wd, cable, cradP, glassS, machP, say, show } from './burjw.js';
export async function build({ dur = 5.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => glassS(st), cam: [3.0, 9.8, 8.7], who: [['engineer', -.05, 1.5, 'happy up smile wave', { z: .95, y: 2.95, bob: 0 }], ['worker', .85, 1.5, 'happy up grin wave', { z: .95, y: 2.95, bob: 0 }]], items: [{ o: machP(2.4, 'happy'), at: [-2.6, 5.0, .6], mv: [[0.47, 1.57, [-.75, 5.0, .6]]] }, { o: cable(3, .07), at: [-.3, 4, .5] }, { o: cable(3, .07), at: [1.1, 4, .5] }, { o: cradP(2.2), at: [.4, 3.3, 1.1], mv: [[3.47, 5.07, [.4, 1.9, 1.1]]] }, say('DOWN, SLOWLY...', 0, 5.95, 3.50, '#2f7fd0', { z: 1.7 })], f: (t, { I, A }) => { const y = I[3].g.position.y; A.forEach(a => { a.a.card.position.y = y - .32; }); [1, 2].forEach(i => { const h = Math.max(.2, 5.35 - y); I[i].g.scale.y = h / 3; I[i].g.position.y = y + .3 + h / 2; }); } });
}
