function eventLoopOrder(program) {
  const out = [];
  const micro = [];
  const timers = [];
  let seq = 0;
  let now = 0;
  function schedule(task, at) {
    const [kind, name, arg, ...rest] = task.split(" ");
    if (kind === "log") out.push(name);
    else if (kind === "micro") micro.push(task.slice(6));
    else if (kind === "timeout") timers.push({ at: at + Number(arg), seq: seq++, task: rest.join(" ") || "log " + name });
  }
  function drain() {
    const batch = micro.splice(0);
    for (const m of batch) schedule(m, now);
  }
  for (const line of program) schedule(line, 0);
  drain();
  while (timers.length) {
    timers.sort((a, b) => a.at - b.at || a.seq - b.seq);
    const t = timers.shift();
    now = Math.max(now, t.at);
    for (const part of t.task.split(" ; ")) schedule(part, now);
    drain();
  }
  return out;
}
