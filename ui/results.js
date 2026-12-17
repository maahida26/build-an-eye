import { inline, blocks } from './markdown.js';
import { LABELS, grades, tips, results } from './copy.js';
import { TYPES, COLS, cost } from '../engine/simulation.js';
const $ = id => document.getElementById(id);
import { score } from '../engine/scoring.js';
import { controlsFor } from './controls.js';
function tip(factor, stats, build) {
  const { type } = build;
  if (factor === 'red' && !build.bio) return tips.bio;
  if (factor === 'bright') {
    const dim = stats.E < .7;
    if (type === 'camera') return dim ? tips.cameraDim : tips.cameraBright;
    return dim ? tips.dim : tips.bright;
  }
  if (factor === 'sharp') return tips[type + 'Sharp'];
  return tips[factor];
}

export function showResults(A, build, loadPreset) {
  const r = score(A, build),
    R = A.real,
    rs = score(A, R).total;
  const grade = r.total >= 85 ? grades[0] : r.total >= 65 ? grades[1] : r.total >= 40 ? grades[2] : grades[3];
  const worst = r.rows.filter(x => x[1] < .95).sort((a, b) => (1 - b[1]) * A.w[b[0]] - (1 - a[1]) * A.w[a[0]])[0];
  const list = [];
  for (const c of controlsFor(R.type)) {
    const v = R[c.k];
    if (c.k === 'rods') continue;
    if (c.k === 'cones' && TYPES[R.type].parameters.includes('rods')) {
      list.push([results.ratio, R.rods + ' : ' + R.cones]);
      continue;
    }
    const value = c.locked ? c.lo : c.labels ? c.labels[v] : c.k === 'col' ? COLS[v - 1].full : c.k === 'pos' ? v <= 3 ? results.positions[0] : v >= 8 ? results.positions[1] : results.positions[2] : c.kind === 'range' ? v + ' / ' + c.max : c.opts.find(o => o.v === v).n;
    list.push([c.label, value]);
  }
  $('result').innerHTML = `
  <div class="box">
    <div class="score"><b>${r.total}</b><span>${inline(results.outOf)}</span></div>
    <h3>${inline(grade)}</h3>
    <p><b>${inline(A.spot(r.s) ? A.yes : A.no)}</b></p>
    <div class="rows">${r.rows.map(([k, v]) => `<div class="row"><span>${inline(LABELS[k])}</span><div class="t"><i style="width:${Math.round(v * 100)}%"></i></div><span>${Math.round(v * 100)}%</span></div>`).join('')}</div>
    <div class="tip">${blocks(worst ? tip(worst[0], r.s, build) : tips.perfect)}</div>
  </div>
  <div class="box real">
    <h3>${inline(results.heading(A.name.toLowerCase()))}</h3>
    <p>${inline(results.summary(cost(R), rs))}</p>
    <ul>${list.map(([a, b]) => `<li><b>${inline(a)}:</b> ${inline(b)}</li>`).join('')}</ul>
    ${A.facts.map(blocks).join('')}
    <div class="btns"><button id="tryreal">${inline(results.tryReal)}</button><button id="again">${inline(results.again)}</button></div>
  </div>`;
  $('result').hidden = false;
  $('result').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
  $('tryreal').onclick = () => {
    loadPreset({
      ...R
    });
    $('view').scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  };
  $('again').onclick = () => {
    location.hash = '';
  };
}
