// Vedi gaali paiki lestundi nerugaa gaaju gottam daggariki veltundi: hot air arrows rise straight to the bulb.
import { ROOF, Wd, arrow2, flame, flow, head, office, say, show } from './sprink.js';
export async function build({ dur = 4.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  office(stage); const f = flow(scene, 70, '#ff7a1a', .09, .8);
  return show(stage, dur, { set: 'none', cam: [3.3, 10, 8.8], items: [{ o: head(1.5, { mood: 'worry' }), at: [0, ROOF, .4] }, { o: flame(1.9, 'happy'), at: [0, 1.3, .8], hop: [.06, 14] }, ...[-.8, 0, .8].map((x, i) => ({ o: arrow2(.9, '#ff7a1a'), at: [x, 2.4, 1], rot: 1.57, mv: [[0.37 + i * .15, 1.97 + i * .15, [x * .5, 3.8, 1]]] })), say('HOT AIR', -1.0, 4.9, 0.07, '#e01b1b', { w: 1.8 })], f: t => f(t, 1, [0, 2.0, .7], [0, 4.4, .5], 0, .9, .8) });
}
