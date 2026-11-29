function deleteMiddle(ops, vals) {
  const stack = [];
  let vi = 0;
  const out = [];
  for (const op of ops) {
    if (op === 0) stack.push(vals[vi++]);
    else if (op === 1) out.push(stack.pop());
    else if (op === 2) stack.splice(Math.floor(stack.length / 2), 1);
    else out.push(stack[stack.length - 1]);
  }
  return out;
}
