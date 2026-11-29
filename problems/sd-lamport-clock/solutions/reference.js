function lamportTick(ops, times) {
  let clock = 0;
  const out = [];
  for (let i = 0; i < ops.length; i++) {
    const op = ops[i];
    if (op === 0) { clock++; out.push(clock); }
    else if (op === 1) out.push(clock);
    else { clock = Math.max(clock, times[i]) + 1; out.push(clock); }
  }
  return out;
}
