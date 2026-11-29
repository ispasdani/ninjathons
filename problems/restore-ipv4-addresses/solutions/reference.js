function restoreIp(s) {
  const out = [];
  function ok(seg) {
    if (!seg || seg.length > 3 || (seg.length > 1 && seg[0] === "0")) return false;
    return Number(seg) <= 255;
  }
  function dfs(i, parts) {
    if (parts.length === 4) {
      if (i === s.length) out.push(parts.join("."));
      return;
    }
    for (let j = i + 1; j <= Math.min(i + 3, s.length); j++) {
      const seg = s.slice(i, j);
      if (ok(seg)) dfs(j, [...parts, seg]);
    }
  }
  dfs(0, []);
  return out.sort();
}
