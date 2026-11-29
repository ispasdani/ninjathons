function shardByMod(shardCount, keys) {
  return keys.map((k) => ((k % shardCount) + shardCount) % shardCount);
}
