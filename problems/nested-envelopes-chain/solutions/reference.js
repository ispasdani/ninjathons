function maxEnvelopes(envelopes) {
  const env = [...envelopes].sort((a, b) => (a[0] === b[0] ? b[1] - a[1] : a[0] - b[0]));
  const tails = [];
  for (const [, h] of env) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < h) lo = mid + 1;
      else hi = mid;
    }
    if (lo === tails.length) tails.push(h);
    else tails[lo] = h;
  }
  return tails.length;
}
