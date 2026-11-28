function runMock(ops) {
  const calls = [];
  let defaultReturn = "undefined";
  let once = [];
  const out = [];
  for (const op of ops) {
    const [cmd, ...args] = op.split(" ");
    if (cmd === "call") {
      calls.push(args);
      out.push(once.length ? once.shift() : defaultReturn);
    } else if (cmd === "returnValue") defaultReturn = args.join(" ");
    else if (cmd === "returnValueOnce") once.push(args.join(" "));
    else if (cmd === "callCount") out.push(String(calls.length));
    else if (cmd === "lastCall") out.push(calls.length ? "[" + calls[calls.length - 1].join(", ") + "]" : "undefined");
    else if (cmd === "nthCall") { const n = Number(args[0]); out.push(calls[n - 1] ? "[" + calls[n - 1].join(", ") + "]" : "undefined"); }
    else if (cmd === "calledWith") out.push(String(calls.some((c) => c.join(" ") === args.join(" "))));
    else if (cmd === "clear") { calls.length = 0; defaultReturn = "undefined"; once = []; }
    else if (cmd === "reset") { calls.length = 0; defaultReturn = "undefined"; once = []; }
  }
  return out;
}
