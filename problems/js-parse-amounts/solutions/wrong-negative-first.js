class ParseError extends Error {
  constructor(reason) { super(reason); this.name = "ParseError"; }
}
function parseAmount(text) {
  const s = text.trim();
  if (!s) throw new ParseError("empty");
  const m = s.match(/^(-)?(\d{1,3}(?:,\d{3})*|\d+)(?:\.(\d+))?$/);
  if (s.startsWith("-")) throw new ParseError("negative");
  if (!m) throw new ParseError("not a number");
  if (m[3] !== undefined && m[3].length > 2) throw new ParseError("too many decimals");
  const cents = Number(m[2].replace(/,/g, "")) * 100 + Number((m[3] ?? "").padEnd(2, "0"));
  if (m[1]) throw new ParseError("negative");
  if (cents > 100000000) throw new ParseError("too large");
  return cents;
}
function parseAmounts(inputs) {
  let total = 0;
  const out = inputs.map((t) => {
    try {
      const c = parseAmount(t);
      total += c;
      return String(c);
    } catch (err) {
      if (err instanceof ParseError) return "error: " + err.message;
      throw err;
    }
  });
  out.push("total: " + total);
  return out;
}
