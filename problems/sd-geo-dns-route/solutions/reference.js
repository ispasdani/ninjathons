function geoRoute(userRegions, userRegion, latency) {
  let best = userRegions[0], bestL = latency[0];
  for (let i = 0; i < userRegions.length; i++) {
    const reg = userRegions[i], lat = latency[i];
    if (lat < bestL || (lat === bestL && reg < best)) { best = reg; bestL = lat; }
  }
  return best;
}
