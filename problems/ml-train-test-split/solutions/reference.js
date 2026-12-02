const MOD = 2147483648n;

function lcgNext(x) {
  return Number((BigInt(x) * 1103515245n + 12345n) % MOD);
}

function trainTestSplit(n, testRatioMilli, seed) {
  const idx = Array.from({ length: n }, (_, i) => i);
  let x = seed;
  for (let i = n - 1; i > 0; i--) {
    x = lcgNext(x);
    const j = x % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  const k = Math.floor((n * testRatioMilli) / 10000);
  return idx.slice(0, k).sort((a, b) => a - b);
}

