function mergeShallow(aKeys, aVals, bKeys, bVals) {
  const m = Object.fromEntries(aKeys.map((k, i) => [k, aVals[i]]));
  for (let i = 0; i < bKeys.length; i++) m[bKeys[i]] = bVals[i];
  return Object.keys(m).sort().map((k) => k + ":" + m[k]);
}
