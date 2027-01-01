// One: if the lid is not right, rain water leaks in.
import { Wd, art, fallT, groundW, look, pk, rainT, sayT, skyT, tagT, tankW } from './fuel.js';
export async function build({ dur = 3.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.71 rush 2.27
  return art(stage, dur, { fg: (g, t) => { look(g, 800, 700, 1.75, () => { groundW(g); skyT(g, 552, '#6f8496', '#b9c6cf', 0, 100, 1400); rainT(g, t, 200, 552, 50, 480, 1120); tankW(g, t, { lv: .6, lid: 'broken', no: 1 }); if (t > 1.17) { fallT(g, t, 800, 575, 1000, 6, 15); } }); tagT(g, 'మూత తేడాగా ఉంది', 340, 400, 470, 480, '#fff', pk(t, 0.71), 54); tagT(g, 'నీళ్ళు కారుతున్నాయి', 300, 830, 520, 790, '#2f7fd0', pk(t, 2.63), 46); }, items: [sayT('1. మూత సరిగ్గా లేకపోతే', 0, 5.5, 0.11, '#e01b1b')] });
}
