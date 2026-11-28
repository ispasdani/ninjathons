class HashMap {
  #buckets;
  #size = 0;
  constructor(capacity = 16, loadFactor = 0.75) { this.#buckets = Array.from({ length: capacity }, () => []); this.loadFactor = loadFactor; }
  #hash(key) {
    let h = 0;
    for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) % this.#buckets.length;
    return h;
  }
  set(key, value) {
    const bucket = this.#buckets[this.#hash(key)];
    const entry = bucket.find((e) => e[0] === key);
    if (entry) { entry[1] = value; this.#size++; return; }
    bucket.push([key, value]);
    this.#size++;
    if (this.#size > this.#buckets.length * this.loadFactor) this.#grow();
  }
  #grow() {
    const entries = this.entries();
    this.#buckets = Array.from({ length: this.#buckets.length * 2 }, () => []);
    for (const [k, v] of entries) this.#buckets[this.#hash(k)].push([k, v]);
  }
  get(key) { const e = this.#buckets[this.#hash(key)].find((x) => x[0] === key); return e ? e[1] : null; }
  has(key) { return this.#buckets[this.#hash(key)].some((x) => x[0] === key); }
  remove(key) {
    const bucket = this.#buckets[this.#hash(key)];
    const i = bucket.findIndex((x) => x[0] === key);
    if (i === -1) return false;
    bucket.splice(i, 1);
    this.#size--;
    return true;
  }
  get length() { return this.#size; }
  get capacity() { return this.#buckets.length; }
  clear() { this.#buckets = Array.from({ length: 16 }, () => []); this.#size = 0; }
  entries() { return this.#buckets.flat(); }
  keys() { return this.entries().map((e) => e[0]); }
}
function runHashMap(ops) {
  const map = new HashMap();
  const out = [];
  for (const op of ops) {
    const [cmd, key, value] = op.split(" ");
    if (cmd === "set") map.set(key, value);
    else if (cmd === "get") out.push(map.get(key) ?? "null");
    else if (cmd === "has") out.push(String(map.has(key)));
    else if (cmd === "remove") out.push(String(map.remove(key)));
    else if (cmd === "length") out.push(String(map.length));
    else if (cmd === "capacity") out.push(String(map.capacity));
    else if (cmd === "clear") map.clear();
    else if (cmd === "keys") out.push([...map.keys()].sort().join(",") || "-");
  }
  return out;
}
