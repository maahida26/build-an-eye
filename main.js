import cat from './animals/cat.js';
import dragonfly from './animals/dragonfly.js';
import dragon from './animals/dragonfish.js';
import falcon from './animals/falcon.js';
import { fresh, TYPES, COLS } from './engine/simulation.js';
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
$('cards').innerHTML = KEYS.map(k => `<button class="card" data-a="${k}"><canvas width="400" height="240" data-s="${k}"></canvas><div><h2>${ANIMALS[k].name}</h2><p>${ANIMALS[k].sub}</p></div></button>`).join('');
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
    $('pname').textContent = A.name;
    $('eyebtn').textContent = `Through the ${A.short}’s eye`;
    $('pintro').textContent = A.intro;
    $('home').hidden = true;
    $('play').hidden = false;
    $('result').hidden = true;
    mode = 'eye';
    syncMode();
    sync(build, ANIMALS[cur]);
    queue();
    scrollTo(0, 0);
  } else {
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
      drafts
    }));
  } catch (e) {}
}
function start(d) {
  if (d && d.cur && KEYS.includes(d.cur) && d.build && TYPES[d.build.type] && COLS[d.build.col - 1]) {
    cur = d.cur;
    drafts = d.drafts ?? {};
    if (drafts.camera) drafts.camera = TYPES.camera.restore(drafts.camera);
    build = d.build.type === 'camera' ? TYPES.camera.restore(d.build) : d.build;
    drafts[build.type] = build;
  }
  show();
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
