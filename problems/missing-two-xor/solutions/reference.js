function missingTwo(nums, n) {
  let xorAll = 0;
  for (let i = 1; i <= n; i++) xorAll ^= i;
  for (const x of nums) xorAll ^= x;
  const diff = xorAll & -xorAll;
  let a = 0;
  let b = 0;
  for (let i = 1; i <= n; i++) {
    if (i & diff) a ^= i;
    else b ^= i;
  }
  for (const x of nums) {
    if (x & diff) a ^= x;
    else b ^= x;
  }
  return [Math.min(a, b), Math.max(a, b)];
}
