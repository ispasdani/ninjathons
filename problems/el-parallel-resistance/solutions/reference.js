function parallelResistance(resistors) {
  let inv = 0;
  for (const r of resistors) {
    if (r > 0) inv += 1 / r;
  }
  if (inv === 0) return 0;
  return Math.floor(1 / inv);
}

