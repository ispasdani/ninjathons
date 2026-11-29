function snapshotArray(length, ops, index, value) {
  const arr = Array(length).fill(0);
  const snaps = [];
  let snapCount = 0;
  let ii = 0;
  const out = [];
  for (const op of ops) {
    if (op === 0) {
      arr[index[ii]] = value[ii++];
    } else if (op === 1) {
      snaps.push(arr.slice());
      out.push(snapCount++);
    } else {
      out.push(snaps[value[ii]][index[ii++]]);
    }
  }
  return out;
}
