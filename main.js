import { inline, blocks, plain } from './ui/markdown.js';
import { home, ui } from './ui/copy.js';
import cat from './animals/cat.js';
import dragonfly from './animals/dragonfly.js';
import dragon from './animals/dragonfish.js';
import falcon from './animals/falcon.js';
import { fresh, TYPES, COLS, cost, BUDGET, DENSITY_MAX, RECEPTOR_MAX } from './engine/simulation.js';
import { render, layers } from './engine/rendering.js';
import { bindControls, sync } from './ui/controls.js';
import { showResults } from './ui/results.js';
const ANIMALS = {
  cat,
  dragonfly,
  dragon,
  falcon
};
const KEYS = Object.keys(ANIMALS);
const $ = id => document.getElementById(id);
let cur = 'cat',
  build = fresh(),
  mode = 'eye',
  queued = false;
let drafts = {};
function queue() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    render($('view'), ANIMALS[cur], build, mode);
  });
}
function update(next) {
  build = next;
  drafts[build.type] = build;
  $('result').hidden = true;
  sync(build, ANIMALS[cur]);
  queue();
  save();
}
bindControls(() => build, update, type => {
  if (type !== build.type) update(drafts[type] ?? fresh(type));
});
$('test').onclick = () => showResults(ANIMALS[cur], build, preset => {
  mode = 'eye';
  syncMode();
  update(preset);
});

/* ---------- home ---------- */
document.title = plain(home.title);
$('search').content = plain(home.search);
$('title').innerHTML = inline(home.title);
$('intro').innerHTML = blocks(home.intro);
$('how').innerHTML = inline(home.how);
for (const step of home.steps) {
  const item = document.createElement('li');
  item.innerHTML = `<b>${inline(step.title)}</b>${blocks(step.body)}`;
  $('steps').append(item);
}

$('back').innerHTML = inline(ui.back);
$('viewmode').setAttribute('aria-label', plain(ui.viewGroup));
$('human').innerHTML = inline(ui.human);
$('view').setAttribute('aria-label', plain(ui.canvas));
$('balance').innerHTML = inline(ui.balance(BUDGET));
$('test').innerHTML = inline(ui.test);

$('cards').innerHTML = KEYS.map(k => `<button class="card" data-a="${k}"><canvas width="400" height="240" data-s="${k}"></canvas><div><h2>${inline(ANIMALS[k].name)}</h2><p>${inline(ANIMALS[k].sub)}</p></div></button>`).join('');
document.querySelectorAll('.card canvas').forEach(cv => {
  const c = cv.getContext('2d'),
    l = layers(ANIMALS[cv.dataset.s]);
  c.drawImage(l.base, 0, 0, 400, 240);
  c.globalAlpha = .8;
  c.drawImage(l.red, 0, 0, 400, 240);
});
$('cards').addEventListener('click', e => {
  const b = e.target.closest('.card');
  if (b) location.hash = b.dataset.a;
});
$('viewmode').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  mode = b.dataset.v;
  syncMode();
  queue();
});
function syncMode() {
  $('viewmode').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === mode));
}
/* ---------- screens ---------- */
function show() {
  const h = location.hash.slice(1);
  if (KEYS.includes(h)) {
    if (h !== cur) {
      cur = h;
      drafts = {};
      build = fresh();
    }
    const A = ANIMALS[cur];
    $('pname').innerHTML = inline(A.name);
    $('eyebtn').innerHTML = inline(ui.eye(A.short));
    $('pintro').innerHTML = blocks(A.intro);
    $('home').hidden = true;
    $('play').hidden = false;
    $('result').hidden = true;
    mode = 'eye';
    syncMode();
    sync(build, ANIMALS[cur]);
    queue();
    scrollTo(0, 0);
  } else {
    // Leaving a round also clears drafts if the same animal is picked again.
    drafts = {};
    build = fresh();
    $('home').hidden = false;
    $('play').hidden = true;
  }
  save();
}
$('back').addEventListener('click', () => {
  location.hash = '';
});
addEventListener('hashchange', show);
function save() {
  try {
    window.claude?.hot?.snapshot(() => ({
      cur,
      build,
      drafts,
      densityMax: DENSITY_MAX
    }));
  } catch (e) {}
}
function start(d) {
  if (d && d.cur && KEYS.includes(d.cur) && d.build) {
    cur = d.cur;
    // Older snapshots can include retired types or designs over the new budget.
    const saved = {...d.drafts, [d.build.type]: d.build};
    for (const [type, eye] of Object.entries(TYPES)) {
      const draft = saved[type];
      if (draft?.type !== type || !COLS[draft.col]) continue;
      const restored = { ...(eye.restore ? eye.restore(draft) : draft) };
      if (restored.density != null) {
        // Legacy pit drafts stored separate 0–10 rod and cone counts.
        const scale = draft.density == null ? RECEPTOR_MAX : (d.densityMax ?? RECEPTOR_MAX);
        restored.density = Math.round(restored.density * DENSITY_MAX / scale);
      }
      if (cost(restored) <= BUDGET) drafts[type] = { bio: 0, ...restored };
    }
    build = Object.hasOwn(TYPES, d.build.type)
      ? drafts[d.build.type] ?? fresh(d.build.type)
      : drafts.pinhole ?? fresh();
  }
  show();
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
