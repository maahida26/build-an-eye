import { TYPES, COLS, cost } from '../engine/simulation.js';
const $ = id => document.getElementById(id);
import { score, LABELS } from '../engine/scoring.js';
import { controlsFor } from './controls.js';
const TIPS = {
  bright: (s, type) => type !== 'camera' ? s.E < .7 ? 'Your world is too dark. Try a wider aperture or more photoreceptors.' : 'Your view is washed out. Try a smaller aperture.' : s.E < .7 ? 'Your world is too dark. Try a wider aperture, more aperture variability, a higher rod-to-cone ratio, longer rods or a tapetum lucidum.' : 'Your eye lets in far too much light for this place, so everything washes out. Try a smaller aperture, more aperture variability, a lower rod-to-cone ratio or no tapetum.',
  sharp: (_, type) => type === 'camera' ? 'Try higher photoreceptor density. In bright light, a lower rod-to-cone ratio can also sharpen detail.' : type === "compound"  ? "Try increasing photoreceptors or switching to a sharper eye type." : 'Things look too blurry. More cones or a sharper type of eye would help (camera eyes are sharpest).',
  color: () => 'This animal needs more color channels to pick out what matters here.',
  red: () => 'You can’t see your own red searchlight. A second visual pigment would let you see red light.',
  view: () => 'Your eyes point the wrong way for this lifestyle. Think about whether this animal hunts (depth) or needs to see all around.',
  energy: () => 'Eyes are expensive to grow and run. This animal would do fine with a cheaper eye. Try spending fewer tokens.'
};
export function showResults(A, build, loadPreset) {
  const r = score(A, build),
    R = A.real,
    rs = score(A, R).total;
  const grade = r.total >= 85 ? 'Evolution approves' : r.total >= 65 ? 'A survivor' : r.total >= 40 ? 'Struggling' : 'Wouldn’t last a day';
  const worst = r.rows.filter(x => x[1] < .95).sort((a, b) => (1 - b[1]) * A.w[b[0]] - (1 - a[1]) * A.w[a[0]])[0];
  const list = [];
  for (const c of controlsFor(R.type)) {
    const v = R[c.k];
    if (c.k === 'rods') continue;
    if (c.k === 'cones' && TYPES[R.type].parameters.includes('rods')) {
      list.push(['Rods : cones', R.rods + ' : ' + R.cones]);
      continue;
    }
    const value = c.labels ? c.labels[v] : c.k === 'col' ? COLS[v - 1].full : c.k === 'pos' ? v <= 3 ? 'Facing forward' : v >= 8 ? 'All around' : 'Partly forward, partly sideways' : c.kind === 'range' ? v + ' / ' + c.max : c.opts.find(o => o.v === v).n;
    list.push([c.label, value]);
  }
  $('result').innerHTML = `
  <div class="box">
    <div class="score"><b>${r.total}</b><span>/ 100</span></div>
    <h3>${grade}</h3>
    <p><b>${A.spot(r.s) ? A.yes : A.no}</b></p>
    <div class="rows">${r.rows.map(([k, v]) => `<div class="row"><span>${LABELS[k]}</span><div class="t"><i style="width:${Math.round(v * 100)}%"></i></div><span>${Math.round(v * 100)}%</span></div>`).join('')}</div>
    ${worst ? `<p class="tip">${TIPS[worst[0]](r.s, build.type)}</p>` : '<p class="tip">Every part of this eye suits the animal. Nicely done.</p>'}
  </div>
  <div class="box real">
    <h3>The real ${A.name.toLowerCase()}’s eye</h3>
    <p>Its eye costs ${cost(R)} tokens in this game and scores ${rs}.</p>
    <ul>${list.map(([a, b]) => `<li><b>${a}:</b> ${b}</li>`).join('')}</ul>
    ${A.facts.map(f => `<p>${f}</p>`).join('')}
    <div class="btns"><button id="tryreal">See through the real eye</button><button id="again">Try another animal</button></div>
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
