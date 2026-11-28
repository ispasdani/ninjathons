function runTestSuite(tests, strategy) {
  let committed = { users: 0, posts: 0 };
  const out = [];
  for (const test of tests) {
    const [name, ...steps] = test.split(";").map((s) => s.trim());
    if (strategy === "truncate") committed = { users: 0, posts: 0 };
    let db = strategy === "transaction" ? { ...committed } : committed;
    if (strategy === "seed") { committed = { users: 2, posts: 0 }; db = committed; }
    let failure = null;
    for (const step of steps) {
      if (failure) break;
      const [cmd, table, n] = step.split(" ");
      if (cmd === "insert") db[table] += Number(n);
      else if (cmd === "delete") db[table] = Math.max(0, db[table] - Number(n));
      else if (cmd === "expect" && !failure && db[table] !== Number(n)) failure = "expected " + n + " " + table + ", found " + db[table];
    }
    if (strategy !== "transaction") committed = db;
    out.push(name + ": " + (failure ? "FAIL (" + failure + ")" : "pass"));
  }
  return out;
}
