function simulateClicks(start, clicks) {
  let state = start;
  const out = [];
  for (const handler of clicks) {
    const snapshot = state;
    let queue = [];
    for (const call of handler.split(";").map((c) => c.trim())) {
      const [kind, arg] = call.split(" ");
      const n = Number(arg);
      if (kind === "set") queue.push(() => snapshot + n);
      else if (kind === "setTo") queue.push(() => n);
      else if (kind === "update") queue.push((prev) => prev + n);
      else if (kind === "double") queue.push((prev) => prev * 2);
    }
    if (queue.length) state = queue[queue.length - 1](state);
    out.push(state);
  }
  return out;
}
