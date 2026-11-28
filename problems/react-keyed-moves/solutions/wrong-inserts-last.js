function keyedOps(oldKeys, newKeys) {
  const oldIndex = new Map(oldKeys.map((k, i) => [k, i]));
  const ops = [];
  let lastPlaced = 0;
  for (const key of newKeys) {
    if (!oldIndex.has(key)) continue;
    const i = oldIndex.get(key);
    if (i < lastPlaced) ops.push("move " + key);
    else lastPlaced = i;
  }
  const kept = new Set(newKeys);
  for (const key of newKeys) if (!oldIndex.has(key)) ops.push("insert " + key);
  for (const key of oldKeys) if (!kept.has(key)) ops.push("remove " + key);
  return ops;
}
