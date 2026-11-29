function intervalIntersection(firstList, secondList) {
  const out = [];
  let i = 0, j = 0;
  while (i < firstList.length && j < secondList.length) {
    const [a, b] = firstList[i];
    const [c, d] = secondList[j];
    const lo = Math.max(a, c), hi = Math.min(b, d);
    if (lo <= hi) out.push(`${lo},${hi}`);
    if (b < d) i++; else j++;
  }
  return out;
}
