function reverseBits(n, width) {
  const mask = (1 << width) - 1;
  n &= mask;
  let rev = 0;
  for (let i = 0; i < width; i++) {
    rev = (rev << 1) | (n & 1);
    n >>= 1;
  }
  return rev;
}
