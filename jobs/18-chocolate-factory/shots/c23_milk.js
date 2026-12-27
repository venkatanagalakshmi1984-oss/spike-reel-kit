// Milk chocolate ayite chakkera, paalapodi: sugar and milk powder packets jump in.
import { CL2, Wd, factory, grinder, packet, say, show } from './choco.js';
export async function build({ dur = 3.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = grinder(3.0, CL2, 'happy');
  return show(stage, dur, { set: 'factory', cam: [3.0, 9.8, 9], items: [{ o: G, at: [0, 2.65, .4] }, { o: packet(1.05, 'SUGAR'), at: [-3, 4.9, .9], mv: [[1.42, 1.82, [-.95, 4.55, .9], 'out']], sway: [.1, 7] }, { o: packet(1.05, 'MILK', '#dff1ff', '#2f7fd0'), at: [3, 4.9, .9], mv: [[2.22, 2.62, [.95, 4.55, .9], 'out']], sway: [.1, 8] }, say('MILK CHOCOLATE', 0, 6.05, 0.37, '#8a6a44')], f: t => G.userData.turn(t), shake: [1.82, 2.62] });
}
