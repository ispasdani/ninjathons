function findMaximumXOR(nums) {
  const root = {};
  for (const num of nums) {
    let node = root;
    for (let i = 30; i >= 0; i--) {
      const bit = (num >> i) & 1;
      if (!node[bit]) node[bit] = {};
      node = node[bit];
    }
  }
  let best = 0;
  for (const num of nums) {
    let node = root;
    let cur = 0;
    for (let i = 30; i >= 0; i--) {
      const bit = (num >> i) & 1;
      const opp = 1 - bit;
      if (node[opp] !== undefined) {
        cur |= 1 << i;
        node = node[opp];
      } else {
        node = node[bit];
      }
    }
    best = Math.max(best, cur);
  }
  return best;
}
