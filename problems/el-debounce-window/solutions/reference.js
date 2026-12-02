function debounce(times, window) {
  if (times.length === 0) return [];
  const out = [times[0]];
  let last = times[0];
  for (let i = 1; i < times.length; i++) {
    if (times[i] - last >= window) {
      out.push(times[i]);
      last = times[i];
    }
  }
  return out;
}

