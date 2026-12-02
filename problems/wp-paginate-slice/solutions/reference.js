function paginate(items, page, pageSize) {
  if (pageSize <= 0 || page < 1) return [];
  const start = (page - 1) * pageSize;
  if (start >= items.length) return [];
  return items.slice(start, start + pageSize);
}
