function cacheKey(host, path, queryKeys, queryVals) {
  let base = host + path;
  if (!queryKeys.length) return base;
  const pairs = queryKeys.map((k, i) => [k, queryVals[i]]).sort((a, b) => a[0].localeCompare(b[0]));
  return base + "?" + pairs.map(([k, v]) => k + "=" + v).join("&");
}
