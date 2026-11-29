function snowflakeIds(timestamps, machineIds, sequences) {
  return timestamps.map(
    (ts, i) =>
      (ts % 2000) * 1000000 + (machineIds[i] % 100) * 10000 + (sequences[i] % 10000),
  );
}
