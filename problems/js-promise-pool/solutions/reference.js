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
    const [end, i] = running.shift();
    now = end;
    finish[i] = end;
    if (next < durations.length) {
      running.push([now + durations[next], next]);
      next++;
    }
  }
  return finish;
}
