function groupByKey(keys, vals) {
  const groups = {};
  for (let i = 0; i < keys.length; i++) {
  if (!groups[keys[i]]) groups[keys[i]] = [];
    groups[keys[i]].push(vals[i]);
  }
  return Object.keys(groups).sort().map((k) => k + ":" + groups[k].join(","));
}
