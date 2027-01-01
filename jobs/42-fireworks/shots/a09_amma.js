// That is the Diwali my mother makes every day!
import { Wd, art, boom, bursT, personD, roomT, rr, sayT, stovT } from './fire.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.33 boom 1.83
  return art(stage, dur, { bg: g => roomT(g, '#ffe3b8', 1180), fg: (g, t) => { stovT(g, 690, 1180, t, 1); rr(g, 530, 830, 320, 170, 22, '#b9c2ca', INK, 18); personD(g, 290, 1230, 640, 'pinni', 'h', 'up'); bursT(g, 690, 580, 190, t - 1.73, '#ffd23c', 'ball', 42, 3); }, items: [sayT('అమ్మ రోజూ చేసే దీపావళి!', 0, 5.5, 0.83, '#e01b1b')] });
}
