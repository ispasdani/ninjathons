function retrySummary(outcomes, maxAttempts, baseDelay, maxDelay) {
  let waited = 0;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const outcome = outcomes[attempt - 1] ?? "ok";
    if (outcome === "ok") return [attempt, waited, 1];
    if (outcome === "fatal") return [attempt, waited, 0];
    if (attempt < maxAttempts) waited += Math.min(maxDelay, baseDelay * 2 ** (attempt - 1));
  }
  return [maxAttempts, waited, 0];
}
