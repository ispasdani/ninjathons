function runQueue(ops, vals) {
  const inStack = [];
  const outStack = [];
  let vi = 0;
  const out = [];
  const pour = () => {
    while (inStack.length) outStack.push(inStack.pop());
  };
  for (const op of ops) {
    if (op === 0) inStack.push(vals[vi++]);
    else {
      if (!outStack.length) pour();
      out.push(outStack.pop());
    }
  }
  return out;
}
