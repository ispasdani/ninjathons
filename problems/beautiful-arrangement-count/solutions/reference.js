function beautifulCount(n) {
  let count = 0;
  const used = Array(n).fill(false);
  function bt(pos) {
    if (pos === n) {
      count++;
      return;
    }
    for (let v = 1; v <= n; v++) {
      if (used[v - 1]) continue;
      if (v % (pos + 1) !== 0 && (pos + 1) % v !== 0) continue;
      used[v - 1] = true;
      bt(pos + 1);
      used[v - 1] = false;
    }
  }
  bt(0);
  return count;
}
