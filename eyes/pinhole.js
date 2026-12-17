export default {
  n: 'Pit & pinhole',
  cost: 0,
  gather: .15,
  sharp: .12,
  parameters: ['ap', 'rods', 'cones', 'col', 'pos'],
  draw(o, src, {
    blur,
    r
  }) {
    blur(o, src, r);
  }
};
