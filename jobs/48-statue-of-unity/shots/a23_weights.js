// There they put two big weights.
import { Wd, art, boom, ez, landT, lerp, line, look, sayT, statT, wgtT } from './statue.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 1.53 boom 1.93
  return art(stage, dur, { fg: (g, t) => look(g, 540, 600, 2, () => { landT(g); statT(g, 540, 1190, .88, { core: 1, a: .2 }); for (const [s, a] of [[-1, 1.23], [1, 1.63]]) { const y = lerp(260, 590, ez((t - a) / .3)); if (t > a) { line(g, [[540 + s * 74, 480], [540 + s * 74, y - 40]], INK, 9); wgtT(g, 540 + s * 74, y, .78, s < 0 ? '#e01b1b' : '#2f7fd0'); } } }), items: [sayT('రెండు పెద్ద బరువులు', 0, 5.5, 0.73, '#e01b1b')], shake: [1.53, 1.93] });
}
