def bag_of_words(tokens: list[str], vocab: list[str]) -> list[int]:
    idx = {w: i for i, w in enumerate(vocab)}
    out = [0] * len(vocab)
    for t in tokens:
        if t in idx:
            out[idx[t]] += 1
    return out


