export default {
  n: 'Compound',
  cost: 10,
  gather: .5,
  sharp: .35,
  parameters: ['ap', 'cones', 'col', 'pos'],
  overrides: {
    cones: {
      label: 'Photoreceptors',
      ratio: false,
      info: 'Each facet of a compound eye contains light-sensitive cells. In this model they play the role of cones, helping resolve detail and detect color.'
    },
    ap: {
      label: 'Facet aperture',
      info: 'Each facet admits light through a small opening. Wider openings gather more light.'
    }
  },
  draw(o, src, {
    mosaic,
    A
  }) {
    mosaic(o, src, A);
  }
};
