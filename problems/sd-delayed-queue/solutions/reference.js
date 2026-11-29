function delayedQueue(ops, ids, readyAt, now) {
  const pending = [], out = [];
  let ii = 0, ri = 0, ni = 0;
  for (const op of ops) {
    if (op === 0) pending.push([readyAt[ri++], ids[ii++]]);
    else {
      const t = now[ni++];
      pending.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      let found = -1;
      for (let i = 0; i < pending.length; i++) {
        if (pending[i][0] <= t) { found = pending[i][1]; pending.splice(i, 1); break; }
      }
      out.push(found);
    }
  }
  return out;
}
