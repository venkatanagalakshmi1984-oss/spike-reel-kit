// Baavilo bucketlu laagaa: like two buckets in a well.
import { Wd, buck, pulley, ropeV, say, show, wellP, yard } from './lift.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.9, 9.6, 8.7], items: [{ o: wellP(2.8), at: [0, 1.6, .9] }, { o: ropeV(3, .1, '#d9a35a'), at: [-.55, 4.2, .4] }, { o: ropeV(3, .1, '#d9a35a'), at: [.55, 4.2, .4] }, { o: buck(.95, '#2f7fd0'), at: [-.55, 2.6, .7], mv: [[0.13, 1.53, [-.55, 3.75, .7]]] }, { o: buck(.95, '#e63946', false), at: [.55, 3.75, .7], mv: [[0.13, 1.53, [.55, 2.6, .7]]] }, { o: pulley(1.1, 'happy', '#8a4a22'), at: [0, 4.75, .5] }, say('LIKE WELL BUCKETS', 0, 5.95, 0.23, '#2f7fd0')], f: (t, { I }) => [0, 1].forEach(i => { const b = I[i + 3].g.position.y + .35, h = 4.75 - b; I[i + 1].g.scale.y = h / 3; I[i + 1].g.position.y = b + h / 2; }) });
}
