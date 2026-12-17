export default {
  n: 'Camera',
  cost: 12,
  gather: 1,
  sharp: 1,
  parameters: ['ap', 'vr', 'rods', 'cones', 'len', 'col', 'pos', 'tap'],
  draw(o, src, {
    blur,
    r
  }) {
    blur(o, src, r);
  }
};
