function timeoutBudget(budgetMs, spent) {
  let rem = budgetMs;
  const out = [];
  for (const s of spent) {
    const ok = s <= rem;
    out.push(ok);
    if (ok) rem -= s;
  }
  return out;
}
