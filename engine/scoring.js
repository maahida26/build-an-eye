import { stats } from './simulation.js';
export function gradeFor(total) {
  const index = total >= 85 ? 0 : total >= 65 ? 1 : total >= 40 ? 2 : 3;
  return { index, outcome: index < 2 ? 'pass' : 'fail' };
}

export function score(A, b) {
  const s = stats(b, A.L),
    n = A.need;
  const parts = {
    bright: s.bright,
    sharp: Math.min(1, s.A / n.A),
    color: n.col ? Math.min(1, s.cls / n.col) : 1,
    red: s.searchlight ? 1 : 0,
    view: 1 - Math.abs(b.pos - n.pos) / 10
  };
  let weightedScore = 0;
  let totalWeight = 0;
  const rows = [];
  for (const k in A.w) {
    totalWeight += A.w[k];
    weightedScore += A.w[k] * parts[k];
    rows.push([k, parts[k]]);
  }
  return {
    total: Math.round(100 * weightedScore / totalWeight),
    rows,
    s
  };
}
