function slidingWindowRate(limit, window, times) {
  const allowed = [];
  const out = [];
  for (const t of times) {
    let count = 0;
    for (const at of allowed) if (t - window < at && at <= t) count++;
    const ok = count < limit;
    out.push(ok);
    if (ok) allowed.push(t);
  }
  return out;
}
