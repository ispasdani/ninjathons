function nodeOrder(program) {
  const out = [];
  const ticks = [], micro = [], immediates = [], timers = [];
  let seq = 0;
  const run = (stmt) => {
    const [kind, ...rest] = stmt.split(" ");
    const body = rest.join(" ");
    if (kind === "log") out.push(body);
    else if (kind === "nextTick") ticks.push(body);
    else if (kind === "promise") micro.push(body);
    else if (kind === "immediate") immediates.push(body);
    else if (kind === "timeout") timers.push({ seq: seq++, body });
  };
  const runAll = (task) => task.split(" ; ").forEach(run);
  const drain = () => {
    while (ticks.length || micro.length) {
      while (ticks.length) runAll(ticks.shift());
      while (micro.length) runAll(micro.shift());
    }
  };
  program.forEach(run);
  drain();
  while (immediates.length || timers.length) {
    const batch = immediates.splice(0);
    for (const t of batch) { runAll(t); drain(); }
    const due = timers.splice(0);
    for (const t of due) { runAll(t.body); drain(); }
  }
  return out;
}
