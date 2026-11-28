function runTransactions(balances, statements) {
  let committed = [...balances];
  let working = null;
  let failed = false;
  const out = [];
  for (const s of statements) {
    const [cmd, a, b, amt] = s.split(" ");
    if (cmd === "BEGIN") {
      if (working) { out.push("error: already in a transaction"); continue; }
      working = [...committed];
      failed = false;
      out.push("BEGIN");
    } else if (cmd === "TRANSFER") {
      const from = Number(a), to = Number(b), n = Number(amt);
      const target = working ?? [...committed];
      if (working && failed) { out.push("error: transaction aborted"); continue; }
      if (target[from] - n < 0) {
        out.push("error: account " + from + " would go below 0");
        if (working) failed = true;
        continue;
      }
      target[from] -= n;
      target[to] += n;
      if (!working) committed = target;
      out.push("TRANSFER " + n);
    } else if (cmd === "COMMIT") {
      if (!working) { out.push("error: no transaction"); continue; }
      if (failed) { out.push("ROLLBACK"); }
      else { committed = working; out.push("COMMIT"); }
      working = null;
      failed = false;
    } else if (cmd === "ROLLBACK") {
      if (!working) { out.push("error: no transaction"); continue; }
      working = null;
      failed = false;
      out.push("ROLLBACK");
    } else if (cmd === "SHOW") {
      out.push((working ?? committed).join(" "));
    }
  }
  out.push("final " + committed.join(" "));
  return out;
}
