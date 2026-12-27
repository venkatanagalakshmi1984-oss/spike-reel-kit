// Ginjalu sambarapaddaayi, haai vihaarayaatra: beans party in the open lorry.
import { Wd, bean, heart, lorry, road, say, show } from './choco.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'road', cam: [2.9, 9.8, 8.8], items: [...[-1.35, -.65, .05].map((x, i) => ({ o: bean(.85, ['happy', 'happy', 'shout'][i]), at: [x, 3.1, .6], hop: [.3, 8 + i] })), { o: lorry(3.8, 'happy'), at: [.05, 2.2, .9], hop: [.05, 14] }, say('HOLIDAY TRIP!', 0, 5.6, 1.33, '#ff7a1a'), ...[[-1.4, 4.6], [1.2, 4.5]].map(([x, y], i) => ({ o: heart(.6), at: [x, y, 1], pop: 1.33 + i * .1, hop: [.12, 8] }))], shake: [1.33] });
}
