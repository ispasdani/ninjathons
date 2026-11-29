function longestMountain(arr) {
  let best = 0;
  const n = arr.length;
  let i = 1;
  while (i < n) {
    while (i < n && arr[i] === arr[i - 1]) i++;
    if (i >= n) break;
    const start = i - 1;
    while (i < n && arr[i] > arr[i - 1]) i++;
    if (i === n || arr[i] === arr[i - 1]) continue;
    while (i < n && arr[i] < arr[i - 1]) i++;
    best = Math.max(best, i - start);
  }
  return best;
}
