// Konni tyrelaki x ray koodaa teestaaru: the X-ray screen shows the steel bones of the tyre.
import { Wd, factory, mug, say, show, xray } from './tyre.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const x = xray(3.9);
  return show(stage, dur, { set: 'factory', cam: [3.2, 10, 9], items: [{ o: x, at: [0, 3.5, .2] }, { o: mug('worry', 1.0), at: [0, 3.35, .6] }, say('STEEL BONES!', 0, 5.95, 1.15, '#ffd23c')], f: t => x.userData.scan(t) });
}
