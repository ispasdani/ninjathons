function bitwiseComplement(n, width) {
  const mask = (1 << width) - 1;
  return (n ^ mask) & mask;
}
