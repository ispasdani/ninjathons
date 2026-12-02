const MOD = 2 ** 31;

function lcgNext(x) {
  return (Math.imul(x, 1103515245) + 12345) % MOD;
}

function dropoutMask(n, keepMilli, seed) {
  const out = [];
  let x = seed;
  for (let i = 0; i < n; i++) {
    x = lcgNext(x);
    out.push((x % 10000) < keepMilli ? 1 : 0);
  }
  return out;
}

