function retryDelays(attempts, baseMs) {
  const out = [];
  for (let i = 0; i < attempts; i++) out.push(baseMs * (2 ** i));
  return out;
}
