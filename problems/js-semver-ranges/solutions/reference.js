function satisfies(version, range) {
  const parse = (v) => v.split(".").map(Number);
  const cmp = (a, b) => {
    for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1;
    return 0;
  };
  const v = parse(version);
  if (range === "*") return true;
  if (range.startsWith(">=")) return cmp(v, parse(range.slice(2))) >= 0;
  if (range.startsWith("<")) return cmp(v, parse(range.slice(1))) < 0;
  if (range.startsWith("~")) {
    const b = parse(range.slice(1));
    return cmp(v, b) >= 0 && v[0] === b[0] && v[1] === b[1];
  }
  if (range.startsWith("^")) {
    const b = parse(range.slice(1));
    if (cmp(v, b) < 0) return false;
    if (b[0] > 0) return v[0] === b[0];
    if (b[1] > 0) return v[0] === 0 && v[1] === b[1];
    return v[0] === 0 && v[1] === 0 && v[2] === b[2];
  }
  return cmp(v, parse(range)) === 0;
}
