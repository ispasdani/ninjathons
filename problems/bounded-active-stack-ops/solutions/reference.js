function boundedStack(k, ops, vals) {
  const stack = [];
  let vi = 0;
  const out = [];
  for (const op of ops) {
    if (op === 0) {
      if (stack.length < k) stack.push(vals[vi]);
      vi++;
    } else {
      out.push(stack.pop());
    }
  }
  return out;
}
