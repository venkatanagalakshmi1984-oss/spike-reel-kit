// Illu kaalutunte: a house on fire.
import { Wd, flame, houseP, say, show, steam, yard } from './holmes.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const S = steam(stage.scene, 16, '#5a5048', .5);
  return show(stage, dur, { set: 'yard', cam: [2.9, 9.6, 8.7], items: [{ o: houseP(3.3), at: [0, 2.35, .3], sway: [.015, 14] }, ...[[-1.05, 2.9, 1.0], [0, 4.0, 1.25], [1.05, 2.95, 1.0]].map(([x, y, w], i) => ({ o: flame(w, ['angry', 'smug', 'angry'][i]), at: [x, y, .7 + i * .02], hop: [.12, 8 + i], sway: [.08, 9] })), say('HOUSE ON FIRE!', 0, 5.65, 0.20, '#e01b1b')], f: t => S(t, .55, 0, 4.4, -.2, 1.8, 1.2), shake: [[0.25, .08]] });
}
