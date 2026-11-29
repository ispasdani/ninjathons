function hammingDistance(x, y) {
  let z = x ^ y;
  let c = 0;
  while (z) {
    z &= z - 1;
    c++;
  }
  return c;
}
