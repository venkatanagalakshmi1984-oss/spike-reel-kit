// When it bursts, a big heart in the sky!
import { Wd, art, boom, bursT, heart, nightT, personD, sayT } from './fire.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.30 ding 2.50
  return art(stage, dur, { bg: g => nightT(g), fg: (g, t) => { bursT(g, 540, 660, 370, t - 0.20, '#ff4d6d', 'heart', 46, 5); if (t > 1.80) for (const [x, k] of [[150, 'guy'], [290, 'kid'], [790, 'pinni'], [930, 'nani']]) personD(g, x, 1240, 250, k, 'h', 'up'); }, items: [sayT('ఆకాశంలో పెద్ద హార్ట్!', 0, 5.5, 0.70, '#e01b1b')], shake: [0.30] });
}
