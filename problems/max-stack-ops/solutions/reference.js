function maxStack(ops, vals) {
  const stack = [];
  const maxs = [];
  let vi = 0;
  const out = [];
  const push = (v) => {
    stack.push(v);
    maxs.push(maxs.length ? Math.max(v, maxs[maxs.length - 1]) : v);
  };
  for (const op of ops) {
    if (op === 0) push(vals[vi++]);
    else if (op === 1) {
      out.push(stack.pop());
      maxs.pop();
    } else if (op === 2) out.push(stack[stack.length - 1]);
    else if (op === 3) out.push(maxs[maxs.length - 1]);
    else {
      const m = maxs.pop();
      const buf = [];
      while (stack[stack.length - 1] !== m) {
        buf.push(stack.pop());
        maxs.pop();
      }
      out.push(stack.pop());
      for (let i = buf.length - 1; i >= 0; i--) push(buf[i]);
    }
  }
  return out;
}
