function circuitBreaker(failureThreshold, ops) {
  let closed = true, failures = 0;
  const out = [];
  for (const op of ops) {
    if (closed) {
      if (op === 0) { failures = 0; out.push("ok"); }
      else {
        out.push("fail");
        failures++;
        if (failures >= failureThreshold) { closed = false; failures = 0; }
      }
    } else if (op === 0) { closed = true; failures = 0; out.push("ok"); }
    else out.push("fail");
  }
  return out;
}
