// Patti: cotton.
import { Wd, cottonP, say, show, skyS } from './note.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st, '#8fd6a0', '#eaffdf'), cam: [3.0, 9.6, 8.4], items: [{ o: cottonP(3.0, 'happy'), at: [0, 3.15, .5], sway: [.04, 4] }, say('IT IS COTTON!', 0, 5.75, 0.23, '#e01b1b')], shake: [0.28] });
}
