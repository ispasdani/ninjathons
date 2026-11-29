function minStack(ops, vals) {
  const stack = [];
  const mins = [];
  let vi = 0;
  const out = [];
  for (const op of ops) {
    if (op === 0) {
      const v = vals[vi++];
      stack.push(v);
      mins.push(mins.length ? Math.min(v, mins[mins.length - 1]) : v);
    } else if (op === 1) {
      stack.pop();
      mins.pop();
    } else if (op === 2) {
      out.push(stack[stack.length - 1]);
    } else {
      out.push(mins[mins.length - 1]);
    }
  }
  return out;
}
