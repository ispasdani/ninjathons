def quote_ident(ident: str) -> str:
    if not ident or not (ident[0].isalpha() or ident[0] == "_"):
        return ""
    for ch in ident:
        if not (ch.isalnum() or ch == "_"):
            return ""
    return '"' + ident + '"'
