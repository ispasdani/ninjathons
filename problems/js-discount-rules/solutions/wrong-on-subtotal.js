class PercentOff { constructor(p) { this.p = p; } apply(cart, total) { return total - Math.floor(total * this.p / 100); } }
class BuyOneGetOne { constructor(sku) { this.sku = sku; } apply(cart, total) {
  const line = cart.find((l) => l.sku === this.sku);
  return line ? total - Math.floor(line.qty / 2) * line.price : total;
} }
class Threshold { constructor(min, off) { this.min = min; this.off = off; } apply(cart, total) { return cart.reduce((s, l) => s + l.qty * l.price, 0) >= this.min ? total - this.off : total; } }
const RULES = { percent: PercentOff, bogo: BuyOneGetOne, threshold: Threshold };
function checkout(cart, rules) {
  const lines = cart.map((l) => { const [sku, qty, price] = l.split(" "); return { sku, qty: Number(qty), price: Number(price) }; });
  let total = lines.reduce((s, l) => s + l.qty * l.price, 0);
  for (const r of rules) {
    const [kind, ...args] = r.split(" ");
    const Rule = RULES[kind];
    total = new Rule(...args.map((a) => (isNaN(Number(a)) ? a : Number(a)))).apply(lines, total);
  }
  return Math.max(0, total);
}
