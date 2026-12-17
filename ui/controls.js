import { TYPES, COLS, cost, stats, BUDGET } from '../engine/simulation.js';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
})[c]);
const CTRL = [{
  k: 'type',
  kind: 'seg',
  label: 'Type of eye',
  opts: Object.entries(TYPES).map(([v, t]) => ({
    v,
    n: t.n,
    cost: t.cost
  })),
  info: 'Scientists recognize about 10 fundamentally different ways of building an eye. Here are four. <b>Camera:</b> one lens focuses a sharp image onto the retina, as in humans and octopuses. <b>Compound:</b> hundreds of tiny tubes (ommatidia), each seeing one dot of the scene, so the world looks like a mosaic, as in insects. <b>Concave mirror:</b> a curved mirror behind the retina reflects and focuses light, as in scallops. <b>Pit &amp; pinhole:</b> a cup of light-sensitive cells, or a tiny hole with no lens. It costs almost nothing but gives a dim, blurry picture, as in flatworms and the nautilus.'
}, {
  k: 'ap',
  kind: 'range',
  label: 'Aperture',
  max: 10,
  lo: 'Small',
  hi: 'Wide',
  info: 'Aperture is the opening in a lens through which light passes to enter. A greater aperture allows more light in while a smaller aperture allows less light in. We can understand aperture as the pupil size in vertebrates. Too wide in bright sunlight and everything washes out.'
}, {
  k: 'vr',
  kind: 'range',
  label: 'Aperture variability',
  max: 6,
  lo: 'Fixed',
  hi: 'Very flexible',
  info: 'Aperture variability is how much an eye can change the size of its aperture. Your pupils shrink in bright light and widen in the dark, so you can see in both. An eye with a fixed aperture is stuck with one setting: a wide one is dazzled by sunlight, and a narrow one is blind at night. The more variable the aperture, the better the eye copes with both too much and too little light.'
}, {
  k: 'density',
  kind: 'range',
  label: 'Photoreceptor density',
  max: 20,
  lo: 'None',
  hi: 'Many',
  info: 'Photoreceptors are light-sensitive cells in the retina. Density describes how many rods and cones are packed into a given area. More receptors can help an eye collect light or resolve finer detail.'
}, {
  k: 'mix',
  kind: 'range',
  label: 'Rod-to-cone ratio',
  labels: TYPES.camera.ratios,
  max: TYPES.camera.ratios.length - 1,
  info: 'Rods are sensitive to dim light. Cones provide color and fine detail in bright light. A low ratio means mostly cones, medium means equal numbers, and high means mostly rods.'
}, {
  k: 'rods',
  kind: 'range',
  label: 'Rods',
  max: 10,
  lo: 'None',
  hi: 'Many',
  info: 'Rods and cones are the two main types of photoreceptors, which are specialized cells for detecting light, in vertebrate eyes. Rods are tall, cylindrical, and very sensitive to light. They’re used primarily for dim light environments and can’t see color.'
}, {
  k: 'cones',
  kind: 'range',
  label: 'Cones',
  max: 10,
  lo: 'None',
  hi: 'Many',
  ratio: true,
  info: 'Cones are cone-like structures with a circular bottom and pointed top, and are much less sensitive to light than rods. However, they can detect colors, and packed tightly they give sharp, detailed vision in good light.'
}, {
  k: 'len',
  kind: 'range',
  label: 'Rod length',
  max: 8,
  lo: 'Short',
  hi: 'Long',
  info: 'The longer a rod is, the more opsins it can fit in its outer segment. Opsins are light-sensitive proteins: each one that catches a photon (a particle of light) starts the electrical signal that becomes vision. More opsins means more of the scarce light gets caught.'
}, {
  k: 'col',
  kind: 'seg',
  label: 'Color vision',
  opts: COLS.map((o, i) => ({
    v: i + 1,
    n: o.n,
    cost: o.cost
  })),
  info: 'In vertebrates, color vision depends on how many classes of cone cells an organism has. <b>Monochromacy</b> (1 class) sees only shades of gray. <b>Dichromacy</b> (2) mixes up reds and greens, like most mammals. <b>Trichromacy</b> (3) separates red, green and blue, like most humans. <b>Tetrachromacy</b> (4) adds ultraviolet, like many birds. Some animals go even further. With <b>five or more</b> classes they can tell apart shades that look identical to us, like dragonflies and mantis shrimp. Color needs cones: with zero cones you see in gray, though one deep-sea fish breaks this rule.'
}, {
  k: 'pos',
  kind: 'range',
  label: 'Eye position',
  max: 10,
  lo: 'Facing forward',
  hi: 'On the sides',
  info: 'Forward-facing eyes overlap their views, giving depth perception (binocular vision), which helps hunters judge the distance to prey. Eyes on the sides of the head see almost all the way around, which helps spot danger, but they overlap very little.'
}, {
  k: 'tap',
  kind: 'seg',
  label: 'Tapetum lucidum',
  opts: [{
    v: 0,
    n: 'None',
    cost: 0
  }, {
    v: 1,
    n: 'Yes',
    cost: 6
  }],
  info: 'The tapetum lucidum is a layer of tissue behind the eye’s retina that reflects visible light back through the retina. This increases the amount of light available to the photoreceptors, improving animals’ ability to see in dim light environments. It is why cats’ eyes shine in headlights.'
}];
export function controlsFor(type) {
  const eye = TYPES[type];
  return CTRL.filter(c => c.k === 'type' || eye.parameters.includes(c.k)).map(c => ({
    ...c,
    ...eye.overrides?.[c.k]
  }));
}
function rangeControl(c) {
  const labels = c.labels
    ? '<div class="mix-labels" aria-hidden="true">' + c.labels.map(label => '<span>' + label + '</span>').join('') + '</div>'
    : '<div class="ends"><span>' + c.lo + '</span><span>' + c.hi + '</span></div>';
  return `<input type="range" id="r-${c.k}" min="0" max="${c.max}" step="1" value="0" aria-label="${c.label}">
    ${labels}${c.ratio ? '<p class="ratio" id="ratio"></p>' : ''}`;
}
const isFree = key => key === 'pos' || key === 'mix';

