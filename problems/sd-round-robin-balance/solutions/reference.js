function roundRobin(nServers, arrivals) {
  return arrivals.map((_, i) => i % nServers);
}
