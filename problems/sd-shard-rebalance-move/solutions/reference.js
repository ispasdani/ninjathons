function rebalanceMoves(fromCounts, toCounts) {
  let s = 0;
  for (let i = 0; i < fromCounts.length; i++) s += Math.abs(fromCounts[i] - toCounts[i]);
  return Math.floor(s / 2);
}
