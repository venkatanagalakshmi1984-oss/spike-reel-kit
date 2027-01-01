// That is like a building of forty floors!
import { Wd, art, boom, cloudT, ez, faceT, line, pk, sayT, skyT, stonesT, tagT, towF } from './sagar.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.63 boom 1.73
  return art(stage, dur, { bg: g => { skyT(g, 1180, '#5cb8f5', '#dcf0fa'); cloudT(g, 540, 420, .8, '#f2f8fc'); g.fillStyle = '#7fae7a'; g.fillRect(0, 1180, 1080, 800); line(g, [[0, 1180], [1080, 1180]], INK, 13); }, fg: (g, t) => { g.save(); g.translate(-400, 50); stonesT(g, [[540, 1130], [548, 400], [640, 400], [664, 540], [900, 1130]], 3); faceT(g, 690, 880, 80, 'h'); g.restore(); const k = ez((t - 0.53) / 1); g.save(); g.beginPath(); g.rect(0, 0, 1080, 1186); g.clip(); towF(g, 800, 1180 + 760 * (1 - k), 300, 740, 20); g.restore(); tagT(g, '40 అంతస్తులు', 790, 1090, null, null, '#e01b1b', pk(t, 1.23), 58); line(g, [[140, 446], [980, 446]], '#e01b1b', 9 * pk(t, 1.73) + .01); }, items: [sayT('40 అంతస్తులంత!', 0, 5.5, 0.83, '#e01b1b')], shake: [1.73] });
}
