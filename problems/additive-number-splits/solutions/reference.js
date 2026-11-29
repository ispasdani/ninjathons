function isAdditiveNumber(num) {
  if (num.length < 3) return false;
  function lead(s) {
    return !(s.length > 1 && s[0] === "0");
  }
  function dfs(i, a, b) {
    if (i === num.length) return true;
    for (let j = i + 1; j <= num.length; j++) {
      const part = num.slice(i, j);
      if (!lead(part)) break;
      if (Number(part) !== a + b) continue;
      if (dfs(j, b, Number(part))) return true;
    }
    return false;
  }
  for (let i = 1; i < num.length; i++) {
    const first = num.slice(0, i);
    if (!lead(first)) break;
    for (let j = i + 1; j < num.length; j++) {
      const second = num.slice(i, j);
      if (!lead(second)) break;
      if (dfs(j, Number(first), Number(second))) return true;
    }
  }
  return false;
}
