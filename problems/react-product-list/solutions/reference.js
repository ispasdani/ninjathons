function visibleProducts(json, query, sortBy, inStockOnly) {
  const products = JSON.parse(json);
  const q = query.trim().toLowerCase();
  const shown = products
    .filter((p) => !inStockOnly || p.stock > 0)
    .filter((p) => !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  const cmp = {
    name: (a, b) => a.name.localeCompare(b.name, "en"),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
  }[sortBy];
  const sorted = cmp ? [...shown].sort(cmp) : shown;
  return sorted.length ? sorted.map((p) => p.name + " (" + (p.price / 100).toFixed(2) + ")") : ["No products match"];
}
