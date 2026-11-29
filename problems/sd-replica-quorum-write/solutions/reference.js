function quorumWrite(n, ack, w) {
  let s = 0;
  for (const x of ack) s += x;
  return s >= w;
}
