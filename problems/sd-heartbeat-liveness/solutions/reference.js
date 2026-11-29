function heartbeatAlive(timeout, lastBeat, now) {
  return lastBeat.map((lb) => now - lb <= timeout);
}
