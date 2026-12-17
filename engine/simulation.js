import { colors, noColor } from '../ui/copy.js';
import pinhole from '../eyes/pinhole.js';
import compound from '../eyes/compound.js';
import camera from '../eyes/camera.js';
export const TYPES = {
  pinhole,
  compound,
  camera
};
export const MULTI_COST = 12;
export const BIO_COST = 10;
export const TAP_COST = 5;
export const BUDGET = 45;
export const DENSITY_MAX = 8;
// Keep the optical range of the original two 0–10 receptor sliders.
export const RECEPTOR_MAX = 20;
// Indexed by pigment class count, including the zero-cost no-color option.
export const COLS = [
  { n: noColor, full: noColor, cost: 0 },
  ...[0, 4, 8, 12, 16].map((cost, i) => ({ ...colors[i], cost }))
];
export const cost = b => b.ap + b.vr + (b.density ?? (b.rods + b.cones)) + b.len + COLS[b.col].cost + (b.tap ? TAP_COST : 0) + (b.bio ? BIO_COST : 0) +
  (b.type === 'compound' && b.multi ? MULTI_COST : 0) + TYPES[b.type].cost;
export const fresh = (type = 'pinhole') => ({
  type,
  ap: 0,
  vr: 0,
  density: 0,
  ...(type === 'camera' ? {mix: 2} : type === 'compound' ? {multi: 0} : {}),
  len: 0,
  col: type === 'pinhole' ? 0 : 1,
  tap: 0,
  bio: 0,
  pos: type === 'compound' ? 10 : 5
});
export function stats(build, L) {
  const eye = TYPES[build.type];
  const b = eye.receptors ? {...build, ...eye.receptors({...build, density: build.density * RECEPTOR_MAX / DENSITY_MAX})} : build;
  const t = TYPES[b.type],
    dim = L < .3;
  // Model the larger dorsal facets as increased light capture for aerial prey.
  const dorsal = b.type === 'compound' && b.multi && !dim;
  const zoneGain = dorsal ? 2 : 1;
  const effectiveCones = b.cones * zoneGain;
  const S = zoneGain * t.gather * (.4 + b.ap * .16) *
    (.3 + b.rods * .35 + effectiveCones * .12) * (1 + b.len * .12) * (b.tap ? 1.6 : 1);
  const E0 = L * S / 1.5,
    range = 2 ** (b.vr * .5),
    T = 1.3;
  const E = E0 < T ? Math.min(T, E0 * range) : Math.max(T, E0 / range);
  const rec = Math.min(1, .25 + .075 * (dim ? (b.cones + b.rods) * .3 : effectiveCones));
  const A = t.sharp * rec;
  const cls = b.cones > 0 ? Math.max(1, b.col) : 1,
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
    searchlight: Boolean(b.bio) && (pig >= 2 || (Boolean(b.tap) && b.rods > 0 && b.cones === 0)),
    sat,
    bright,
    fov: Math.round(120 + b.pos * 24),
    bino: Math.max(0, Math.round(120 - b.pos * 11.5))
  };
}
