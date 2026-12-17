import { eyes, parameters } from '../ui/copy.js';
export default {
  n: eyes.compound,
  cost: 10,
  gather: .5,
  sharp: .35,
  parameters: ['ap', 'cones', 'col', 'pos'],
  overrides: {
    cones: { ...parameters.compoundReceptors, ratio: false },
    ap: parameters.facetAperture
  },
  draw(o, src, {
    mosaic,
    A
  }) {
    mosaic(o, src, A);
  }
};
