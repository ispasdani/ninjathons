class Book {
  constructor(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
  }
  toggleRead() {
    this.read = !this.read;
  }
  describe() {
    return this.title + " by " + this.author + ", " + this.pages + " pages, " + (this.read ? "read" : "not read yet");
  }
}
function runLibrary(ops) {
  const books = [];
  const out = [];
  for (const op of ops) {
    const parts = op.split("|");
    const cmd = parts[0];
    if (cmd === "add") books.push(new Book(parts[1], parts[2], Number(parts[3]), parts[4] === "yes"));
    else if (cmd === "toggle") { const b = books[Number(parts[1])]; if (b) b.toggleRead(); }
    else if (cmd === "remove") { const i = Number(parts[1]); if (i >= 0 && i < books.length) books.splice(i, 1); }
    else if (cmd === "unread") out.push(String(books.filter((b) => !b.read).length));
    else if (cmd === "list") out.push(books.length ? books.map((b, i) => i + ": " + b.describe()).join("; ") : "empty");
  }
  return out;
}
