// The machine moves ahead, and the umbrellas walk too!
import { Wd, arrT, art, boom, ez, faceW, sayT } from './coal.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.37 boom 1.67 boom 2.07
  return art(stage, dur, { fg: (g, t) => { const a = ez((t - 0.27) / .8), b = ez((t - 1.37) / .4) * .5 + ez((t - 1.87) / .35) * .5, mv = t > 1.37 && t < 2.22; faceW(g, t, { fx: 790 + a * 150, dr: 830, dm: 'a', sx: 280 + b * 150, man: 'h', arms: mv ? 'up' : 'down', m: 'j', down: mv ? 16 : 0 }); if (t > 0.27 && t < 1.37) arrT(g, 560, 690, 780, 690, '#ffd23c', 32, ez((t - 0.27) / .4)); if (t > 1.37) { arrT(g, 90, 1218, 400, 1218, '#ffd23c', 36, ez((t - 1.37) / .5)); } }, items: [sayT('మెషిన్ ముందుకి వెళ్తే...', 0, 5.5, 0.17, '#2f7fd0', { hide: 1.35 }), sayT('గొడుగులు కూడా నడుస్తాయి!', 0, 5.5, 1.39, '#8338ec')], shake: [[1.67, .06], [2.12, .06]] });
}
