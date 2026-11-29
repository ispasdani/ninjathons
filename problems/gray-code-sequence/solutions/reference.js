function grayCode(n) {
  if (n === 0) return [0];
  let res = [0, 1];
  for (let b = 2; b <= n; b++) {
    res = res.map((x) => x << 1).concat([...res].reverse().map((x) => (x << 1) | 1));
  }
  return res;
}
