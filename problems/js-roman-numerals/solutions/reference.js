function romanNumerals(values) {
  const table = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  const toRoman = (n) => {
    let out = "";
    for (const [v, s] of table) while (n >= v) { out += s; n -= v; }
    return out;
  };
  const fromRoman = (s) => {
    const val = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    if (!/^[IVXLCDM]+$/.test(s)) return null;
    let n = 0;
    for (let i = 0; i < s.length; i++) {
      const v = val[s[i]], next = val[s[i + 1]] ?? 0;
      n += v < next ? -v : v;
    }
    return n >= 1 && n <= 3999 && toRoman(n) === s ? n : null;
  };
  return values.map((v) => {
    if (/^\d+$/.test(v)) {
      const n = Number(v);
      return n >= 1 && n <= 3999 ? toRoman(n) : "invalid";
    }
    const n = fromRoman(v);
    return n === null ? "invalid" : String(n);
  });
}
