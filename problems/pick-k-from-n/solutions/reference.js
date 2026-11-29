function combine(n, k) {
  if (k < 0 || k > n || n < 0) return [];
  const out = [];
  const path = [];
  function bt(start) {
    if (path.length === k) {
      out.push(path.join(","));
      return;
    }
    for (let v = start; v <= n; v++) {
      path.push(v);
      bt(v + 1);
      path.pop();
    }
  }
  bt(1);
  return out.sort();
}
