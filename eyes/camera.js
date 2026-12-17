// Low and High preserve the falcon's 2:10 and cat's 8:2 presets.
const rodShares = [0, 1/6, 1/2, 4/5, 1];

export default {
  ratios: ['All Cones', 'Low', 'Medium', 'High', 'All Rods'],
  receptors({density, mix}) {
    const rods = density * rodShares[mix];
    return { rods, cones: density - rods };
  },
  restore(build) {
    if (build.density != null) return build;
    const {rods, cones, ...rest} = build;
    const density = rods + cones;
    const share = density ? rods / density : 0.5;
    const mix = rodShares.reduce((best, value, i) =>
      Math.abs(value - share) < Math.abs(rodShares[best] - share) ? i : best, 2);
    return {...rest, density, mix};
  },
  n: 'Camera',
  cost: 10,
  gather: 1,
  sharp: 1,
  parameters: ['ap', 'vr', 'density', 'mix', 'len', 'col', 'pos', 'tap'],
  draw(o, src, {
    blur,
    r
  }) {
    blur(o, src, r);
  }
};
