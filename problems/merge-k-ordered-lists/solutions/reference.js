function mergeKLists(lists) {
  const heap = [];
  const push = (v, li, j) => {
    let i = heap.length;
    heap.push([v, li, j]);
    while (i) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (!heap.length) return top;
    heap[0] = last;
    let i = 0;
    while (true) {
      let l = i * 2 + 1, r = i * 2 + 2, s = i;
      if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
      if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
      if (s === i) break;
      [heap[i], heap[s]] = [heap[s], heap[i]];
      i = s;
    }
    return top;
  };
  lists.forEach((lst, li) => {
    if (lst.length) push(lst[0], li, 0);
  });
  const out = [];
  while (heap.length) {
    const [val, li, j] = pop();
    out.push(val);
    if (j + 1 < lists[li].length) push(lists[li][j + 1], li, j + 1);
  }
  return out;
}
