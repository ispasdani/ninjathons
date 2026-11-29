function eventLog(ops, payloads) {
  const log = [];
  const out = [];
  for (let i = 0; i < ops.length; i++) {
  if (ops[i] === 0) { log.push(payloads[i]); out.push(log.length - 1); }
  else out.push(payloads[i] >= 0 && payloads[i] < log.length ? log[payloads[i]] : -1);
  }
  return out;
}
