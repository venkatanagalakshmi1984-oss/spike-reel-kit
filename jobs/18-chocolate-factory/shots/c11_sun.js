// Tarvaata endabetti: beans lie in the sun with sunglasses.
import { Wd, bean, say, shade2, show, sunBig, yard } from './choco.js';
export async function build({ dur = 1.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.9, 9.8, 8.9], items: [{ o: sunBig(1.7), at: [.9, 5.1, .2], sway: [.1, 4] }, ...[-1.25, 0, 1.25].map((x, i) => ({ o: bean(1.05, 'happy'), at: [x, 2.75, 1 + i * .02], rot: .2 - i * .2, pop: 0.12 + i * .1 })), ...[-1.25, 0, 1.25].map((x, i) => ({ o: shade2(.72), at: [x, 2.9, 1.3], rot: .2 - i * .2, pop: 0.47 + i * .1 })), say('SUN BATH', -.7, 5.8, 0.57, '#ff7a1a', { w: 2.2 })] });
}
