class Node {
  constructor(value, next = null) { this.value = value; this.next = next; }
}
class LinkedList {
  head = null;
  length = 0;
  append(v) {
    const node = new Node(v);
    if (!this.head) this.head = node;
    else { let cur = this.head; while (cur.next) cur = cur.next; cur.next = node; }
    this.length++;
  }
  prepend(v) { this.head = new Node(v, this.head); this.length++; }
  at(i) { if (i < 0 || i >= this.length) return null; let cur = this.head; while (i--) cur = cur.next; return cur; }
  insertAt(v, i) {
    if (i < 0 || i > this.length + 1) return false;
    if (i > this.length) i = this.length;
    if (i === 0) { this.prepend(v); return true; }
    const prev = this.at(i - 1);
    prev.next = new Node(v, prev.next);
    this.length++;
    return true;
  }
  removeAt(i) {
    if (i < 0 || i >= this.length) return null;
    let removed;
    if (i === 0) { removed = this.head; this.head = this.head.next; }
    else { const prev = this.at(i - 1); removed = prev.next; prev.next = removed.next; }
    this.length--;
    return removed.value;
  }
  find(v) { let cur = this.head, i = 0; while (cur) { if (cur.value === v) return i; cur = cur.next; i++; } return -1; }
  reverse() {
    let prev = null, cur = this.head;
    while (cur) { const next = cur.next; cur.next = prev; prev = cur; cur = next; }
    this.head = prev;
  }
  toString() { const parts = []; let cur = this.head; while (cur) { parts.push("( " + cur.value + " )"); cur = cur.next; } parts.push("null"); return parts.join(" -> "); }
}
function runLinkedList(ops) {
  const list = new LinkedList();
  const out = [];
  for (const op of ops) {
    const [cmd, a, b] = op.split(" ");
    if (cmd === "append") list.append(a);
    else if (cmd === "prepend") list.prepend(a);
    else if (cmd === "insertAt") { if (!list.insertAt(a, Number(b))) out.push("out of range"); }
    else if (cmd === "removeAt") { const v = list.removeAt(Number(a)); out.push(v === null ? "out of range" : v); }
    else if (cmd === "at") { const n = list.at(Number(a)); out.push(n ? n.value : "out of range"); }
    else if (cmd === "find") out.push(String(list.find(a)));
    else if (cmd === "size") out.push(String(list.length));
    else if (cmd === "head") out.push(list.head ? list.head.value : "empty");
    else if (cmd === "tail") { const n = list.at(list.length - 1); out.push(n ? n.value : "empty"); }
    else if (cmd === "reverse") list.reverse();
    else if (cmd === "print") out.push(list.toString());
  }
  return out;
}
