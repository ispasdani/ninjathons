class TreeNode { constructor(v) { this.value = v; this.left = null; this.right = null; } }
class Tree {
  constructor(values) { this.root = this.#build([...new Set(values)].sort((a, b) => a - b)); }
  #build(arr) {
    if (!arr.length) return null;
    const mid = arr.length >> 1;
    const node = new TreeNode(arr[mid]);
    node.left = this.#build(arr.slice(0, mid));
    node.right = this.#build(arr.slice(mid + 1));
    return node;
  }
  insert(v) {
    if (!this.root) { this.root = new TreeNode(v); return; }
    let cur = this.root;
    while (true) {
      if (v === cur.value) return;
      const side = v < cur.value ? "left" : "right";
      if (!cur[side]) { cur[side] = new TreeNode(v); return; }
      cur = cur[side];
    }
  }
  delete(v) { this.root = this.#del(this.root, v); }
  #del(node, v) {
    if (!node) return null;
    if (v < node.value) node.left = this.#del(node.left, v);
    else if (v > node.value) node.right = this.#del(node.right, v);
    else {
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      let succ = node.right;
      while (succ.left) succ = succ.left;
      node.value = succ.value;
      node.right = this.#del(node.right, succ.value);
    }
    return node;
  }
  depth(v) { let cur = this.root, d = 0; while (cur) { if (cur.value === v) return d; cur = v < cur.value ? cur.left : cur.right; d++; } return -1; }
  #height(n) { return n ? 1 + Math.max(this.#height(n.left), this.#height(n.right)) : -1; }
  height(v) { let cur = this.root; while (cur && cur.value !== v) cur = v < cur.value ? cur.left : cur.right; return cur ? this.#height(cur) : -1; }
  isBalanced() {
    const check = (n) => {
      if (!n) return -1;
      const l = check(n.left), r = check(n.right);
      if (l === -2 || r === -2 || Math.abs(l - r) > 1) return -2;
      return 1 + Math.max(l, r);
    };
    return check(this.root) !== -2;
  }
  rebalance() { this.root = this.#build(this.inOrder()); }
  inOrder(n = this.root, out = []) { if (n) { this.inOrder(n.left, out); out.push(n.value); this.inOrder(n.right, out); } return out; }
  preOrder(n = this.root, out = []) { if (n) { out.push(n.value); this.preOrder(n.left, out); this.preOrder(n.right, out); } return out; }
  postOrder(n = this.root, out = []) { if (n) { this.postOrder(n.left, out); this.postOrder(n.right, out); out.push(n.value); } return out; }
  levelOrder() { const out = [], q = this.root ? [this.root] : []; for (let i = 0; i < q.length; i++) { out.push(q[i].value); if (q[i].left) q.push(q[i].left); if (q[i].right) q.push(q[i].right); } return out; }
}
function runTree(values, ops) {
  const tree = new Tree(values);
  const out = [];
  const list = (a) => a.join(" ") || "-";
  for (const op of ops) {
    const [cmd, arg] = op.split(" ");
    const v = Number(arg);
    if (cmd === "insert") tree.insert(v);
    else if (cmd === "delete") tree.delete(v);
    else if (cmd === "find") out.push(tree.depth(v) === -1 ? "no" : "yes");
    else if (cmd === "depth") out.push(String(tree.depth(v)));
    else if (cmd === "height") out.push(String(tree.height(v)));
    else if (cmd === "balanced") out.push(String(tree.isBalanced()));
    else if (cmd === "rebalance") tree.rebalance();
    else if (cmd === "inorder") out.push(list(tree.inOrder()));
    else if (cmd === "preorder") out.push(list(tree.preOrder()));
    else if (cmd === "postorder") out.push(list(tree.postOrder()));
    else if (cmd === "levelorder") out.push(list(tree.levelOrder()));
  }
  return out;
}
