function canCompleteCircuit(gas, cost) {
  const n = gas.length;
  let sumGas = 0, sumCost = 0, tank = 0, start = 0;
  for (let i = 0; i < n; i++) {
    sumGas += gas[i];
    sumCost += cost[i];
    tank += gas[i] - cost[i];
    if (tank < 0) {
      start = i + 1;
      tank = 0;
    }
  }
  return sumGas < sumCost ? -1 : start;
}
