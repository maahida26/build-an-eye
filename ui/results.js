import { inline, blocks } from './markdown.js';
import { parameters, LABELS, grades, tips, results } from './copy.js';
import { cost } from '../engine/simulation.js';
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

// Read numbers from the playable preset and prices from the same options as the controls.
function answerRows(animal) {
  const { real, answer } = animal;
  const controls = controlsFor(real.type);
  const rows = [];
  for (const c of controls) {
    const v = real[c.k];
    let label = answer[c.k];
    if (c.k === 'pos') {
      rows.push([c.label, results.positions[v <= 3 ? 0 : v >= 8 ? 1 : 2]]);
    } else if (c.labels) {
      rows.push([c.label, label ?? c.labels[v]]);
    } else if (c.kind === 'range') {
      rows.push([c.label, label ? `${label} (${v})` : String(v)]);
    } else {
      const option = c.opts.find(o => o.v === v);
      if (c.k === 'col') label = results.colorNames[v];
      if (c.k === 'tap' || c.k === 'bio') label ??= v ? results.present : results.absent;
      rows.push([c.label, `${label ?? option.n} (${option.cost})`]);
    }
  }
  if (real.type === 'compound') {
    rows.push([parameters.rodToConeRatio.label, results.na], [parameters.rodLength.label, results.na]);
  } else {
    rows.push([parameters.multizonality.label, results.na]);
  }
  return rows;
}

export function showResults(A, build, loadPreset) {
  const r = score(A, build),
    R = A.real,
    rs = score(A, R).total;
  const grade = r.total >= 85 ? grades[0] : r.total >= 65 ? grades[1] : r.total >= 40 ? grades[2] : grades[3];
  const worst = r.rows.filter(x => x[1] < .95).sort((a, b) => (1 - b[1]) * A.w[b[0]] - (1 - a[1]) * A.w[a[0]])[0];
  const list = answerRows(A);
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
