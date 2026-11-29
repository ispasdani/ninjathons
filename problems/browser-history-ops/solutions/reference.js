function browserHistory(ops, args) {
  let cur = args[0];
  const back = [];
  const forward = [];
  const out = [cur];
  for (let i = 1; i < ops.length; i++) {
    const op = ops[i];
    if (op === "visit") {
      forward.length = 0;
      back.push(cur);
      cur = args[i];
      out.push(cur);
    } else if (op === "back") {
      let steps = Math.min(parseInt(args[i], 10), back.length);
      while (steps-- > 0) {
        forward.push(cur);
        cur = back.pop();
      }
      out.push(cur);
    } else {
      let steps = Math.min(parseInt(args[i], 10), forward.length);
      while (steps-- > 0) {
        back.push(cur);
        cur = forward.pop();
      }
      out.push(cur);
    }
  }
  return out;
}
