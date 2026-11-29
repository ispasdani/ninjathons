function loadShed(maxInflight, ops) {
  let inflight = 0;
  const out = [];
  for (const op of ops) {
    if (op === 0) {
      const ok = inflight < maxInflight;
      out.push(ok);
      if (ok) inflight++;
    } else inflight = Math.max(0, inflight - 1);
  }
  return out;
}
