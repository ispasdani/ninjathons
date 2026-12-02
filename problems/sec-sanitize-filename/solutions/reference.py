def sanitize_filename(name: str) -> str:
    bad = set('/\\:?*"<>|')
    out = []
    for ch in name:
        if ch in bad or ord(ch) < 32:
            out.append("_")
        else:
            out.append(ch)
    s = "".join(out).strip()
    if not s:
        s = "_"
    return s[:64]
