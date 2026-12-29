// Pantommidi vandala debbai okatilone, America lo Michael Hart: back in 1971, in America, Michael Hart.
import { Wd, flat, mainfP, say, show } from './ebook.js';
export async function build({ dur = 3.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const M9 = mainfP(3.4);
  return show(stage, dur, { set: ['flat', '#d8dbe6', '#8b93b0'], cam: [3.0, 9.7, 8.4], items: [{ o: M9, at: [0, 3.0, .4] }, say('BACK IN 1971!', 0, 5.75, 0.13, '#e01b1b', { hide: 2.18 }), say('IN AMERICA', 0, 5.75, 2.23, '#2f7fd0', { hide: 2.88 }), say('MICHAEL HART', 0, 5.75, 2.93, '#8338ec')], shake: [1.38], f: t => M9.userData.set(t) });
}
