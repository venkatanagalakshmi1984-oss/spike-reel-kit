// Reusable sets. downtown(): the hero city (traffic department on the main street, z = 0 road).
import * as THREE from 'three';
import * as Wd from './world.js';

export function downtown(stage, { night = false, traffic = true } = {}) {
  const { scene } = stage;
  const city = Wd.cityGrid(stage, { blocks: 6, block: 44, road: 14, night });
  if (!night) Wd.clouds(scene, 14);
  const hq = Wd.building({ w: 24, d: 14, floors: 4, night, p: { wall: '#1fae96', style: 'paint', frame: '#f3f0e6' }, name: 'DEPARTMENT OF TRAFFIC SAFETY' });
  hq.position.set(33, 0, -17.2); Wd.claim(33, -17.2, 24, 14); scene.add(hq);
  const n1 = Wd.building({ w: 10, d: 12, floors: 5, night, p: { wall: '#a8442f', style: 'brick' }, awning: ['#178a4a', '#f4f1ea'] });
  n1.position.set(15.6, 0, -16.4); Wd.claim(15.6, -16.4, 10, 12); scene.add(n1);
  city.lots.forEach(l => { const far = Math.max(Math.abs(l.x), Math.abs(l.z)) > 60; Wd.fillBlock(scene, l, city.block, { night, glassChance: far ? .5 : 0, tall: far }); });
  for (let x = -110; x < 110; x += 16) {
    const l = Wd.streetLamp({ night }); l.position.set(x, .18, -7.6); l.rotation.y = -Math.PI / 2; scene.add(l);
    const t = Wd.tree(); t.position.set(x + 8, .18, 8.2); scene.add(t);
  }
  const tl = Wd.trafficLight('green'); tl.position.set(6.8, .18, -7.6); tl.rotation.y = -Math.PI / 2; scene.add(tl);
  const signs = [];
  [[21.5, -9.4, 0, 1], [22.4, -10.0, .4, 1.25], [20.6, -10.2, -.3, .9], [23.1, -8.8, .9, 1.1]].forEach(([x, z, r, s]) => { const st = Wd.stopSign(); st.position.set(x, .18, z); st.rotation.y = r; st.scale.setScalar(s); scene.add(st); signs.push(st); });
  const parked = Wd.car({ color: '#a3122a', night }); parked.position.set(28.5, 0, -4.6); scene.add(parked);
  const parked2 = Wd.car({ color: '#1f8f7d', night }); parked2.position.set(9, 0, -4.6); scene.add(parked2);
  const movers = traffic ? [
    { m: Wd.car({ color: '#2557c9', night }), z: 3.4, x0: -80, v: 11, ry: 0 },
    { m: Wd.car({ taxi: true, night }), z: 3.4, x0: -30, v: 11, ry: 0 },
    { m: Wd.car({ color: '#e0e0e0', night }), z: -1.6, x0: 90, v: -9, ry: Math.PI },
    { m: Wd.car({ color: '#e2731d', night }), z: -1.6, x0: 140, v: -9, ry: Math.PI },
  ] : [];
  movers.forEach(o => { o.m.rotation.y = o.ry; scene.add(o.m); });
  return {
    city, hq, signs, movers,
    tick(t) { movers.forEach(o => o.m.position.set(o.x0 + o.v * t, 0, o.z)); }
  };
}

// helper: swap a card's texture (map, emissive, shadow) only when it changes
export function setCardTex(card, tex) {
  if (card.material.map === tex) return;
  card.material.map = card.material.emissiveMap = card.customDepthMaterial.map = tex; card.material.needsUpdate = true; card.customDepthMaterial.needsUpdate = true;
}
export const step12 = t => Math.floor(t * 12) / 12; // 12 fps "drawn" animation clock
