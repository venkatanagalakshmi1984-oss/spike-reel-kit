// Your house pipe joins the big pipe under the street.
import { MUD, Wd, art, pk, sayT, spipesT, streetT, tagT } from './drain.js';
export async function build({ dur = 3.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.53 rush 1.43 pop 2.73
  return art(stage, dur, { bg: g => streetT(g), fg: (g, t) => { spipesT(g, t, MUD, t > 0.53 ? 1 : 0); tagT(g, 'మీ ఇంటి పైపు', 430, 750, 232, 760, '#fff', pk(t, 0.43), 56); tagT(g, 'వీధి పైపు', 640, 1110, 640, 910, '#ffd23c', pk(t, 2.53), 66); }, items: [sayT('ఇంటి పైపు ➜ వీధి పైపు', 0, 5.5, 1.33, '#e01b1b')] });
}
