function runPool(durations, limit) {
  const finish = new Array(durations.length);
  const running = [];
  let next = 0;
  let now = 0;
  while (next < durations.length && running.length < limit) {
    running.push([durations[next], next]);
    next++;
  }
  while (running.length) {
    running.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const batchEnd = Math.max(...running.map((x) => x[0]));
    for (const [end, i] of running) finish[i] = end;
    running.length = 0;
    now = batchEnd;
    while (next < durations.length && running.length < limit) { running.push([now + durations[next], next]); next++; }
  }
  return finish;
}
