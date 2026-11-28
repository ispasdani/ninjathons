function makeLimiter(limit, windowMs) {
  const accepted = [];
  return function allow(t) {
    while (accepted.length && accepted[0] <= t - windowMs) accepted.shift();
    if (accepted.length < limit) {
      accepted.push(t);
      return true;
    }
    return false;
  };
}
function rateLimit(times, limit, windowMs) {
  const allow = makeLimiter(limit, windowMs);
  return times.map(allow);
}
