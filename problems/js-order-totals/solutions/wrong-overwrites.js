function summarizeOrders(json) {
  const orders = JSON.parse(json);
  const totals = {};
  for (const order of orders) {
    let sum = 0;
    for (const line of order.items) sum += line.qty * line.price;
    totals[order.customer] = sum;
  }
  return JSON.stringify(totals);
}
