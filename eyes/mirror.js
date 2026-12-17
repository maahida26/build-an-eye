export default {
  n: 'Concave mirror',
  cost: 8,
  gather: 1.1,
  sharp: .6,
  parameters: ['ap', 'rods', 'cones', 'len', 'col', 'pos'],
  draw(o, src, {
    blur,
    r
  }) {
    blur(o, src, r);
    blur(o, src, r, .22, 7);
  }
};
