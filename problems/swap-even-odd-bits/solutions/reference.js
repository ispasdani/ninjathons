function swapOddEvenBits(n) {
  n >>>= 0;
  const even = n & 0xaaaaaaaa;
  const odd = n & 0x55555555;
  return ((even >>> 1) | (odd << 1)) >>> 0;
}
