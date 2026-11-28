function findAnomalies(rows) {
  const emails = new Map(), prices = new Map();
  for (const row of rows) {
    const [, customer, email, product, price] = row.split("|");
    (emails.get(customer) ?? emails.set(customer, new Set()).get(customer)).add(email);
    (prices.get(product) ?? prices.set(product, new Set()).get(product)).add(price);
  }
  const out = [];
  for (const [c, set] of [...emails].sort((a, b) => (a[0] < b[0] ? -1 : 1))) if (set.size > 1) out.push("customer " + c + ": " + [...set].sort().join(", "));
  for (const [p, set] of [...prices].sort((a, b) => (a[0] < b[0] ? -1 : 1))) if (set.size > 1) out.push("product " + p + ": " + [...set].sort((a, b) => a - b).join(", "));
  return out.length ? out : ["consistent"];
}
