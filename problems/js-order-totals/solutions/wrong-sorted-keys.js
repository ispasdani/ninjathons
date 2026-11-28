function summarizeOrders(json) {
  const orders = JSON.parse(json);
  const totals = {};
  for (const order of orders) {
    let sum = 0;
    for (const line of order.items) sum += line.qty * line.price;
    totals[order.customer] = (totals[order.customer] ?? 0) + sum;
  }
  return JSON.stringify(Object.fromEntries(Object.entries(totals).sort()));
}
