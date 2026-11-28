function browserCoverage(minVersions, usage) {
  let total = 0;
  for (const [browser, version, share] of usage) {
    const min = minVersions[browser];
    if (min !== -1 && version >= min) total += share;
  }
  return total;
}
