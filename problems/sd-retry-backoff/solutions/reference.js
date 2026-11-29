function retryBackoff(maxAttempts, baseDelay, successesOnAttempt) {
  let total = 0;
  for (let a = 0; a < maxAttempts; a++) {
    if (a < successesOnAttempt.length && successesOnAttempt[a] === 1) return total;
    total += baseDelay * (2 ** a);
  }
  return -1;
}
