function bulkhead(max, ops) {
  let inflight = 0;
  const out = [];
  for (const op of ops) {
    if (op === 0) {
      if (inflight < max) { inflight++; out.push(true); }
      else out.push(false);
    } else {
      if (inflight > 0) inflight--;
      out.push(true);
    }
  }
  return out;
}
