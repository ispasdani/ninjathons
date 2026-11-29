function priorityQueue(ops, priority, jobId) {
  const heap = [], out = [];
  let pi = 0, ji = 0;
  const push = (p, j) => {
    heap.push([p, j]);
    let i = heap.length - 1;
    while (i > 0) {
      const par = (i - 1) >> 1;
      const better = heap[par][0] > heap[i][0] || (heap[par][0] === heap[i][0] && heap[par][1] > heap[i][1]);
      if (!better) break;
      [heap[par], heap[i]] = [heap[i], heap[par]];
      i = par;
    }
  };
  const pop = () => {
    if (!heap.length) return -1;
    const top = heap[0][1];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        let l = i * 2 + 1, best = i;
        if (l < heap.length) {
          const betterL = heap[l][0] < heap[best][0] || (heap[l][0] === heap[best][0] && heap[l][1] < heap[best][1]);
          if (betterL) best = l;
        }
        const r = l + 1;
        if (r < heap.length) {
          const betterR = heap[r][0] < heap[best][0] || (heap[r][0] === heap[best][0] && heap[r][1] < heap[best][1]);
          if (betterR) best = r;
        }
        if (best === i) break;
        [heap[i], heap[best]] = [heap[best], heap[i]];
        i = best;
      }
    }
    return top;
  };
  for (const op of ops) {
    if (op === 0) push(-priority[pi], jobId[ji]), pi++, ji++;
    else out.push(pop());
  }
  return out;
}
