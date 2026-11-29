function assignPartitions(nPartitions, consumerIds) {
  const owners = [...consumerIds].sort();
  if (!owners.length) return Array(nPartitions).fill("");
  return Array.from({ length: nPartitions }, (_, i) => owners[i % owners.length]);
}
