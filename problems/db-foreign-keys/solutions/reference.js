function runDeletes(authors, books, reviews, onDeleteBook, onDeleteReview, deletes) {
  const A = new Set(authors);
  const B = new Map(books.map(([id, author]) => [id, author]));
  const R = new Map(reviews.map(([id, book]) => [id, book]));
  const out = [];
  for (const d of deletes) {
    const [table, idText] = d.split(" ");
    const id = Number(idText);
    if (table === "reviews") { out.push(R.delete(id) ? "deleted 1" : "deleted 0"); continue; }
    if (table === "books") {
      if (!B.has(id)) { out.push("deleted 0"); continue; }
      const dependents = [...R].filter(([, b]) => b === id).map(([r]) => r);
      if (dependents.length && onDeleteReview === "RESTRICT") { out.push("error: books " + id + " is referenced by reviews"); continue; }
      B.delete(id);
      for (const r of dependents) { if (onDeleteReview === "CASCADE") R.delete(r); else R.set(r, null); }
      out.push("deleted " + (1 + (onDeleteReview === "CASCADE" ? dependents.length : 0)));
      continue;
    }
    if (!A.has(id)) { out.push("deleted 0"); continue; }
    const myBooks = [...B].filter(([, a]) => a === id).map(([b]) => b);
    if (myBooks.length && onDeleteBook === "RESTRICT") { out.push("error: authors " + id + " is referenced by books"); continue; }
    if (onDeleteBook === "CASCADE") {
      const revs = [...R].filter(([, b]) => myBooks.includes(b)).map(([r]) => r);
      if (revs.length && onDeleteReview === "RESTRICT") { out.push("error: books " + myBooks.find((b) => revs.some((r) => R.get(r) === b)) + " is referenced by reviews"); continue; }
      A.delete(id);
      let n = 1;
      for (const b of myBooks) { B.delete(b); n++; }
      for (const r of revs) { if (onDeleteReview === "CASCADE") { R.delete(r); n++; } else R.set(r, null); }
      out.push("deleted " + n);
    } else {
      A.delete(id);
      for (const b of myBooks) B.set(b, null);
      out.push("deleted 1");
    }
  }
  out.push("authors " + A.size + ", books " + B.size + ", reviews " + R.size);
  return out;
}
