function searchSteps(sorted, queries) {
  return queries.map((q) => {
    let linear = 0;
    for (let i = 0; i < sorted.length; i++) {
      linear++;
      if (sorted[i] >= q) break;
    }
    let lo = 0, hi = sorted.length - 1, binary = 0;
    while (lo <= hi) {
      binary++;
      const mid = (lo + hi) >> 1;
      if (sorted[mid] === q) break;
      if (sorted[mid] < q) lo = mid + 1;
      else hi = mid - 1;
    }
    return [linear, binary];
  });
}
