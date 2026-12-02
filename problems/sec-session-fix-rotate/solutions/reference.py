def rotate_token(old_tokens: list[str], index: int, new_token: str) -> list[str]:
    out = list(old_tokens)
    if 0 <= index < len(out):
        out[index] = new_token
    return out
