function loginRateLimit(maxFails, fails, lockMinutes, now, lastFailTimes) {
  const windowStart = now - lockMinutes;
  let count = 0;
  for (let i = 0; i < fails.length; i++) {
    if (fails[i] > 0 && lastFailTimes[i] > windowStart) count++;
  }
  return count < maxFails;
}
