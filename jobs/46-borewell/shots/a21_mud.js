// Suddenly muddy water shoots up in place of dust.
import { Wd, art, boom, boreW, look, personD, rig, sayT, spoutT } from './bore.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 1.53 boom 1.73
  return art(stage, dur, { fg: (g, t) => look(g, 560, -190, .98, () => { const m = t > 1.58; boreW(g, t, { hole: 1790, cas: 430, hw: 58, tool: 1700, hit: 1, rig: 1 }); personD(g, 830, 20, 330, 'guy', m ? 'o' : 'z', m ? 'up' : 'down'); if (!m) spoutT(g, t, 540, -10, 520, 'rgba(214,206,190,.72)', 1.5, 70); else { spoutT(g, t, 540, -10, 700, '#8a6238', 1.15, 60); spoutT(g, t + .4, 540, -10, 660, '#4aa3dd', 1.0, 46); } }), items: [sayT('దుమ్ము బదులు...', 0, 5.5, 0.43, '#8a6a44', { hide: 1.59 }), sayT('బురద నీళ్ళు!', 0, 5.5, 1.63, '#2f7fd0')], shake: [1.73] });
}
