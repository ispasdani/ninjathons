function findByTimes(appear, queries, interval, timeout) {
  return queries.map((start) => {
    for (let t = start; t <= start + timeout; t += interval) {
      const visible = appear.some(([from, to]) => t >= from && t <= to);
      if (visible) return "found at " + t;
    }
    return "timed out at " + (start + timeout);
  });
}
