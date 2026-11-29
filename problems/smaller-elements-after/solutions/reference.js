function countSmaller(nums) {
  const arr = [...new Set(nums)].sort((a, b) => a - b);
  const rank = new Map(arr.map((v, i) => [v, i]));
  const bit = new Array(arr.length + 2).fill(0);
  const add = (i) => {
    i++;
    while (i < bit.length) {
      bit[i]++;
      i += i & -i;
    }
  };
  const sum = (i) => {
    i++;
    let s = 0;
    while (i) {
      s += bit[i];
      i -= i & -i;
    }
    return s;
  };
  const out = [];
  for (const x of nums) {
    const r = rank.get(x);
    out.push(sum(r - 1));
    add(r);
  }
  return out;
}
