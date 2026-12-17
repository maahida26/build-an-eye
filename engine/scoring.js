import { stats, cost, BUDGET } from './simulation.js';
export const LABELS = {
  bright: 'Light level',
  sharp: 'Sharpness',
  color: 'Color',
  red: 'Sees red light',
  view: 'Eye position',
  energy: 'Energy saved'
};
export function score(A, b) {
  const s = stats(b, A.L),
    n = A.need;
  const parts = {
    bright: s.bright,
    sharp: Math.min(1, s.A / n.A),
    color: n.col ? Math.min(1, s.cls / n.col) : 1,
    red: s.pig >= 2 ? 1 : 0,
    view: 1 - Math.abs(b.pos - n.pos) / 10,
    energy: Math.min(1, (BUDGET - cost(b)) / 25)
  };
  let tot = 0;
  const rows = [];
  for (const k in A.w) {
    tot += A.w[k] * parts[k];
    rows.push([k, parts[k]]);
  }
  return {
    total: Math.round(tot * 100),
    rows,
    s
  };
}
