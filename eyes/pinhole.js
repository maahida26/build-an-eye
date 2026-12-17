import { eyes } from '../ui/copy.js';
export default {
  n: eyes.pinhole,
  cost: 2,
  gather: .15,
  sharp: .12,
  parameters: ['ap', 'rods', 'cones', 'col', 'pos', 'bio'],
  draw(o, src, {
    blur,
    r
  }) {
    blur(o, src, r);
  }
};
