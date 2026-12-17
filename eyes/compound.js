import { eyes, parameters } from '../ui/copy.js';
export default {
  n: eyes.compound,
  cost: 13,
  gather: .5,
  sharp: .35,
  parameters: ['ap', 'vr', 'density', 'col', 'tap', 'bio', 'multi'],
  overrides: {
    vr: { locked: true, note: parameters.apertureVariability.compoundNote }
  },
  receptors({density}) {
    return { rods: 0, cones: density };
  },
  restore({rods, cones, ...draft}) {
    return { multi: 0, ...draft, density: draft.density ?? cones ?? 0, vr: 0, pos: 10 };
  },
  draw(o, src, {
    mosaic,
    A
  }) {
    mosaic(o, src, A);
  }
};
