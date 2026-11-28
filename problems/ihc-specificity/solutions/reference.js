function specificity(selector) {
  let a = 0, b = 0, c = 0;
  function scan(s, sign) {
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (ch === "#") { a += sign; i = skipName(s, i + 1); }
      else if (ch === ".") { b += sign; i = skipName(s, i + 1); }
      else if (ch === "[") { b += sign; i = s.indexOf("]", i) + 1; }
      else if (ch === ":" && s[i + 1] === ":") { c += sign; i = skipName(s, i + 2); }
      else if (ch === ":") {
        const end = skipName(s, i + 1);
        const name = s.slice(i + 1, end).toLowerCase();
        if (s[end] === "(") {
          let depth = 0, j = end;
          for (; j < s.length; j++) {
            if (s[j] === "(") depth++;
            else if (s[j] === ")" && --depth === 0) break;
          }
          const inner = s.slice(end + 1, j);
          if (name === "not" || name === "is") {
            let best = null;
            for (const part of inner.split(",")) {
              const r = specificity(part.trim());
              if (!best || r[0] > best[0] || (r[0] === best[0] && (r[1] > best[1] || (r[1] === best[1] && r[2] > best[2])))) best = r;
            }
            a += best[0] * sign; b += best[1] * sign; c += best[2] * sign;
          } else if (name !== "where") {
            b += sign;
          }
          i = j + 1;
        } else {
          b += sign;
          i = end;
        }
      }
      else if (/[a-zA-Z]/.test(ch)) { c += sign; i = skipName(s, i); }
      else i++;
    }
  }
  function skipName(s, i) {
    while (i < s.length && /[a-zA-Z0-9_-]/.test(s[i])) i++;
    return i;
  }
  scan(selector, 1);
  return [a, b, c];
}
