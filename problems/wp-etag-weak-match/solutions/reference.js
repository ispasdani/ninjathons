function etagMatch(a, b) {
  function norm(s) {
    s = s.trim();
    if (s.startsWith("W/")) s = s.slice(2).trim();
    if (s.length >= 2 && s[0] === '"' && s[s.length - 1] === '"') s = s.slice(1, -1);
    return s;
  }
  return norm(a) === norm(b);
}
