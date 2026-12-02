function informationGain(parent, left, right) {
  const ent = (counts) => {
    const total = counts.reduce((a, b) => a + b, 0);
    if (total === 0) return 0;
    let h = 0;
    for (const c of counts) if (c > 0) {
      const p = c / total;
      h -= p * Math.log2(p);
    }
    return h;
  };
  const n = parent.reduce((a, b) => a + b, 0);
  if (n === 0) return 0;
  const hp = ent(parent);
  const nl = left.reduce((a, b) => a + b, 0);
  const nr = right.reduce((a, b) => a + b, 0);
  return Math.floor(1000 * (hp - (nl * ent(left) + nr * ent(right)) / n));
}