function populate(controls) {
  $('controls').innerHTML = controls.map(c => `<div class="ctl"><div class="ch"><b>${c.label}</b><span class="cost" id="k-${c.k}"></span></div>${c.kind === 'range' ? rangeControl(c) : `<div class="seg" role="group" aria-label="${c.label}">${c.opts.map(o => `<button data-k="${c.k}" data-v="${o.v}">${o.n}<small>${o.cost} tokens</small></button>`).join('')}</div>`}<details><summary>What is this?</summary><p>${c.info}</p></details></div>`).join('');
}
export function bindControls(getBuild, change, switchEye) {
  $('controls').addEventListener('input', e => {
    if (e.target.type !== 'range') return;
    const build = getBuild();
    const k = e.target.id.slice(2);
    let v = +e.target.value;
    if (!isFree(k)) {
      const room = BUDGET - (cost(build) - build[k]);
      if (v > room) {
        v = room;
        e.target.value = v;
      }
    }
    change({
      ...build,
      [k]: v
    });
  });
  $('controls').addEventListener('click', e => {
    const b = e.target.closest('button[data-k]');
    if (!b || b.disabled) return;
    const k = b.dataset.k;
    if (k === 'type') return switchEye(b.dataset.v);
    const next = {
      ...getBuild(),
      [k]: +b.dataset.v
    };
    if (cost(next) <= BUDGET) change(next);
  });
}
let activeType;
export function sync(build, animal) {
  const controls = controlsFor(build.type);
  if (activeType !== build.type) {
    populate(controls);
    if (activeType) document.querySelector('button[data-k="type"][data-v="' + build.type + '"]').focus({
      preventScroll: true
    });
    activeType = build.type;
  }
  const used = cost(build);
  $('left').textContent = BUDGET - used;
  $('used').style.width = used * 100 / BUDGET + '%';
  for (const c of controls) {
    if (c.kind === 'range') {
      const input = $('r-' + c.k);
      input.value = build[c.k];
      if (c.labels) {
        const label = c.labels[build[c.k]];
        input.setAttribute('aria-valuetext', label);
        $('k-' + c.k).textContent = label + ' · Free';
        continue;
      }
      $('k-' + c.k).textContent = isFree(c.k) ? 'Free' : `${build[c.k]} token${build[c.k] === 1 ? '' : 's'}`;
    } else {
      const curOpt = c.opts.find(o => o.v === build[c.k]);
      $('k-' + c.k).textContent = `${curOpt.cost} tokens`;
      document.querySelectorAll(`button[data-k="${c.k}"]`).forEach(b => {
        const v = c.k === 'type' ? b.dataset.v : +b.dataset.v,
          o = c.opts.find(x => x.v === v);
        b.setAttribute('aria-pressed', v === build[c.k]);
        b.disabled = c.k !== "type" && v !== build[c.k] && used - curOpt.cost + o.cost > BUDGET;
      });
    }
  }
  if ($('ratio')) $('ratio').textContent = `Rod to cone ratio ${build.rods} : ${build.cones}`;
  const s = stats(build, animal.L);
  const light = s.E < .35 ? 'Nearly black' : s.E < .7 ? 'Dim and grainy' : s.E <= 3 ? 'Good' : 'Washed out';
  const sharp = s.A >= .85 ? 'Razor sharp' : s.A >= .5 ? 'Clear' : s.A >= .25 ? 'Soft and blurry' : 'Very blurry';
  const col = ['Shades of gray', '2 color channels', '3 color channels', '4, including UV', '5 or more, including UV'][s.cls - 1] + (s.pig >= 2 && s.cls === 1 ? ' (extra pigment for red light)' : '');
  $('readout').innerHTML = [['Light', light], ['Sharpness', sharp], ['Color', col], ['View', `${Math.min(360, s.fov)}° around, ${s.bino}° with depth`]].map(([a, b]) => `<div class="ro"><span>${a}</span><b>${esc(b)}</b></div>`).join('');
}
