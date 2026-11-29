function sortColors(nums) {
  let z = 0, o = 0, t = 0;
  for (const x of nums) {
    if (x === 0) z++; else if (x === 1) o++; else t++;
  }
  return [...Array(z).fill(0), ...Array(o).fill(1), ...Array(t).fill(2)];
}
