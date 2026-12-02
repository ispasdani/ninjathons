function quoteIdent(ident) {
  if (!ident || (!/^[A-Za-z_]/.test(ident))) return "";
  if (!/^[A-Za-z0-9_]+$/.test(ident)) return "";
  return '"' + ident + '"';
}
