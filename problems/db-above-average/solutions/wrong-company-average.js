function aboveDepartmentAverage(employees) {
  const totals = new Map();
  for (const [, dept, salary] of employees) {
    const t = totals.get(dept) ?? [0, 0];
    t[0] += salary; t[1]++;
    totals.set(dept, t);
  }
  return employees
    .filter(([, dept, salary]) => { const all = [...totals.values()]; const sum = all.reduce((a, t) => a + t[0], 0), n = all.reduce((a, t) => a + t[1], 0); return salary * n > sum; })
    .map((e) => e[0])
    .sort((a, b) => a - b);
}
