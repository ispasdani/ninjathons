function pubsub(ops, topic, payload, subId) {
  const subs = new Map();
  let si = 0;
  const out = [];
  for (let i = 0; i < ops.length; i++) {
    const t = topic[i];
    if (ops[i] === 0) {
      if (!subs.has(t)) subs.set(t, new Set());
      subs.get(t).add(subId[si++]);
    } else if (ops[i] === 1) subs.get(t)?.delete(subId[si++]);
    else out.push(subs.has(t) ? subs.get(t).size : 0);
  }
  return out;
}
