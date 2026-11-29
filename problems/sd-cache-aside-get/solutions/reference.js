function cacheAside(gets, cacheKeys, cacheVals, dbKeys, dbVals) {
  const cache = new Map(cacheKeys.map((k, i) => [k, cacheVals[i]]));
  const db = new Map(dbKeys.map((k, i) => [k, dbVals[i]]));
  return gets.map((k) => (cache.has(k) ? cache.get(k) : db.has(k) ? db.get(k) : -1));
}
