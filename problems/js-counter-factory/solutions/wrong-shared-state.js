let value;
function makeCounter(start, step) {
  value = start;
  return {
    inc: () => (value += step),
    dec: () => (value -= step),
    reset: () => (value = start),
    get: () => value,
  };
}
function runCounters(ops) {
  const counters = {};
  const out = [];
  for (const op of ops) {
    const [cmd, name, a, b] = op.split(" ");
    if (cmd === "create") counters[name] = makeCounter(Number(a), Number(b));
    else out.push(counters[name][cmd]());
  }
  return out;
}
