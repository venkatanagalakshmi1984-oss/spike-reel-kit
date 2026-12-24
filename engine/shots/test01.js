// Style test: aerial crane down into the street, traffic chief among his STOP signs, day light.
import * as THREE from 'three';
import * as Wd from '../lib/world.js';

export async function build() {
  const stage = Wd.makeStage({ night: false });
  const { scene, camera } = stage;
  const city = Wd.cityGrid(stage, { blocks: 6, block: 44, road: 14 });
  Wd.clouds(scene, 14);

  // Hero lot is block (x=29, z=-29); its +z face fronts the main street (road z=0).
  // hero buildings claim their footprint first; the generator then fills around them without overlap
  const hq = Wd.building({ w: 24, d: 14, floors: 4, p: { wall: '#1fae96', style: 'paint', frame: '#f3f0e6' }, name: 'DEPARTMENT OF TRAFFIC SAFETY', awning: null });
  hq.position.set(33, 0, -17.2); Wd.claim(33, -17.2, 24, 14); scene.add(hq);
  const n1 = Wd.building({ w: 10, d: 12, floors: 5, p: { wall: '#a8442f', style: 'brick' }, awning: ['#178a4a', '#f4f1ea'] });
  n1.position.set(15.6, 0, -16.4); Wd.claim(15.6, -16.4, 10, 12); scene.add(n1);
  city.lots.forEach(l => {
    const far = Math.max(Math.abs(l.x), Math.abs(l.z)) > 60;
    Wd.fillBlock(scene, l, city.block, { glassChance: far ? .5 : 0, tall: far });
  });

  // street dressing along the main road (z = 0), sidewalk edge at z = -7 / +7
  for (let x = -110; x < 110; x += 16) {
    const l = Wd.streetLamp(); l.position.set(x, .18, -7.6); l.rotation.y = -Math.PI / 2; scene.add(l);
    const t = Wd.tree(); t.position.set(x + 8, .18, 8.2); scene.add(t);
  }
  const tl = Wd.trafficLight('green'); tl.position.set(6.8, .18, -7.6); tl.rotation.y = -Math.PI / 2; scene.add(tl);
  // the chief's pile of STOP signs
  [[21.5, -9.4, 0, 1], [22.4, -10.0, .4, 1.25], [20.6, -10.2, -.3, .9], [23.1, -8.8, .9, 1.1]].forEach(([x, z, r, s]) => { const st = Wd.stopSign(); st.position.set(x, .18, z); st.rotation.y = r; st.scale.setScalar(s); scene.add(st); });

  // cars
  const parked = Wd.car({ color: '#a3122a' }); parked.position.set(28.5, 0, -4.6); scene.add(parked);
  const parked2 = Wd.car({ color: '#1f8f7d' }); parked2.position.set(9, 0, -4.6); scene.add(parked2);
  const movers = [
    { m: Wd.car({ color: '#2557c9' }), z: 3.4, x0: -80, v: 11, ry: 0 },
    { m: Wd.car({ taxi: true }), z: 3.4, x0: -30, v: 11, ry: 0 },
    { m: Wd.car({ color: '#e0e0e0' }), z: -1.6, x0: 90, v: -9, ry: Math.PI },
    { m: Wd.car({ color: '#e2731d' }), z: -1.6, x0: 140, v: -9, ry: Math.PI },
  ];
  movers.forEach(o => { o.m.rotation.y = o.ry; scene.add(o.m); });
  const cross = { m: Wd.car({ taxi: true }), x: 61.6, z0: 80, v: -10 }; cross.m.rotation.y = Math.PI / 2; scene.add(cross.m);

  // characters
  const chiefBase = { hair: 'none', hat: 'police', shirt: '#c6f03a', vest: true, pose: 'down', mouth: 'flat' };
  const tx = {
    idle: await Wd.stickTexture({ ...chiefBase, eyes: 'half', brow: 'flat' }),
    blink: await Wd.stickTexture({ ...chiefBase, eyes: 'happy', brow: 'flat' }),
    look: await Wd.stickTexture({ ...chiefBase, eyes: 'dot', brow: 'worried', mouth: 'frown', pose: 'shrug' }),
  };
  const chief = Wd.stickCard(tx.idle, { height: 2.05 }); chief.position.set(24.6, .18, -9.0); scene.add(chief);
  const ped = Wd.stickCard(await Wd.stickTexture({ hair: 'bob', hairColor: '#2a2a2a', eyes: 'dot', brow: 'flat', mouth: 'smile', shirt: '#7b4bc4', pose: 'down' }), { height: 1.8 });
  ped.position.set(-6, .18, -9.5); scene.add(ped);

  const cam = Wd.camPath([
    { t: 0.0, pos: [-38, 78, 52], look: [18, 0, -6], fov: 48 },
    { t: 2.6, pos: [-8, 22, 3], look: [22, 2, -8], fov: 46 },
    { t: 6.2, pos: [22.4, 1.7, -3.4], look: [24.6, 1.35, -9.0], fov: 40 },
  ]);

  const words = 'You see, this city has the worst drivers in the country, and their traffic chief had tried everything.'.split(' ');
  // ~2.9 words/s, captions in 1-2 word chunks like the reference
  const chunks = []; for (let i = 0; i < words.length;) { const two = words[i].length + (words[i + 1] || '').length < 11 && !/[,.]$/.test(words[i]); chunks.push(two ? words[i] + ' ' + words[i + 1] : words[i]); i += two ? 2 : 1; }
  let t = 0.05; const captions = chunks.map(c => { const d = c.split(' ').length / 2.9; const r = [t, t + d, c]; t += d; return r; });

  return {
    stage, duration: 6.2, captions,
    update(time) {
      const look = cam(camera, time);
      Wd.followShadow(stage, look);
      movers.forEach(o => { o.m.position.set(o.x0 + o.v * time, 0, o.z); o.m.userData.wheels.forEach(w => w.children.forEach(c => c.rotation.y = 0)); });
      cross.m.position.set(cross.x, 0, cross.z0 + cross.v * time);
      const blink = (time > 1.8 && time < 1.93) || (time > 3.9 && time < 4.03);
      const tex = time > 5.1 ? tx.look : blink ? tx.blink : tx.idle;
      if (chief.material.map !== tex) { chief.material.map = chief.material.emissiveMap = chief.customDepthMaterial.map = tex; chief.material.needsUpdate = true; }
      // tiny idle bob on 12 fps steps, like limited 2D animation
      const step = Math.floor(time * 12) / 12; chief.position.y = .18 + Math.abs(Math.sin(step * 3)) * .015;
      Wd.faceCamera(chief, camera); Wd.faceCamera(ped, camera);
    }
  };
}



