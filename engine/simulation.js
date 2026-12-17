import { colors } from '../ui/copy.js';
import pinhole from '../eyes/pinhole.js';
import compound from '../eyes/compound.js';
import camera from '../eyes/camera.js';
export const TYPES = {
  pinhole,
  compound,
  camera
};
export const MULTI_COST = 10;
export const BIO_COST = 6;
export const BUDGET = 50;
export const COLS = [0, 4, 8, 12, 16].map((cost, i) => ({ ...colors[i], cost }));
export const cost = b => b.ap + b.vr + (b.density ?? (b.rods + b.cones)) + b.len + COLS[b.col - 1].cost + (b.tap ? 6 : 0) + (b.bio ? BIO_COST : 0) +
  (b.type === 'compound' && b.multi ? MULTI_COST : 0) + TYPES[b.type].cost;
export const fresh = (type = 'pinhole') => ({
  type,
  ap: 0,
  vr: 0,
  ...(type === 'camera' ? {density: 0, mix: 2} :
    type === 'compound' ? {density: 0, multi: 0} : {rods: 0, cones: 0}),
  len: 0,
  col: 1,
  tap: 0,
  bio: 0,
  pos: type === 'compound' ? 10 : 5
});
export function stats(build, L) {
  const eye = TYPES[build.type];
  const b = eye.receptors ? {...build, ...eye.receptors(build)} : build;
  const t = TYPES[b.type],
    dim = L < .3;
  const S = t.gather * (.4 + b.ap * .16) * (.3 + b.rods * .35 + b.cones * .12) * (1 + b.len * .12) * (b.tap ? 1.6 : 1);
  const E0 = L * S / 1.5,
    range = 2 ** (b.vr * .5),
    T = 1.3;
  const E = E0 < T ? Math.min(T, E0 * range) : Math.max(T, E0 / range);
  const rec = Math.min(1, .25 + .075 * (dim ? (b.cones + b.rods) * .3 : b.cones));
  const A = t.sharp * rec;
  const cls = b.cones > 0 ? b.col : 1,
    pig = b.col;
  const cf = b.cones / (b.cones + b.rods + .001);
  let sat = Math.min(1, .25 + cf * 1.5) * (dim ? .5 : 1);
  if (cls >= 4) sat *= cls === 5 ? 1.4 : 1.25;
  const bright = E < .7 ? E / .7 : E <= 3 ? 1 : Math.max(0, 1 - (E - 3) / 5);
  return {
    E,
    A,
    cls,
    pig,
    searchlight: Boolean(b.bio) && pig >= 2,
    sat,
    bright,
    fov: Math.round(120 + b.pos * 24),
    bino: Math.max(0, Math.round(120 - b.pos * 11.5))
  };
}
