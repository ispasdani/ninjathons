function whatIsThis(calls) {
  return calls.map((expr) => {
    if (expr.startsWith("new ")) return "new object";
    if (expr.startsWith("(0, ")) return "undefined";
    const bindIdx = expr.lastIndexOf(".bind(");
    if (bindIdx !== -1) {
      const end = expr.indexOf(")", bindIdx);
      return expr.slice(bindIdx + 6, end);
    }
    const m = expr.match(/^(.*)\.(call|apply)\(([^,)]*)/);
    if (m) return m[3];
    const callee = expr.slice(0, expr.lastIndexOf("("));
    const dot = callee.lastIndexOf(".");
    return dot === -1 ? "undefined" : callee.slice(0, dot);
  });
}
