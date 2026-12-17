import { eyes } from '../ui/copy.js';
export default {
  n: eyes.pinhole,
  cost: 2,
  gather: .15,
  sharp: .12,
  parameters: ['ap', 'density', 'pos', 'bio'],
  receptors({density}) {
    // Use the balanced response of the old sliders, with no color vision.
    return { rods: density / 2, cones: density / 2 };
  },
  restore({rods = 0, cones = 0, ...draft}) {
    return { ...draft, density: draft.density ?? rods + cones, col: 0 };
  },
  draw(o, src, {
    blur,
    r
  }) {
    blur(o, src, r);
  }
};
