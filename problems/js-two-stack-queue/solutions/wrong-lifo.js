class Queue {
  #inbox = [];
  #outbox = [];
  enqueue(x) { this.#inbox.push(x); }
  #shift() {
    if (!this.#outbox.length) while (this.#inbox.length) this.#outbox.push(this.#inbox.pop());
  }
  dequeue() { if (this.#inbox.length) return this.#inbox.pop(); this.#shift(); return this.#outbox.length ? this.#outbox.pop() : null; }
  peek() { this.#shift(); return this.#outbox.length ? this.#outbox[this.#outbox.length - 1] : null; }
  get size() { return this.#inbox.length + this.#outbox.length; }
}
function runQueue(ops) {
  const q = new Queue();
  const out = [];
  for (const op of ops) {
    const [cmd, arg] = op.split(" ");
    if (cmd === "enqueue") q.enqueue(Number(arg));
    else if (cmd === "dequeue") { const v = q.dequeue(); out.push(v === null ? "empty" : String(v)); }
    else if (cmd === "peek") { const v = q.peek(); out.push(v === null ? "empty" : String(v)); }
    else out.push(String(q.size));
  }
  return out;
}
