function binaryNoAdj(n) {
  if (n === 0) return [""];
  let prev = ["0", "1"];
  for (let len = 1; len < n; len++) {
    const nxt = [];
    for (const s of prev) {
      nxt.push(s + "0");
      if (s[s.length - 1] !== "1") nxt.push(s + "1");
    }
    prev = nxt;
  }
  return prev.sort();
}
