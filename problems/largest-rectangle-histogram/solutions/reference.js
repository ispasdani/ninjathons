function largestRectangleArea(heights) {
  const stack = [];
  let best = 0;
  const h = [...heights, 0];
  for (let i = 0; i < h.length; i++) {
    while (stack.length && h[stack[stack.length - 1]] > h[i]) {
      const idx = stack.pop();
      const left = stack.length ? stack[stack.length - 1] : -1;
      best = Math.max(best, h[idx] * (i - left - 1));
    }
    stack.push(i);
  }
  return best;
}
