function diffChildren(oldList, newList) {
  const ops = [];
  const common = Math.min(oldList.length, newList.length);
  for (let i = 0; i < common; i++) if (oldList[i] !== newList[i]) ops.push("update " + i + " " + newList[i]);
  for (let i = common; i < newList.length; i++) ops.push("insert " + i + " " + newList[i]);
  for (let i = oldList.length - 1; i >= common; i--) ops.push("remove " + i);
  return ops;
}
